import os
import src  # Compatibility shims for NumPy 2.0 & ChromaDB segment migration
import uvicorn
from src.competition_api import app

if __name__ == "__main__":
    # Hugging Face Spaces provides the port via the PORT environment variable
    # Defaulting to 7860 which is the standard HF Space port
    port = int(os.getenv("PORT", 7860))
    
    # We use 0.0.0.0 to listen on all interfaces
    print(f"🚀 Starting INVESTOR-AGENT API on port {port}...")
    uvicorn.run(app, host="0.0.0.0", port=port)
