from .base import (
    MultiAssetsStructuredGenerationChatEndPoint,
    MultiAssetsStructureGenerationFailure,
    MultiAssetsStructureOutputResponse,
)

from .vllm import (
    MultiAssetsVLLMStructureGeneration,
)

from .nim import (
    NvidiaNIMChatEndpoint,
    MultiAssetsNIMStructureGeneration,
)

__all__ = [
    "MultiAssetsStructuredGenerationChatEndPoint",
    "MultiAssetsStructureGenerationFailure",
    "MultiAssetsStructureOutputResponse",
    "MultiAssetsVLLMStructureGeneration",
    "MultiAssetsNIMStructureGeneration",
    "NvidiaNIMChatEndpoint",
]
