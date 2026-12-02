"""
NVIDIA NIM API Connection & Functionality Test Script
Run with: py -3.12 scripts/test_nim_connection.py
"""

import os
import sys
from dotenv import load_dotenv

# Load .env from project root
dotenv_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env")
load_dotenv(dotenv_path)

# Add project root to sys.path
project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if project_root not in sys.path:
    sys.path.insert(0, project_root)

from src.chat import get_chat_model
from src.utils import TaskType
import orjson

def test_nim():
    print("=" * 60, flush=True)
    print("  COGNYX - NVIDIA NIM API VERIFICATION", flush=True)
    print("=" * 60, flush=True)

    api_key = os.getenv("NVIDIA_API_KEY", "").strip()
    print(f"[*] Checking NVIDIA_API_KEY from .env ({dotenv_path})...", flush=True)
    if not api_key or api_key == "your_nvidia_api_key_here":
        print("[!] WARNING: NVIDIA_API_KEY is not set or using placeholder value.", flush=True)
        print("    Get your API key at https://build.nvidia.com", flush=True)
        print("    Set NVIDIA_API_KEY=nvapi-... in .env", flush=True)
    else:
        masked_key = api_key[:7] + "..." + api_key[-4:] if len(api_key) > 12 else "***"
        print(f"[+] Found NVIDIA_API_KEY: {masked_key}", flush=True)

    # Load configuration
    config_path = os.path.join(project_root, "configs", "main.json")
    with open(config_path, "rb") as f:
        config = orjson.loads(f.read())

    chat_config = config["chat_config"]
    print(f"[*] Engine: {chat_config.get('chat_model_inference_engine')}", flush=True)
    print(f"[*] Model: {chat_config.get('chat_model')}", flush=True)
    print(f"[*] Endpoint: {chat_config.get('chat_endpoint')}", flush=True)

    # Initialize chat model via factory
    print("\n[*] Initializing Chat Model via get_chat_model()...", flush=True)
    try:
        schema, endpoint, prompt_constructor = get_chat_model(
            chat_config=chat_config, task_type=TaskType.MultiAssets
        )
        print("[+] Successfully initialized endpoint!", flush=True)
    except Exception as e:
        print(f"[-] Failed to initialize endpoint: {e}", flush=True)
        return

    # Direct prompt test
    test_prompt = (
        'Output valid JSON only with keys "investment_decision" (BUY/SELL/HOLD) and "reasoning".\n'
        'Example: {"investment_decision": "BUY", "reasoning": "Strong catalyst"}'
    )
    print("\n[*] Sending test prompt to NVIDIA NIM (streaming response)...", flush=True)
    try:
        response = endpoint(prompt=test_prompt)
        print(f"[+] Response received:\n{response}", flush=True)
    except Exception as e:
        print(f"[-] Inference failed: {e}", flush=True)

    print("\n" + "=" * 60, flush=True)
    print("  VERIFICATION COMPLETE", flush=True)
    print("=" * 60, flush=True)

if __name__ == "__main__":
    test_nim()
