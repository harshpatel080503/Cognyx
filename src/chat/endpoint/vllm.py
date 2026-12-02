import json
import os
import re
from typing import Any, Dict, List, Union

import httpx
from loguru import logger
from pydantic import ValidationError

from ...portfolio import TradeAction
from .base import (
    MultiAssetsStructuredGenerationChatEndPoint,
    MultiAssetsStructureGenerationFailure,
    MultiAssetsStructureOutputResponse,
)


class MultiAssetsVLLMStructureGeneration(MultiAssetsStructuredGenerationChatEndPoint):

    def __init__(self, chat_config: Dict[str, Any]) -> None:
        self.chat_config = chat_config
        self.model = chat_config["chat_model"]
        self.endpoint = chat_config.get("chat_endpoint", "http://localhost:11434/api/generate")
        self.timeout = chat_config.get("chat_request_timeout", 180)
        logger.info(f"CHAT model: {self.model} on endpoint: {self.endpoint}")

    def __call__(
        self, prompt: str, schema: Any, symbols: List[str]
    ) -> Union[
        MultiAssetsStructureGenerationFailure,
        MultiAssetsStructureOutputResponse,
    ]:
        is_openai = "/v1" in self.endpoint
        headers = {}
        api_key = (
            os.getenv("NVIDIA_API_KEY")
            or os.getenv("NVCF_API_KEY")
            or os.getenv("OPENAI_API_KEY")
            or os.getenv("OLLAMA_API_KEY")
        )
        if api_key:
            headers["Authorization"] = f"Bearer {api_key}"

        if is_openai:
            payload = {
                "model": self.model,
                "messages": [{"role": "user", "content": prompt}],
                "temperature": self.chat_config.get("chat_parameters", {}).get("temperature", 0.2),
                "max_tokens": self.chat_config.get("chat_max_new_token", 2048),
            }
        else:
            payload = {
                "model": self.model,
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": self.chat_config.get("chat_parameters", {}).get("temperature", 0),
                },
            }

        try:
            with httpx.Client(timeout=self.timeout) as client:
                response = client.post(self.endpoint, json=payload, headers=headers)
            response.raise_for_status()
            res_json = response.json()

            if is_openai:
                result_text = res_json["choices"][0]["message"]["content"]
            else:
                result_text = res_json.get("response", "HOLD")

            # 🔥 Remove <think> blocks from DeepSeek-R1 responses
            result_text = re.sub(r"<think>.*?</think>", "", result_text, flags=re.DOTALL).strip()

            match = re.search(r"\{.*\}", result_text, re.DOTALL)
            if match:
                response_dict = json.loads(match.group(0))
            else:
                response_dict = json.loads(result_text)

        except Exception as e:
            logger.error(f"Generation failed: {e}")
            return MultiAssetsStructureGenerationFailure(
                investment_decision={symbol: TradeAction.HOLD for symbol in symbols}
            )

        try:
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

        except (ValidationError, KeyError, Exception) as e:
            logger.error(f"CHAT parsing failed: {e}")
            return MultiAssetsStructureGenerationFailure(
                investment_decision={symbol: TradeAction.HOLD for symbol in symbols}
            )
