import React, { useState, useEffect } from 'react';
import { 
  Layers, 
  Search, 
  Calendar, 
  Filter, 
  RotateCcw, 
  ExternalLink, 
  Network, 
  FileText, 
  ChevronRight, 
  CheckCircle2, 
  Cpu, 
  Database, 
  Eye, 
  X, 
  Sparkles,
  Zap
} from 'lucide-react';

export const MemoryExplorer = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('explorer'); // 'explorer' or 'graph'
  const [selectedAsset, setSelectedAsset] = useState('ALL');
  const [selectedLayer, setSelectedLayer] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [memoryStats, setMemoryStats] = useState(null);
  const [loadingChroma, setLoadingChroma] = useState(false);
  const [activeGraphNode, setActiveGraphNode] = useState('MEM-003482');

  const initialMemories = [
    {
      id: "MEM-003482",
      asset: "BTC",
      layer: "Short-Term",
      layerKey: "short",
      date: "2026-04-30 14:20:33",
      source: "News",
      similarity: 0.92,
      recency: 0.95,
      importance: 1.0,
      compoundScore: 2.87,
      vectorId: "vec_87b2...e3f9",
      title: "Bitcoin Shows Renewed Institutional Interest Amid Market Stabilisation",
      content: "Institutional inflows into Bitcoin-linked products increased this week, suggesting renewed confidence in the asset class. Analysts note improved market stability and reduced volatility compared to the previous month.",
      metadata: { asset: "BTC", layer: "short_term", source_type: "news", ingestion_time: "2026-04-30T14:20:33Z", related_decisions: ["EQ-RUN-000124"] }
    },
    {
      id: "MEM-003481",
      asset: "BTC",
      layer: "Reflection",
      layerKey: "reflection",
      date: "2026-04-30 12:05:11",
      source: "Agent Log",
      similarity: 0.88,
      recency: 0.89,
      importance: 1.0,
      compoundScore: 2.77,
      vectorId: "vec_41c0...91a2",
      title: "Previous BUY Decision Alpha Capture Validation",
      content: "Previous BUY decision for BTC yielded +3.8% return as ETF liquidity inflows materialized. Risk management rules maintained position above support floor.",
      metadata: { asset: "BTC", layer: "reflection", source_type: "agent_reflection", ingestion_time: "2026-04-30T12:05:11Z", related_decisions: ["EQ-RUN-000123"] }
    },
    {
      id: "MEM-003480",
      asset: "TSLA",
      layer: "Mid-Term",
      layerKey: "mid",
      date: "2026-04-29 16:32:40",
      source: "SEC 10-Q",
      similarity: 0.86,
      recency: 0.82,
      importance: 1.0,
      compoundScore: 2.68,
      vectorId: "vec_33f8...7b11",
      title: "Tesla Q1 10-Q Operating Leverage and Margin Expansion",
      content: "Quarterly report highlights 180bps expansion in automotive operating margin, driven by manufacturing efficiency and steady battery pack cost reductions.",
      metadata: { asset: "TSLA", layer: "mid_term", source_type: "sec_10q", ingestion_time: "2026-04-29T16:32:40Z", related_decisions: ["EQ-RUN-000124"] }
    },
    {
      id: "MEM-003479",
      asset: "TSLA",
      layer: "Short-Term",
      layerKey: "short",
      date: "2026-04-29 09:10:15",
      source: "News",
      similarity: 0.89,
      recency: 0.91,
      importance: 1.0,
      compoundScore: 2.80,
      vectorId: "vec_55d1...2e88",
      title: "Tesla Energy Storage Deployments Reach New Record",
      content: "Megapack deployments in California and Australia expand grid storage revenue by 45% YoY, creating diversified cash flow outside automotive units.",
      metadata: { asset: "TSLA", layer: "short_term", source_type: "news", ingestion_time: "2026-04-29T09:10:15Z", related_decisions: ["EQ-RUN-000124"] }
    },
    {
      id: "MEM-003476",
      asset: "TSLA",
      layer: "Long-Term",
      layerKey: "long",
      date: "2026-01-31 09:00:00",
      source: "SEC 10-K",
      similarity: 0.84,
      recency: 0.71,
      importance: 1.0,
      compoundScore: 2.55,
      vectorId: "vec_12a9...6c34",
      title: "Tesla Annual 10-K Free Cash Flow & Multi-Year Guidance",
      content: "Annual filing reports sustained positive free cash flow of $7.5B, zero long-term debt maturities in next 24 months, and long-term production capacity targets.",
      metadata: { asset: "TSLA", layer: "long_term", source_type: "sec_10k", ingestion_time: "2026-01-31T09:00:00Z", related_decisions: ["EQ-RUN-000124"] }
    }
  ];

  const [memoryList, setMemoryList] = useState(initialMemories);
  const [selectedMemory, setSelectedMemory] = useState(initialMemories[0]);

  useEffect(() => {
    fetch('/api/v1/memory/stats')
      .then(res => res.json())
      .then(data => setMemoryStats(data))
      .catch(err => console.error("Error fetching memory stats:", err));
  }, []);

  const searchVectorDB = async () => {
    setLoadingChroma(true);
    try {
      const qParam = encodeURIComponent(searchQuery);
      const lParam = encodeURIComponent(selectedLayer);
      const aParam = encodeURIComponent(selectedAsset);
      const res = await fetch(`/api/v1/memory/query?q=${qParam}&layer=${lParam}&asset=${aParam}&limit=15`);
      const data = await res.json();
      if (data && data.records && data.records.length > 0) {
        setMemoryList(data.records);
        setSelectedMemory(data.records[0]);
      } else {
        // Fallback filter
        const filtered = initialMemories.filter(m => {
          if (selectedAsset !== 'ALL' && m.asset !== selectedAsset) return false;
          if (selectedLayer !== 'all' && m.layerKey !== selectedLayer) return false;
          return true;
        });
        setMemoryList(filtered.length ? filtered : initialMemories);
      }
    } catch (err) {
      console.error("Vector search failed:", err);
    } finally {
      setLoadingChroma(false);
    }
  };

  useEffect(() => {
    searchVectorDB();
  }, [selectedAsset, selectedLayer]);

  const filteredMemories = memoryList.filter(m => {
    if (selectedAsset !== 'ALL' && m.asset !== selectedAsset) return false;
    if (selectedLayer !== 'all' && m.layerKey !== selectedLayer && m.layer?.toLowerCase() !== selectedLayer) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        m.title?.toLowerCase().includes(q) || 
        m.content?.toLowerCase().includes(q) || 
        m.id?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header with View Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#253242]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans flex items-center gap-3">
            Memory Intelligence
            <span className="text-xs font-normal font-mono px-2.5 py-0.5 rounded border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] bg-sky-50 dark:bg-[#00D5E8]/10 font-semibold">
              FOUR-TIER COGNITIVE MEMORY
            </span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-sans">
            Explore the hierarchical cognitive memory system powering autonomous financial decisions.
          </p>
        </div>

        {/* View Switcher: Explorer vs Relationship Graph */}
        <div className="flex items-center gap-2">
          <div className="flex items-center p-1 rounded-lg bg-slate-100 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] shadow-sm">
            <button
              onClick={() => setActiveTab('explorer')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                activeTab === 'explorer'
                  ? 'bg-[#0284C7] dark:bg-[#00D5E8] text-white dark:text-[#090D12] font-bold shadow-sm dark:shadow-[0_0_10px_rgba(0,213,232,0.3)]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Layer Explorer</span>
            </button>
            <button
              onClick={() => setActiveTab('graph')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                activeTab === 'graph'
                  ? 'bg-[#0284C7] dark:bg-[#00D5E8] text-white dark:text-[#090D12] font-bold shadow-sm dark:shadow-[0_0_10px_rgba(0,213,232,0.3)]'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>Relationship Graph</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4-Tier Memory Hierarchy Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Tier 1: Short-Term */}
        <div 
          onClick={() => setSelectedLayer(selectedLayer === 'short' ? 'all' : 'short')}
          className={`p-4 rounded-xl border transition-all cursor-pointer shadow-sm ${
            selectedLayer === 'short' 
              ? 'bg-sky-50/80 border-[#0284C7] dark:bg-[#182331] dark:border-[#00D5E8] dark:shadow-[0_0_15px_rgba(0,213,232,0.2)]' 
              : 'bg-white dark:bg-[#121B25] border-slate-200 dark:border-[#253242] hover:border-[#0284C7] dark:hover:border-[#00D5E8]/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#0284C7] dark:text-[#00D5E8] font-bold">SHORT-TERM</span>
            <span className="text-[10px] text-slate-500 font-mono">24h - 7d</span>
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">534 Vectors</div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-sans">Recent news, live sentiment, and market catalysts.</p>
        </div>

        {/* Tier 2: Mid-Term */}
        <div 
          onClick={() => setSelectedLayer(selectedLayer === 'mid' ? 'all' : 'mid')}
          className={`p-4 rounded-xl border transition-all cursor-pointer shadow-sm ${
            selectedLayer === 'mid' 
              ? 'bg-blue-50/80 border-[#2563EB] dark:bg-[#182331] dark:border-[#648CFF] dark:shadow-[0_0_15px_rgba(100,140,255,0.2)]' 
              : 'bg-white dark:bg-[#121B25] border-slate-200 dark:border-[#253242] hover:border-blue-500 dark:hover:border-[#648CFF]/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#2563EB] dark:text-[#648CFF] font-bold">MID-TERM (10-Q)</span>
            <span className="text-[10px] text-slate-500 font-mono">Quarterly</span>
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">184 Vectors</div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-sans">SEC 10-Q filings, operating margins, cash flow shifts.</p>
        </div>

        {/* Tier 3: Long-Term */}
        <div 
          onClick={() => setSelectedLayer(selectedLayer === 'long' ? 'all' : 'long')}
          className={`p-4 rounded-xl border transition-all cursor-pointer shadow-sm ${
            selectedLayer === 'long' 
              ? 'bg-purple-50/80 border-[#7C3AED] dark:bg-[#182331] dark:border-[#A855F7] dark:shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
              : 'bg-white dark:bg-[#121B25] border-slate-200 dark:border-[#253242] hover:border-purple-500 dark:hover:border-[#A855F7]/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#7C3AED] dark:text-[#A855F7] font-bold">LONG-TERM (10-K)</span>
            <span className="text-[10px] text-slate-500 font-mono">Annual</span>
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">96 Vectors</div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-sans">SEC 10-K annual reports, fundamental moat, capacity targets.</p>
        </div>

        {/* Tier 4: Reflection */}
        <div 
          onClick={() => setSelectedLayer(selectedLayer === 'reflection' ? 'all' : 'reflection')}
          className={`p-4 rounded-xl border transition-all cursor-pointer shadow-sm ${
            selectedLayer === 'reflection' 
              ? 'bg-amber-50/80 border-[#D97706] dark:bg-[#182331] dark:border-[#E5B454] dark:shadow-[0_0_15px_rgba(229,180,84,0.2)]' 
              : 'bg-white dark:bg-[#121B25] border-slate-200 dark:border-[#253242] hover:border-amber-500 dark:hover:border-[#E5B454]/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#B45309] dark:text-[#E5B454] font-bold">REFLECTION</span>
            <span className="text-[10px] text-slate-500 font-mono">Continuous</span>
          </div>
          <div className="text-xl font-bold font-mono text-slate-900 dark:text-white mt-1">496 Vectors</div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 font-sans">Historical decision outcomes and ex-post self-evaluations.</p>
        </div>
      </div>

      {activeTab === 'explorer' ? (
        /* ================= LAYER EXPLORER VIEW ================= */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Search, Filters & Memory Items List */}
          <div className="lg:col-span-2 space-y-4">
            {/* Search & Filter Bar */}
            <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search memories by keyword, theme, or vector ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') searchVectorDB(); }}
                    className="w-full pl-9 pr-24 py-2 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-xs font-mono text-slate-900 dark:text-white placeholder-slate-400 focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none"
                  />
                  <button
                    onClick={searchVectorDB}
                    disabled={loadingChroma}
                    className="absolute right-1.5 top-1 px-2.5 py-1 rounded bg-[#0284C7] dark:bg-[#00D5E8] text-white dark:text-[#090D12] text-[10px] font-mono font-bold hover:bg-[#0369A1] dark:hover:bg-[#19e0f2] transition-colors shadow-sm"
                  >
                    {loadingChroma ? '...' : 'Query'}
                  </button>
                </div>

                {/* Asset Filter Buttons */}
                <div className="flex items-center p-1 rounded-lg bg-slate-100 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-xs font-mono shadow-sm">
                  {['ALL', 'TSLA', 'BTC'].map((a) => (
                    <button
                      key={a}
                      onClick={() => setSelectedAsset(a)}
                      className={`px-2.5 py-1 rounded transition-all ${
                        selectedAsset === a 
                          ? 'bg-white dark:bg-[#00D5E8] text-[#0284C7] dark:text-[#090D12] font-bold shadow-sm' 
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>

              {/* Layer Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs font-mono">
                <span className="text-[10px] text-slate-500 mr-1 font-semibold">Layer:</span>
                {[
                  { key: 'all', label: 'All Layers' },
                  { key: 'short', label: 'Short-Term' },
                  { key: 'mid', label: 'Mid-Term' },
                  { key: 'long', label: 'Long-Term' },
                  { key: 'reflection', label: 'Reflection' }
                ].map((l) => (
                  <button
                    key={l.key}
                    onClick={() => setSelectedLayer(l.key)}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] transition-all ${
                      selectedLayer === l.key 
                        ? 'bg-[#0284C7] dark:bg-[#00D5E8] text-white dark:text-[#090D12] font-bold shadow-sm' 
                        : 'bg-slate-100 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Memories List */}
            <div className="space-y-3">
              {filteredMemories.length === 0 ? (
                <div className="p-8 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] text-center text-slate-500 text-xs font-mono shadow-sm">
                  No memory records found matching filter criteria.
                </div>
              ) : (
                filteredMemories.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMemory(m)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all shadow-sm ${
                      selectedMemory?.id === m.id
                        ? 'bg-sky-50/70 border-[#0284C7] dark:bg-[#182331] dark:border-[#00D5E8] dark:shadow-[0_0_15px_rgba(0,213,232,0.15)]'
                        : 'bg-white dark:bg-[#121B25] border-slate-200 dark:border-[#253242] hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-slate-200 dark:border-[#253242]/60">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">{m.id}</span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-500 dark:text-slate-400">{m.date}</span>
                        <span className="text-slate-400">·</span>
                        <span className="font-bold text-slate-900 dark:text-white">{m.asset}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        m.layerKey === 'short' || m.layer?.toLowerCase() === 'short' ? 'bg-sky-50 text-[#0284C7] border border-sky-200 dark:bg-[#00D5E8]/20 dark:text-[#00D5E8] dark:border-transparent' :
                        m.layerKey === 'mid' || m.layer?.toLowerCase() === 'mid' ? 'bg-blue-50 text-[#2563EB] border border-blue-200 dark:bg-[#648CFF]/20 dark:text-[#648CFF] dark:border-transparent' :
                        m.layerKey === 'long' || m.layer?.toLowerCase() === 'long' ? 'bg-purple-50 text-[#7C3AED] border border-purple-200 dark:bg-[#A855F7]/20 dark:text-[#A855F7] dark:border-transparent' :
                        'bg-amber-50 text-[#B45309] border border-amber-200 dark:bg-[#E5B454]/20 dark:text-[#E5B454] dark:border-transparent'
                      }`}>
                        {m.layer}
                      </span>
                    </div>

                    <div className="mt-2 text-sm font-bold text-slate-900 dark:text-white font-sans">{m.title}</div>
                    <div className="mt-1 text-xs text-slate-600 dark:text-slate-300 font-sans line-clamp-2 leading-relaxed">{m.content}</div>

                    <div className="mt-3 pt-2 border-t border-slate-200 dark:border-[#253242]/40 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-3">
                        <span>Similarity: <strong className="text-slate-900 dark:text-white">{m.similarity}</strong></span>
                        <span>Recency: <strong className="text-slate-900 dark:text-white">{m.recency}</strong></span>
                        <span>Score: <strong className="text-[#0284C7] dark:text-[#00D5E8] font-bold">{m.compoundScore}</strong></span>
                      </div>
                      <span className="text-slate-500">{m.source}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right 1 Col: Memory Detail Inspector Drawer */}
          <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-4 font-mono text-xs">
            <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider block pb-2 border-b border-slate-200 dark:border-[#253242]">
              Memory Attribution Inspector
            </span>

            {selectedMemory ? (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedMemory.id}</span>
                    <span className="text-[10px] text-[#0284C7] dark:text-[#00D5E8] font-semibold">{selectedMemory.vectorId || 'vec_auto'}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{selectedMemory.date} · {selectedMemory.asset}</div>
                </div>

                {/* Score Breakdown Pills */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]">
                    <span className="text-slate-500 text-[10px] block">Semantic Similarity</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedMemory.similarity}</span>
                  </div>
                  <div className="p-2.5 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]">
                    <span className="text-slate-500 text-[10px] block">Temporal Recency</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedMemory.recency}</span>
                  </div>
                  <div className="p-2.5 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]">
                    <span className="text-slate-500 text-[10px] block">Importance Weight</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{selectedMemory.importance}</span>
                  </div>
                  <div className="p-2.5 rounded bg-sky-50 dark:bg-[#0D131B] border border-sky-200 dark:border-[#00D5E8]/40">
                    <span className="text-[#0284C7] dark:text-[#00D5E8] text-[10px] block font-semibold">Compound Score</span>
                    <span className="text-sm font-bold text-[#0284C7] dark:text-[#00D5E8]">{selectedMemory.compoundScore}</span>
                  </div>
                </div>

                <div>
                  <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider block mb-1 font-semibold">Full Content</span>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-[11px] text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                    {selectedMemory.content}
                  </div>
                </div>

                <div>
                  <span className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider block mb-1 font-semibold">ChromaDB Raw Metadata</span>
                  <pre className="p-3 rounded-lg bg-slate-50 dark:bg-[#090D12] border border-slate-200 dark:border-[#253242] text-[10px] text-emerald-700 dark:text-emerald-400 overflow-x-auto">
                    {JSON.stringify(selectedMemory.metadata || {
                      symbol: selectedMemory.asset,
                      layer: selectedMemory.layer,
                      source: selectedMemory.source
                    }, null, 2)}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-slate-500">
                <FileText className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                <p>Select any memory record to inspect its vector metadata, content, and scoring.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ================= MEMORY RELATIONSHIP GRAPH VIEW ================= */
        <div className="p-6 rounded-2xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-[#253242]">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white font-mono flex items-center gap-2">
                Memory Relationship Graph · EQ-RUN-000124 (TSLA)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">Trace the information retrieved by Cognyx and its relationship to individual financial decisions.</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span className="w-2 h-2 rounded-full bg-[#15803D] dark:bg-[#26C98A]"></span>
              <span>Graph Engine: Active</span>
            </div>
          </div>

          {/* Visual Node Graph Visualization */}
          <div className="h-96 w-full rounded-xl bg-slate-50 dark:bg-[#090D12] border border-slate-200 dark:border-[#253242] p-6 relative flex items-center justify-between overflow-x-auto shadow-inner">
            {/* Column 1: Memories */}
            <div className="space-y-3 w-56 shrink-0 z-10">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1 font-semibold">Retrieved Memories</span>
              
              {[
                { id: "MEM-003482", type: "News", title: "Delivery Beat (+4.2%)", color: "border-[#0284C7] dark:border-[#00D5E8]" },
                { id: "MEM-003479", type: "News", title: "Energy Storage Growth", color: "border-[#0284C7] dark:border-[#00D5E8]" },
                { id: "MEM-003480", type: "10-Q", title: "Operating Margin Expansion", color: "border-[#2563EB] dark:border-[#648CFF]" },
                { id: "MEM-003476", type: "10-K", title: "Free Cash Flow Guidance", color: "border-[#7C3AED] dark:border-[#A855F7]" },
                { id: "MEM-003481", type: "Reflection", title: "Previous BUY Alpha (+3.8%)", color: "border-[#D97706] dark:border-[#E5B454]" }
              ].map((node) => (
                <div 
                  key={node.id}
                  onClick={() => setActiveGraphNode(node.id)}
                  className={`p-2.5 rounded-lg bg-white dark:bg-[#121B25] border ${node.color} text-xs font-mono cursor-pointer transition-all shadow-sm ${activeGraphNode === node.id ? 'ring-2 ring-[#0284C7] dark:ring-[#00D5E8] scale-105' : 'hover:opacity-90'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-slate-900 dark:text-white font-bold">{node.id}</span>
                    <span className="text-[9px] px-1 rounded bg-sky-50 text-[#0284C7] border border-sky-200 dark:bg-[#00D5E8]/20 dark:text-[#00D5E8] dark:border-transparent font-semibold">{node.type}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">{node.title}</div>
                </div>
              ))}
            </div>

            {/* Connecting Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-300 dark:stroke-[#253242]">
              <path d="M 230 80 C 320 80, 320 190, 420 190" fill="none" strokeWidth="2" strokeDasharray="3 3" />
              <path d="M 230 140 C 320 140, 320 190, 420 190" fill="none" strokeWidth="2" strokeDasharray="3 3" />
              <path d="M 230 200 C 320 200, 320 190, 420 190" fill="none" strokeWidth="2" strokeDasharray="3 3" />
              <path d="M 230 260 C 320 260, 320 190, 420 190" fill="none" strokeWidth="2" strokeDasharray="3 3" />
              <path d="M 230 320 C 320 320, 320 190, 420 190" fill="none" strokeWidth="2" strokeDasharray="3 3" />
              
              <path d="M 580 190 C 650 190, 650 130, 720 130" fill="none" strokeWidth="2" stroke="#0284C7" className="dark:stroke-[#00D5E8]" />
              <path d="M 580 190 C 650 190, 650 250, 720 250" fill="none" strokeWidth="2" stroke="#0284C7" className="dark:stroke-[#00D5E8]" />
              <path d="M 880 130 C 920 130, 920 190, 960 190" fill="none" strokeWidth="2" stroke="#16A34A" className="dark:stroke-[#26C98A]" />
              <path d="M 880 250 C 920 250, 920 190, 960 190" fill="none" strokeWidth="2" stroke="#16A34A" className="dark:stroke-[#26C98A]" />
            </svg>

            {/* Column 2: Central Cognyx Decision Node */}
            <div className="w-48 text-center z-10">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#121B25] border-2 border-[#0284C7] dark:border-[#00D5E8] shadow-md dark:shadow-[0_0_25px_rgba(0,213,232,0.35)]">
                <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-sky-50 dark:bg-[#00D5E8]/20 flex items-center justify-center text-[#0284C7] dark:text-[#00D5E8]">
                  <Layers className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">Cognyx Decision</div>
                <div className="text-[10px] text-[#0284C7] dark:text-[#00D5E8] font-mono mt-0.5 font-bold">EQ-RUN-000124</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">TSLA · 2026-04-30</div>
              </div>
            </div>

            {/* Column 3: Context & Reasoning Nodes */}
            <div className="space-y-6 w-48 z-10">
              <div className="p-3 rounded-xl bg-white dark:bg-[#121B25] border border-sky-300 dark:border-[#00D5E8] text-xs font-mono text-center shadow-sm">
                <span className="text-[#0284C7] dark:text-[#00D5E8] font-bold block">Context Construction</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">8 context blocks assembled</span>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-[#121B25] border border-sky-300 dark:border-[#00D5E8] text-xs font-mono text-center shadow-sm">
                <span className="text-[#0284C7] dark:text-[#00D5E8] font-bold block">Reasoning Engine</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Mistral Large 4 (NIM)</span>
              </div>
            </div>

            {/* Column 4: Final Output Action */}
            <div className="w-48 text-center z-10">
              <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-emerald-300 dark:border-[#26C98A] shadow-md dark:shadow-[0_0_20px_rgba(38,201,138,0.3)]">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 block mb-1">Final Action</span>
                <div className="text-lg font-bold font-mono text-[#15803D] dark:text-[#26C98A]">▲ BUY (TSLA)</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-1 font-semibold">Confidence: 87%</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemoryExplorer;
