import os
import pickle
os.environ["TRANSFORMERS_NO_TF"] = "1"
os.environ["USE_TF"] = "0"

# Compatibility shims for legacy dependencies (NumPy 2.0 & ChromaDB segment migration)
try:
    import numpy as np
    if not hasattr(np, "float_"):
        np.float_ = np.float64
    if not hasattr(np, "uint_"):
        np.uint_ = np.uint
except ImportError:
    pass

try:
    import inspect
    from chromadb.segment.impl.vector.local_persistent_hnsw import PersistentData
    _orig_load = PersistentData.load_from_file
    def _patched_load(filename):
        with open(filename, "rb") as f:
            data = pickle.load(f)
            if not hasattr(data, "dimensionality") or isinstance(data, dict):
                d = data if isinstance(data, dict) else (data.__dict__ if hasattr(data, "__dict__") else {})
                id_to_label = d.get("id_to_label", {})
                id_to_seq = d.get("id_to_seq_id") or {
                    k: int(k) if str(k).isdigit() else k for k in id_to_label.keys()
                }
                kwargs = {
                    "dimensionality": d.get("dimensionality") or 384,
                    "total_elements_added": d.get("total_elements_added", len(id_to_label)),
                    "max_seq_id": d.get("max_seq_id", len(id_to_label)),
                    "id_to_label": id_to_label,
                    "label_to_id": d.get("label_to_id", {v: k for k, v in id_to_label.items()}),
                    "id_to_seq_id": id_to_seq,
                }
                sig = inspect.signature(PersistentData.__init__)
                filtered_kwargs = {k: v for k, v in kwargs.items() if k in sig.parameters}
                return PersistentData(**filtered_kwargs)
            return data
    PersistentData.load_from_file = staticmethod(_patched_load)

    import chromadb.segment.impl.metadata.sqlite as chromasqlite
    _orig_decode = chromasqlite._decode_seq_id
    def _patched_decode(seq_id_bytes):
        if isinstance(seq_id_bytes, int):
            return seq_id_bytes
        return _orig_decode(seq_id_bytes)
    chromasqlite._decode_seq_id = _patched_decode
except Exception:
    pass

from .agent import FinMemAgent
from .market_env import MarketEnv
from .utils import RunMode, TaskType, ensure_path

# ONLY multi-asset exports
from .chat.endpoint import (
    MultiAssetsStructureGenerationFailure,
    MultiAssetsStructureOutputResponse,
)

from .eval_pipeline import (
    output_metric_summary_multi,
    output_metrics_summary_single,
)

__all__ = [
    "FinMemAgent",
    "MarketEnv",
    "RunMode",
    "TaskType",
    "ensure_path",
    "MultiAssetsStructureGenerationFailure",
    "MultiAssetsStructureOutputResponse",
    "output_metric_summary_multi",
    "output_metrics_summary_single",
]