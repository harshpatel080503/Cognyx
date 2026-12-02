from typing import Dict, Tuple, Union
import os
import requests
from loguru import logger

# Imports from submodules
from .endpoint import (
    MultiAssetsStructuredGenerationChatEndPoint,
    MultiAssetsVLLMStructureGeneration,
    MultiAssetsNIMStructureGeneration,
    MultiAssetsStructureGenerationFailure,
    MultiAssetsStructureOutputResponse,
    NvidiaNIMChatEndpoint,
)

from .prompt import (
    MultiAssetBasePromptConstructor,
    MultiAssetsVLLMPromptConstructor,
)

from .structure_generation import (
    MultiAssetsBaseStructureGenerationSchema,
    MultiAssetsVLLMStructureGenerationSchema,
)

from ..utils import TaskType


# Multi-asset return type (BTC + TSLA)
multi_asset_return_type = Tuple[
    MultiAssetsBaseStructureGenerationSchema,
    MultiAssetsStructuredGenerationChatEndPoint,
    MultiAssetBasePromptConstructor,
]

# Backward compatibility alias
OllamaChatEndpoint = NvidiaNIMChatEndpoint


# ---------------- LOCAL TRANSFORMERS ENDPOINT (OFFLINE) ---------------- #
class LocalTransformersChatEndpoint(MultiAssetsStructuredGenerationChatEndPoint):
    def __init__(self, chat_config: Dict):
        self.chat_config = chat_config
        self.model_id = chat_config["chat_model"]
        self.system_message = chat_config.get("chat_system_message", "")
        
        logger.info(f"SYS-Loading model {self.model_id} OFFLINE...")
        
        try:
            import torch
            from transformers import AutoModelForCausalLM, AutoTokenizer, pipeline
            
            cache_dir = os.path.join(os.getcwd(), "model_data")
            self.tokenizer = AutoTokenizer.from_pretrained(self.model_id, cache_dir=cache_dir)
            
            # Use 4-bit or 8-bit if requested or default to auto
            load_kwargs = {
                "device_map": "auto",
                "torch_dtype": torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16,
                "trust_remote_code": True,
                "cache_dir": cache_dir,
                "load_in_4bit": True,  # Enables 4-bit quantization to save VRAM
            }
            
            self.model = AutoModelForCausalLM.from_pretrained(
                self.model_id,
                **load_kwargs
            )
            
            self.pipe = pipeline(
                "text-generation",
                model=self.model,
                tokenizer=self.tokenizer,
                max_new_tokens=chat_config.get("chat_max_new_token", 2048),
                temperature=chat_config.get("chat_parameters", {}).get("temperature", 0.2),
                do_sample=True,
            )
            logger.info("✅ Local model loaded successfully")
            
        except ImportError as e:
            logger.error(f"FATAL: Missing dependencies for local inference: {e}")
            raise e
        except Exception as e:
            logger.error(f"FATAL: Failed to load local model: {e}")
            raise e

    def __call__(self, prompt: str) -> str:
        try:
            if self.tokenizer.chat_template:
                messages = []
                if self.system_message:
                    messages.append({"role": "system", "content": self.system_message})
                messages.append({"role": "user", "content": prompt})
                
                formatted_prompt = self.tokenizer.apply_chat_template(
                    messages, 
                    tokenize=False, 
                    add_generation_prompt=True
                )
            else:
                formatted_prompt = f"{self.system_message}\n\n{prompt}" if self.system_message else prompt
            
            output = self.pipe(formatted_prompt)
            generated_text = output[0]["generated_text"]
            
            if generated_text.startswith(formatted_prompt):
                response = generated_text[len(formatted_prompt):].strip()
            else:
                response = generated_text.strip()
                
            return response
            
        except Exception as e:
            logger.error(f"LOCAL INFERENCE ERROR: {e}")
            return "HOLD"


# ---------------- MAIN FACTORY FUNCTION ---------------- #
def get_chat_model(
    chat_config: Dict, task_type: TaskType
) -> multi_asset_return_type:

    logger.trace("SYS-Initializing chat model, prompt, and schema")

    engine = str(chat_config.get("chat_model_inference_engine", "nim")).lower()

    # ✅ NVIDIA NIM API SUPPORT (Primary)
    if engine in ["nim", "nvidia", "nvidia_nim", "nvidia-nim"]:
        logger.info(f"SYS-Chat model is using NVIDIA NIM API engine ({engine})")
        return (
            MultiAssetsVLLMStructureGenerationSchema(),
            NvidiaNIMChatEndpoint(chat_config=chat_config),
            MultiAssetsVLLMPromptConstructor(),
        )

    # Legacy / Compatibility support (Ollama / HuggingFace / OpenAI routes to NIM / OpenAI compatible endpoint)
    elif engine in ["ollama", "vllm", "huggingface", "openai"]:
        logger.info(f"SYS-Chat model engine '{engine}' mapped to NVIDIA NIM / OpenAI-compatible endpoint")
        return (
            MultiAssetsVLLMStructureGenerationSchema(),
            NvidiaNIMChatEndpoint(chat_config=chat_config),
            MultiAssetsVLLMPromptConstructor(),
        )

    # ✅ LOCAL TRANSFORMERS SUPPORT (OFFLINE)
    elif engine in ["local", "offline"]:
        logger.trace(f"SYS-Chat model is using {engine} engine (Transformers)")
        return (
            MultiAssetsVLLMStructureGenerationSchema(),
            LocalTransformersChatEndpoint(chat_config=chat_config),
            MultiAssetsVLLMPromptConstructor(),
        )

    else:
        logger.error(f"SYS-Model engine '{engine}' not supported")
        raise NotImplementedError(f"Model engine '{engine}' not implemented")
