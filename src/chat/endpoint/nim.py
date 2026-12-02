import json
import os
import re
import time
from typing import Any, Dict, List, Optional, Tuple, Union

import requests
from loguru import logger

from ...portfolio import TradeAction
from .base import (
    MultiAssetsStructuredGenerationChatEndPoint,
    MultiAssetsStructureGenerationFailure,
    MultiAssetsStructureOutputResponse,
)


class NvidiaNIMChatEndpoint(MultiAssetsStructuredGenerationChatEndPoint):
    """
    NVIDIA NIM API Chat Endpoint.
    Connects to NVIDIA NIM (Inference Microservices) / NVIDIA Cloud API
    at https://integrate.api.nvidia.com/v1/chat/completions (or self-hosted NIM containers).
    Compatible with OpenAI-standard chat completion format.
    Uses SSE streaming internally to prevent gateway timeouts on large foundation models.
    """

    def __init__(self, chat_config: Dict[str, Any]) -> None:
        self.chat_config = chat_config
        raw_endpoint = chat_config.get(
            "chat_endpoint", "https://integrate.api.nvidia.com/v1/chat/completions"
        )

        # Ensure endpoint points to /chat/completions if base URL provided
        if raw_endpoint.endswith("/v1") or raw_endpoint.endswith("/v1/"):
            self.endpoint = raw_endpoint.rstrip("/") + "/chat/completions"
        elif not raw_endpoint:
            self.endpoint = "https://integrate.api.nvidia.com/v1/chat/completions"
        else:
            self.endpoint = raw_endpoint

        self.model = chat_config.get("chat_model", "mistralai/mistral-large-4-1t-a52b")
        self.system_message = chat_config.get("chat_system_message", "")
        self.max_tokens = chat_config.get("chat_max_new_token", 2048)
        self.timeout = min(chat_config.get("chat_request_timeout", 180), 300)

        chat_params = chat_config.get("chat_parameters", {})
        self.temperature = chat_params.get("temperature", 0.2)
        self.top_p = chat_params.get("top_p", 0.7)

        logger.info(
            f"NVIDIA NIM Chat Endpoint initialized: model={self.model}, endpoint={self.endpoint}"
        )

    def _get_api_key(self) -> str:
        key = (
            os.getenv("NVIDIA_API_KEY")
            or os.getenv("NVCF_API_KEY")
            or os.getenv("OPENAI_API_KEY")
            or os.getenv("OLLAMA_API_KEY", "")
        ).strip()
        if not key or key == "your_nvidia_api_key_here":
            logger.warning(
                "⚠️ NVIDIA_API_KEY is not configured or still has placeholder value. "
                "Please get an API key at https://build.nvidia.com and set NVIDIA_API_KEY in .env"
            )
        return key

    def __call__(
        self,
        prompt: Union[str, Tuple[str, str]],
        schema: Any = None,
        symbols: Optional[List[str]] = None,
    ) -> Union[str, MultiAssetsStructureOutputResponse, MultiAssetsStructureGenerationFailure]:
        api_key = self._get_api_key()

        # Handle tuple prompt if passed
        prompt_text = prompt if isinstance(prompt, str) else "\n".join(prompt)

        messages = []
        if self.system_message:
            messages.append({"role": "system", "content": self.system_message})
        messages.append({"role": "user", "content": prompt_text})

        # Use streaming by default to prevent gateway timeout on 1T+ models
        payload = {
            "model": self.model,
            "messages": messages,
            "temperature": self.temperature,
            "top_p": self.top_p,
            "max_tokens": self.max_tokens,
            "stream": True,
        }

        headers = {
            "Content-Type": "application/json",
            "Accept": "application/json",
        }
        if api_key:
            headers["Authorization"] = f"Bearer {api_key}"

        result_content = "HOLD"
        max_retries = 3

        for attempt in range(max_retries):
            try:
                response = requests.post(
                    self.endpoint,
                    json=payload,
                    headers=headers,
                    stream=True,
                    timeout=self.timeout,
                )

                # Handle rate limits gracefully with backoff
                if response.status_code == 429:
                    wait_time = 2 * (attempt + 1)
                    try:
                        retry_header = response.headers.get("Retry-After")
                        if retry_header:
                            wait_time = int(retry_header)
                    except (ValueError, TypeError):
                        pass
                    logger.warning(
                        f"NVIDIA NIM Rate Limit (429) hit. Retrying in {wait_time}s "
                        f"(attempt {attempt + 1}/{max_retries})..."
                    )
                    time.sleep(wait_time)
                    continue

                if response.status_code == 401:
                    logger.error(
                        "NVIDIA NIM Authentication Error (401): Missing or invalid NVIDIA_API_KEY. "
                        "Please verify your key in .env or at https://build.nvidia.com"
                    )
                    result_content = "HOLD"
                    break

                response.raise_for_status()

                # Stream aggregation
                full_content = ""
                full_reasoning = ""
                for line in response.iter_lines():
                    if not line:
                        continue
                    if line.startswith(b"data: "):
                        data_part = line[6:].strip()
                        if data_part == b"[DONE]":
                            break
                        try:
                            chunk = json.loads(data_part)
                            choice = chunk.get("choices", [{}])[0]
                            delta = choice.get("delta", {})
                            if delta.get("content"):
                                full_content += delta["content"]
                            if delta.get("reasoning_content"):
                                full_reasoning += delta["reasoning_content"]
                            if choice.get("finish_reason") in ["stop", "length"]:
                                break
                        except Exception:
                            continue

                final_text = full_content.strip()
                # If content was empty because all tokens went to reasoning, fallback to reasoning
                if not final_text and full_reasoning.strip():
                    final_text = full_reasoning.strip()

                # Clean think tags if any
                final_text = re.sub(r"<think>.*?</think>", "", final_text, flags=re.DOTALL).strip()

                if final_text:
                    result_content = final_text
                    break
                else:
                    logger.warning("NVIDIA NIM stream completed with empty content.")
                    result_content = "HOLD"
                    break

            except requests.exceptions.Timeout:
                logger.error(
                    f"NVIDIA NIM Timeout after {self.timeout}s (attempt {attempt + 1}/{max_retries})"
                )
                if attempt < max_retries - 1:
                    time.sleep(1)
                    continue
                result_content = "HOLD"
            except requests.exceptions.RequestException as e:
                logger.error(f"NVIDIA NIM Request Exception: {e}")
                if attempt < max_retries - 1:
                    time.sleep(1)
                    continue
                result_content = "HOLD"
            except Exception as e:
                logger.error(f"NVIDIA NIM Unexpected Error: {e}")
                result_content = "HOLD"
                break

        # If called without symbols (standard FinMemAgent execution), return string content
        if symbols is None:
            return result_content

        # If called with symbols expecting structured response object
        return self._format_structured_response(result_content, symbols)

    def _format_structured_response(
        self, result_text: str, symbols: List[str]
    ) -> Union[MultiAssetsStructureOutputResponse, MultiAssetsStructureGenerationFailure]:
        try:
            match = re.search(r"\{.*\}", result_text, re.DOTALL)
            if match:
                response_dict = json.loads(match.group(0))
            else:
                response_dict = json.loads(result_text)

            summary_reason = {
                symbol: response_dict.get("symbols_summary", {}).get(
                    f"{symbol}_summary_reason", response_dict.get("reasoning", "N/A")
                )
                for symbol in symbols
            }

            investment_decision = {}
            for symbol in symbols:
                dec = response_dict.get("symbols_summary", {}).get(
                    f"{symbol}_investment_decision",
                    response_dict.get("investment_decision", "hold"),
                )
                if isinstance(dec, str):
                    dec = dec.upper()
                investment_decision[symbol] = getattr(TradeAction, dec, TradeAction.HOLD)

            return MultiAssetsStructureOutputResponse(
                investment_decision=investment_decision,
                summary_reason=summary_reason,
                short_memory_ids={},
                mid_memory_ids={},
                long_memory_ids={},
                reflection_memory_ids={},
            )
        except Exception as e:
            logger.error(f"NVIDIA NIM structured response parsing failed: {e}")
            return MultiAssetsStructureGenerationFailure(
                investment_decision={symbol: TradeAction.HOLD for symbol in symbols}
            )


class MultiAssetsNIMStructureGeneration(NvidiaNIMChatEndpoint):
    """
    Multi-Assets Structured Generation specifically targeting NVIDIA NIM API.
    """
    pass
