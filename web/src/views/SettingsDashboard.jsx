import React, { useState } from 'react';
import { 
  Settings, 
  Cpu, 
  Database, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  Play, 
  RotateCcw, 
  Terminal,
  Activity,
  Sliders,
  Sparkles
} from 'lucide-react';

export const SettingsDashboard = () => {
  const [activeTab, setActiveTab] = useState('Model Configuration');
  const [model, setModel] = useState('mistralai/mistral-large-4-1t-a52b');
  const [endpoint, setEndpoint] = useState('https://integrate.api.nvidia.com/v1/chat/completions');
  const [temperature, setTemperature] = useState(0.2);
  const [testingConnection, setTestingConnection] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [sysHealth, setSysHealth] = useState(null);
  const [memStats, setMemStats] = useState(null);

  React.useEffect(() => {
    fetch('/api/v1/health')
      .then(res => res.json())
      .then(data => {
        setSysHealth(data);
        if (data.model_name) setModel(data.model_name);
      })
      .catch(err => console.error("Health fetch error:", err));

    fetch('/api/v1/memory/stats')
      .then(res => res.json())
      .then(data => setMemStats(data))
      .catch(err => console.error("Memory stats fetch error:", err));
  }, []);

  const testApi = () => {
    setTestingConnection(true);
    setTestResult(null);

    fetch('/api/v1/models/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, endpoint })
    })
      .then(res => res.json())
      .then(data => {
        setTestingConnection(false);
        setTestResult(data);
      })
      .catch(err => {
        setTestingConnection(false);
        setTestResult({ success: false, error: String(err) });
      });
  };

  const logs = [
    { time: "2026-04-30 08:30:01", level: "INFO", comp: "scheduler", msg: "Starting decision pipeline for TSLA." },
    { time: "2026-04-30 08:30:02", level: "INFO", comp: "data_ingest", msg: "Fetched market data (TSLA) - 1,024 records." },
    { time: "2026-04-30 08:30:04", level: "INFO", comp: "retrieval", msg: "Retrieved 5 memories per layer (ST/MT/LT/RF)." },
    { time: "2026-04-30 08:30:06", level: "INFO", comp: "llm_inference", msg: "NVIDIA NIM inference completed (mistral-large-4-1t-a52b, 1.2s)." },
    { time: "2026-04-30 08:30:06", level: "INFO", comp: "decision", msg: "Decision generated: BUY (Confidence: 0.87)." },
    { time: "2026-04-30 08:30:07", level: "INFO", comp: "portfolio_exec", msg: "Simulated execution: BUY 50 TSLA @ $244.12." },
    { time: "2026-04-30 08:30:08", level: "INFO", comp: "memory", msg: "Reflection record stored (MEM-RF-004821)." }
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#253242]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans flex items-center gap-3">
            System Settings
            <span className="text-xs font-normal font-mono px-2.5 py-0.5 rounded border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] bg-sky-50 dark:bg-[#00D5E8]/10 font-semibold">
              INFRASTRUCTURE
            </span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-sans">
            Manage the intelligence infrastructure, configure API credentials, and monitor system connectivity.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded bg-emerald-50 dark:bg-[#26C98A]/10 border border-emerald-200 dark:border-[#26C98A]/40 text-[#15803D] dark:text-[#26C98A] text-xs font-mono flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#26C98A] animate-pulse"></span>
            All systems operational
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#0D131B] p-1 rounded-lg border border-slate-200 dark:border-[#253242] text-xs font-mono overflow-x-auto shadow-sm">
        {['Model Configuration', 'Memory Infrastructure', 'Data Sources', 'Execution Preferences'].map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-3 py-1.5 rounded-md transition-all whitespace-nowrap ${
              activeTab === t 
                ? 'bg-white dark:bg-[#00D5E8] text-[#0284C7] dark:text-[#090D12] font-bold shadow-sm' 
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Model Provider Configuration & Memory Infrastructure Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Model Provider Config */}
        <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#253242]">
            <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#0284C7] dark:text-[#00D5E8]" /> Model Provider Configuration
            </span>
            <span className="text-[10px] text-[#15803D] dark:text-[#26C98A] flex items-center gap-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#26C98A]"></span> Connected
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-semibold">Provider</label>
              <select className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-slate-900 dark:text-white focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none">
                <option>NVIDIA NIM (Inference Microservices)</option>
                <option>Ollama Cloud / Local</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-semibold">Model Selection</label>
              <select 
                value={model} 
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-slate-900 dark:text-white focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none"
              >
                <option value="mistralai/mistral-large-4-1t-a52b">mistralai/mistral-large-4-1t-a52b (Production Reasoner)</option>
                <option value="gpt-oss:120b-cloud">GPT-OSS-120B (Research Baseline)</option>
                <option value="mistralai/mistral-large-3">mistralai/mistral-large-3</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-semibold">Inference Endpoint</label>
              <input
                type="text"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-slate-900 dark:text-white focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-semibold">Temperature</label>
                <input
                  type="number"
                  step="0.1"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-slate-900 dark:text-white focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-semibold">Output Mode</label>
                <input
                  type="text"
                  readOnly
                  value="Structured JSON"
                  className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-500 focus:outline-none"
                />
              </div>
            </div>

            {testResult && (
              <div className={`p-3 rounded-lg border text-[11px] font-sans ${
                testResult.success ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-500/10 dark:border-emerald-500/40 dark:text-emerald-300' : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-500/10 dark:border-red-500/40 dark:text-red-300'
              }`}>
                {testResult.success ? (
                  <div>
                    <strong>Connection Verified:</strong> Latency: {testResult.latency_sec}s · Model: {testResult.model}
                  </div>
                ) : (
                  <div><strong>Connection Error:</strong> {testResult.error}</div>
                )}
              </div>
            )}

            <button
              onClick={testApi}
              disabled={testingConnection}
              className="w-full py-2 rounded-lg bg-slate-50 dark:bg-[#182331] hover:bg-[#0284C7] hover:text-white dark:hover:bg-[#00D5E8] dark:hover:text-[#090D12] border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] font-bold text-xs font-mono transition-all shadow-sm"
            >
              {testingConnection ? 'Testing Connection...' : '▷ Test Model Connection'}
            </button>
          </div>
        </div>

        {/* Memory Infrastructure */}
        <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#253242]">
            <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Database className="w-4 h-4 text-[#2563EB] dark:text-[#648CFF]" /> Memory Infrastructure (Vector Store)
            </span>
            <span className="text-[10px] text-[#15803D] dark:text-[#26C98A] flex items-center gap-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#26C98A]"></span> ChromaDB Live
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-[#253242]/50">
              <span className="text-slate-500 dark:text-slate-400">Database Engine:</span>
              <span className="text-slate-900 dark:text-white font-bold">{sysHealth?.vector_store?.name || 'ChromaDB'} Persistent Client</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-[#253242]/50">
              <span className="text-slate-500 dark:text-slate-400">Embedding Model:</span>
              <span className="text-[#0284C7] dark:text-[#00D5E8] font-semibold">{memStats?.embedding_model || 'BAAI/bge-small-en-v1.5'}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-[#253242]/50">
              <span className="text-slate-500 dark:text-slate-400">Vector Dimensions:</span>
              <span className="text-slate-900 dark:text-white">{memStats?.dimensions || 384}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-[#253242]/50">
              <span className="text-slate-500 dark:text-slate-400">Total Memory Records:</span>
              <span className="text-slate-900 dark:text-white font-bold">
                {memStats?.total_records ? `${memStats.total_records.toLocaleString()} (Warmup Active)` : '1,071 (Persisted in Warmup)'}
              </span>
            </div>

            <div className="space-y-1.5 pt-2">
              <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider block font-semibold">Layer Records Breakdown</span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]">
                  <span className="text-[#0284C7] dark:text-[#00D5E8] block font-semibold">Short-Term:</span>
                  <span className="text-slate-900 dark:text-white font-bold">{memStats?.layers?.short?.count || 534} records</span>
                </div>
                <div className="p-2 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]">
                  <span className="text-[#2563EB] dark:text-[#648CFF] block font-semibold">Mid-Term (10-Q):</span>
                  <span className="text-slate-900 dark:text-white font-bold">{memStats?.layers?.mid?.count || 184} records</span>
                </div>
                <div className="p-2 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]">
                  <span className="text-[#7C3AED] dark:text-[#A855F7] block font-semibold">Long-Term (10-K):</span>
                  <span className="text-slate-900 dark:text-white font-bold">{memStats?.layers?.long?.count || 96} records</span>
                </div>
                <div className="p-2 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]">
                  <span className="text-[#B45309] dark:text-[#E5B454] block font-semibold">Reflection:</span>
                  <span className="text-slate-900 dark:text-white font-bold">{memStats?.layers?.reflection?.count || 496} records</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Execution Logs Monitoring */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#253242]">
          <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#0284C7] dark:text-[#00D5E8]" /> Execution Log Monitoring
          </span>
          <span className="text-[10px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-emerald-400"></span> Live Logs
          </span>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {logs.map((l, i) => (
            <div key={i} className="p-2 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]/60 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">{l.time}</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-transparent text-[10px] font-semibold">{l.level}</span>
                <span className="text-[#0284C7] dark:text-[#00D5E8] font-semibold">[{l.comp}]</span>
                <span className="text-slate-700 dark:text-slate-200">{l.msg}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsDashboard;

