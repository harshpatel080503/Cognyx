# Cognyx Agent: High-Conviction Agentic Portfolio Management

The `Cognyx Agent` is a state-of-the-art, memory-augmented AI trading system designed to act as a High-Conviction Hedge Fund Portfolio Manager. It leverages a multi-layered Hierarchical RAG (Retrieval-Augmented Generation) architecture to synthesize market data, news, and regulatory filings into actionable, alpha-generating trading decisions.

## 1. System Architecture

The system is built on a modular pipeline that isolates the environment, the agent's cognitive memory, and the execution logic to ensure zero-leakage performance during evaluation.

```mermaid
graph TD
    subgraph Environment
        ME[MarketEnv] --> |News/Prices/Filings| OBS[Observation]
    end

    subgraph "FinMemAgent (Cognitive Core)"
        OBS --> |Input| RAG[Hierarchical RAG]
        RAG --> |Retrieve| DB[(MemoryDB / Chroma)]
        RAG --> |Synthesize| PROMPT[Contextual Prompt]
        DB --> |Short/Mid/Long/Reflection| RAG
    end

    subgraph "Execution Engine"
        PROMPT --> |Inference| LLM[LLM Engine]
        LLM --> |JSON Response| PARSER[Robust Parser]
        PARSER --> |BUY/SELL/HOLD| PORT[Portfolio Manager]
        PORT --> |Update P&L| METRICS[Metrics Tracking]
        PARSER --> |Reflection| DB
    end

    METRICS --> |Alpha Capture| RESULT[Final Report]
```

### 1.1 Hierarchical Memory Architecture
The agent utilizes four distinct memory layers to manage information density and relevance:

*   **Short Layer**: Captures high-velocity data (Daily News).
*   **Mid Layer**: Stores structural quarterly updates (10-Q Filings).
*   **Long Layer**: Maintains foundational company knowledge (10-K Filings).
*   **Reflection Layer**: A meta-cognitive layer storing the agent's past decisions and internal reasoning.

**Scoring Logic**: Memory retrieval uses a **Linear Compound Score**:
$$\text{Score} = \text{Similarity} + \frac{\min(\text{Importance}, \text{Bound})}{\text{Bound}} + \text{Recency}$$
Importance decays over time but increases with access frequency, while recency follows an exponential decay function.

## 2. Methodology & Approach

### 2.1 The Two-Phase Pipeline
To prevent lookahead bias while enabling learning, the system operates in two distinct modes:

1.  **Warmup Mode (Oracle Learning)**: The agent processes historical data with access to the immediate future price difference. This allows it to generate "ground-truth" reflections—reasoning about why a specific price move occurred—and store them in the Reflection memory.
2.  **Test Mode (Production Inference)**: The agent runs on unseen data with zero future knowledge. It queries its warmup reflections to recognize historical patterns and apply synthesized logic to new market catalysts.

### 2.2 Aggressive Mandate Enforcement
A key innovation of the `Cognyx Agent` is the use of **Directional Mandates**. Standard LLMs often default to "HOLD" in uncertain conditions. The agent's prompt engine enforces:
*   **Forced Directional Bias**: On active trading days, the model is prohibited from "HOLDING" for high-volatility assets like BTC, forcing it to commit to a LONG or SHORT position based on the strongest available catalysts.
*   **Weekend Logic**: Mandates are relaxed during weekends or low-magnitude catalyst periods to preserve capital.

## 3. Experimental Analysis

The agent was evaluated over a testing period from **March 1, 2026, to April 23, 2026**, across two assets: **Bitcoin (BTC)** and **Tesla (TSLA)**.

### 3.1 Model Comparison Results
Four foundational models were evaluated against an **Equal Weight Portfolio** baseline.

| Model | Portfolio Cum. Return | Portfolio Sharpe | Max Drawdown | BTC Sharpe | TSLA Sharpe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **GPT-OSS 120B** 🏆 | **0.1987** | **3.2984** | **0.0755** | **1.9614** | **3.2871** |
| **Baseline (Equal Weight)** | 0.1886 | 2.3872 | 0.1174 | - | - |
| **Mistral Large 3 (675B)** | 0.0435 | 0.9039 | 0.1160 | -1.6608 | 2.8996 |
| **Gemma3 27B** | 0.0157 | 0.4288 | 0.1012 | -1.1372 | 1.9098 |
| **Nemotron-3 Super** | -0.0543 | -0.8665 | 0.1348 | -1.8938 | 0.7721 |

### 3.2 Performance Deep-Dive: GPT-OSS 120B
The GPT-OSS 120B model was the clear winner, demonstrating:
*   **Superior Alpha**: Outperformed the baseline by over 100 basis points in cumulative return.
*   **Risk Management**: Achieved a Sharpe ratio of **3.30**, significantly higher than the baseline's 2.39, while maintaining the lowest Max Drawdown (7.5%).
*   **Asset Efficiency**: While highly effective on TSLA (Sharpe 3.29), it showed balanced reasoning on BTC despite the digital asset's extreme volatility.

## 4. Project Structure & Setup

### 4.1 Directory Structure
- `src/`: Core agent, memory, and environment logic.
- `configs/`: JSON configurations for models, assets, and timeframes.
- `data/`: Historical price and textual data.
- `metrics/`: Detailed evaluation outputs and model comparisons.
- `checkpoints/`: Persisted MemoryDB and Agent states.

### 4.2 How to Run

1. **Environment Setup**:
   Add your NVIDIA NIM API key to `.env` (obtain free credits from [NVIDIA Build](https://build.nvidia.com)):
   ```env
   NVIDIA_API_KEY=nvapi-your-key-here
   ```

2. **Verify NIM Connectivity**:
   ```bash
   python scripts/test_nim_connection.py
   ```

3. **Pipeline Execution**:
The pipeline is managed via `run.py`:

```bash
# 1. Start Warmup (Generate Reflections)
python run.py warmup --config-path configs/main.json

# 2. Execute Test (Production Run)
python run.py test --config-path configs/main.json

# 3. Generate Evaluation Metrics
python run.py eval --config-path configs/main.json
```

4. **Competition / Production Server**:
```bash
python app.py
```

## 5. Conclusion
The `Cognyx Agent` demonstrates that combining **Hierarchical RAG** with **Forced Mandates** allows AI agents to overcome the passivity trap of standard LLMs. The results prove that high-parameter reasoning models (100B+) can successfully extract alpha from complex financial environments when provided with a structured meta-cognitive memory system.

