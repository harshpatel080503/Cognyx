import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight, 
  Cpu, 
  Database, 
  Layers, 
  Play, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ExternalLink, 
  ChevronRight, 
  Sparkles 
} from 'lucide-react';

export const CommandCenter = ({ onNavigate }) => {
  const [assetFilter, setAssetFilter] = useState('ALL');
  const [timeFilter, setTimeFilter] = useState('ALL');
  const [overviewData, setOverviewData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/v1/overview')
      .then(res => res.json())
      .then(data => {
        setOverviewData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching overview:", err);
        setLoading(false);
      });
  }, []);

  // Performance equity baseline points
  const rawEquityPoints = [
    { date: "Jan 01", val: 100000, bm: 100000 },
    { date: "Jan 05", val: 100800, bm: 100400 },
    { date: "Jan 09", val: 101600, bm: 100900 },
    { date: "Jan 13", val: 100900, bm: 101200 },
    { date: "Jan 17", val: 102400, bm: 101800 },
    { date: "Jan 21", val: 103900, bm: 102400 },
    { date: "Jan 25", val: 104200, bm: 103000 },
    { date: "Jan 29", val: 105600, bm: 103500 },
    { date: "Feb 15", val: 108200, bm: 105100 },
    { date: "Mar 01", val: 111400, bm: 107900 },
    { date: "Mar 15", val: 109800, bm: 108400 },
    { date: "Apr 01", val: 114500, bm: 112000 },
    { date: "Apr 15", val: 116200, bm: 115100 },
    { date: "Apr 30", val: 118090, bm: 118860 },
  ];

  // Dynamically slice points according to selected timeFilter
  const getFilteredPoints = () => {
    switch (timeFilter) {
      case '1D': return rawEquityPoints.slice(-2);
      case '1W': return rawEquityPoints.slice(-4);
      case '1M': return rawEquityPoints.slice(-6);
      case '3M': return rawEquityPoints.slice(-10);
      case 'ALL':
      default: return rawEquityPoints;
    }
  };

  const equityPoints = getFilteredPoints();
  const minVal = 98000;
  const maxVal = 120000;
  const getY = (val) => 180 - ((val - minVal) / (maxVal - minVal)) * 160;
  const getX = (idx) => 30 + (idx / Math.max(1, equityPoints.length - 1)) * 520;

  const agentPointsSvg = equityPoints.map((p, i) => `${getX(i)},${getY(p.val)}`).join(' ');
  const benchmarkSvg = equityPoints.map((p, i) => `${getX(i)},${getY(p.bm)}`).join(' ');

  // Metrics from API with fallback
  const portfolioVal = overviewData?.portfolio?.value 
    ? `$${Number(overviewData.portfolio.value).toLocaleString('en-US', { minimumFractionDigits: 2 })}` 
    : '$118,090.00';
  const cumReturn = overviewData?.portfolio?.cumulative_return ?? 18.09;
  const sharpe = overviewData?.portfolio?.sharpe_ratio ?? 3.165;
  const maxDd = overviewData?.portfolio?.max_drawdown ?? -8.22;

  // Market prices
  const btcPrice = overviewData?.market?.BTC?.price 
    ? `$${Number(overviewData.market.BTC.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}` 
    : '$67,420.00';
  const btcChange = overviewData?.market?.BTC?.change_pct ?? 2.68;
  const btcMomentum = overviewData?.market?.BTC?.momentum ?? 'Bullish';

  const tslaPrice = overviewData?.market?.TSLA?.price 
    ? `$${Number(overviewData.market.TSLA.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}` 
    : '$244.12';
  const tslaChange = overviewData?.market?.TSLA?.change_pct ?? 1.24;
  const tslaMomentum = overviewData?.market?.TSLA?.momentum ?? 'Neutral';

  // Decisions list
  const defaultDecisions = [
    { id: "EQ-DEC-003842", timestamp: "2026-04-30 08:30:06", asset: "TSLA", action: "BUY", confidence: 0.87, supporting_memories: "News (ST), 10-Q (MT), 10-K (LT)", status: "Executed" },
    { id: "EQ-DEC-003841", timestamp: "2026-04-29 15:30:12", asset: "BTC", action: "SELL", confidence: 0.76, supporting_memories: "News (ST), Reflection (RF)", status: "Executed" },
    { id: "EQ-DEC-003840", timestamp: "2026-04-28 10:15:07", asset: "TSLA", action: "HOLD", confidence: 0.62, supporting_memories: "News (ST), 10-Q (MT)", status: "Executed" },
    { id: "EQ-DEC-003839", timestamp: "2026-04-27 08:30:06", asset: "BTC", action: "BUY", confidence: 0.81, supporting_memories: "10-Q (MT), 10-K (LT), Reflection (RF)", status: "Executed" },
    { id: "EQ-DEC-003838", timestamp: "2026-04-24 08:30:06", asset: "TSLA", action: "SELL", confidence: 0.71, supporting_memories: "News (ST), 10-Q (MT)", status: "Executed" }
  ];

  const allDecisions = overviewData?.latest_decisions || defaultDecisions;
  const filteredDecisions = allDecisions.filter(d => assetFilter === 'ALL' || d.asset === assetFilter);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Title & Filter Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white font-sans flex items-center gap-3">
            Command Center
            <span className="text-xs font-normal font-mono px-2.5 py-0.5 rounded border border-[#00D5E8]/40 text-[#00D5E8] bg-[#00D5E8]/10">
              OPERATIONAL
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Monitor autonomous intelligence, market context, and quantitative performance in real time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Asset Selectors */}
          <div className="flex items-center p-0.5 rounded-lg bg-[#0D131B] border border-[#253242]">
            {['ALL', 'BTC', 'TSLA'].map((tab) => (
              <button
                key={tab}
                onClick={() => setAssetFilter(tab)}
                className={`px-3 py-1 text-xs font-mono font-medium rounded-md transition-all ${
                  assetFilter === tab
                    ? 'bg-[#00D5E8] text-[#090D12] shadow-[0_0_10px_rgba(0,213,232,0.4)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab === 'ALL' ? 'All Assets' : tab}
              </button>
            ))}
          </div>

          {/* Quick Launch Agent */}
          <button
            onClick={() => onNavigate('workspace')}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#00D5E8] hover:bg-[#19e0f2] text-[#090D12] text-xs font-semibold font-sans transition-all shadow-[0_0_15px_rgba(0,213,232,0.3)]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Launch Agent</span>
          </button>
        </div>
      </div>

      {/* Top 4 Quantitative Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Portfolio Value */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] hover:border-[#0284C7] dark:hover:border-[#00D5E8]/40 shadow-sm transition-colors group">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span>PORTFOLIO VALUE</span>
            <Layers className="w-4 h-4 text-[#0284C7] dark:text-[#00D5E8]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">{portfolioVal}</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[11px] text-[#15803D] dark:text-[#26C98A] flex items-center gap-1 font-mono font-semibold">
              <TrendingUp className="w-3 h-3" /> +{cumReturn}% (+$18,090)
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Baseline: $100k</span>
          </div>
          <div className="mt-3 h-8 w-full">
            <svg viewBox="0 0 100 25" className="w-full h-full stroke-[#0284C7] dark:stroke-[#00D5E8] fill-none">
              <path d="M0,20 Q20,18 35,15 T70,8 T100,3" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Card 2: Cumulative Return */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] hover:border-emerald-500 dark:hover:border-[#26C98A]/40 shadow-sm transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span>CUMULATIVE RETURN</span>
            <TrendingUp className="w-4 h-4 text-[#15803D] dark:text-[#26C98A]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-[#15803D] dark:text-[#26C98A]">+{cumReturn}%</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[11px] text-slate-600 dark:text-slate-300 font-mono">Benchmark: +18.86%</span>
            <span className="text-[10px] text-slate-500 font-mono">Jan - Apr 2026</span>
          </div>
          <div className="mt-3 h-8 w-full">
            <svg viewBox="0 0 100 25" className="w-full h-full stroke-[#16A34A] dark:stroke-[#26C98A] fill-none">
              <path d="M0,22 Q30,16 60,10 T100,4" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Card 3: Sharpe Ratio */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] hover:border-blue-500 dark:hover:border-[#648CFF]/40 shadow-sm transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span>SHARPE RATIO</span>
            <Activity className="w-4 h-4 text-[#2563EB] dark:text-[#648CFF]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">{sharpe}</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[11px] text-[#15803D] dark:text-[#26C98A] font-mono font-medium">+32.6% vs Benchmark (2.387)</span>
            <span className="text-[10px] text-slate-500 font-mono">Annualized</span>
          </div>
          <div className="mt-3 h-8 w-full">
            <svg viewBox="0 0 100 25" className="w-full h-full stroke-[#2563EB] dark:stroke-[#648CFF] fill-none">
              <path d="M0,18 Q25,12 50,15 T75,6 T100,2" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Card 4: Maximum Drawdown */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] hover:border-red-500 dark:hover:border-[#F05265]/40 shadow-sm transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
            <span>MAXIMUM DRAWDOWN</span>
            <TrendingDown className="w-4 h-4 text-[#DC2626] dark:text-[#F05265]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-[#DC2626] dark:text-[#F05265]">{maxDd}%</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[11px] text-[#15803D] dark:text-[#26C98A] font-mono font-medium">Preserves Capital vs Peers</span>
            <span className="text-[10px] text-slate-500 font-mono">Peak-to-Trough</span>
          </div>
          <div className="mt-3 h-8 w-full">
            <svg viewBox="0 0 100 25" className="w-full h-full stroke-[#DC2626] dark:stroke-[#F05265] fill-none">
              <path d="M0,5 Q30,8 55,22 T80,14 T100,7" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      {/* Market Overview Row (BTC & TSLA filtered by assetFilter) */}
      <div className={`grid gap-4 ${assetFilter === 'ALL' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
        {/* BTC/USD Card */}
        {(assetFilter === 'ALL' || assetFilter === 'BTC') && (
          <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-50 dark:bg-[#F7931A]/20 border border-amber-300 dark:border-[#F7931A]/40 flex items-center justify-center font-bold text-amber-600 dark:text-[#F7931A] text-xs font-mono">
                  ₿
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">BTC / USD</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                      Market: Open
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Bitcoin · Crypto Specialist Persona</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">{btcPrice}</div>
                <div className={`text-xs font-mono flex items-center justify-end gap-1 ${btcChange >= 0 ? 'text-[#15803D] dark:text-[#26C98A]' : 'text-[#DC2626] dark:text-[#F05265]'}`}>
                  {btcChange >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {btcChange >= 0 ? `+${btcChange}%` : `${btcChange}%`} (24h)
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-[#253242]/60 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Momentum:</span>
                <span className="text-[#15803D] dark:text-[#26C98A] font-semibold">{btcMomentum}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">ETF Inflows:</span>
                <span className="text-slate-700 dark:text-slate-300">+$420M net</span>
              </div>
              <button 
                onClick={() => onNavigate('workspace')}
                className="text-[#0284C7] dark:text-[#00D5E8] hover:underline flex items-center gap-1 text-[11px] font-semibold"
              >
                Analyze <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* TSLA Card */}
        {(assetFilter === 'ALL' || assetFilter === 'TSLA') && (
          <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] flex flex-col justify-between shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-50 dark:bg-[#E82127]/20 border border-red-300 dark:border-[#E82127]/40 flex items-center justify-center font-bold text-red-600 dark:text-[#E82127] text-xs font-mono">
                  T
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">TSLA</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                      Market: Open
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Tesla, Inc. · Senior Equity Analyst Persona</span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold font-mono text-slate-900 dark:text-white">{tslaPrice}</div>
                <div className={`text-xs font-mono flex items-center justify-end gap-1 ${tslaChange >= 0 ? 'text-[#15803D] dark:text-[#26C98A]' : 'text-[#DC2626] dark:text-[#F05265]'}`}>
                  {tslaChange >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {tslaChange >= 0 ? `+${tslaChange}%` : `${tslaChange}%`} (24h)
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-[#253242]/60 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Momentum:</span>
                <span className="text-[#E5B454] font-semibold">{tslaMomentum}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">Vol Variance:</span>
                <span className="text-slate-300">Deliveries Catalyst</span>
              </div>
              <button 
                onClick={() => onNavigate('workspace')}
                className="text-[#00D5E8] hover:underline flex items-center gap-1 text-[11px]"
              >
                Analyze <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Grid: Portfolio Performance & Agent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Portfolio Performance Chart */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] flex flex-col justify-between shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#253242]">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white font-mono flex items-center gap-2">
                Portfolio Performance
                <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400 font-sans">(Equity Curve vs Benchmark)</span>
              </h2>
            </div>

            {/* Time toggles */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#0D131B] p-1 rounded-lg border border-slate-200 dark:border-[#253242] text-[11px] font-mono shadow-sm">
              {['1D', '1W', '1M', '3M', 'ALL'].map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeFilter(tf)}
                  className={`px-2 py-0.5 rounded transition-all ${timeFilter === tf ? 'bg-[#0284C7] dark:bg-[#00D5E8] text-white dark:text-[#090D12] font-semibold shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* SVG Chart */}
          <div className="mt-4 h-64 w-full relative">
            <svg viewBox="0 0 580 200" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D5E8" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#00D5E8" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="30" y1="20" x2="550" y2="20" stroke="#1B2633" strokeDasharray="3 3" />
              <line x1="30" y1="60" x2="550" y2="60" stroke="#1B2633" strokeDasharray="3 3" />
              <line x1="30" y1="100" x2="550" y2="100" stroke="#1B2633" strokeDasharray="3 3" />
              <line x1="30" y1="140" x2="550" y2="140" stroke="#1B2633" strokeDasharray="3 3" />
              <line x1="30" y1="180" x2="550" y2="180" stroke="#253242" />

              {/* Y Axis Labels */}
              <text x="5" y="25" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono">$120k</text>
              <text x="5" y="65" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono">$114k</text>
              <text x="5" y="105" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono">$108k</text>
              <text x="5" y="145" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono">$102k</text>
              <text x="5" y="185" fill="#64748B" fontSize="10" fontFamily="IBM Plex Mono">$98k</text>

              {/* Benchmark Polyline (Purple) */}
              <polyline
                points={benchmarkSvg}
                fill="none"
                stroke="#A855F7"
                strokeWidth="2"
                strokeDasharray="4 4"
                opacity="0.8"
              />

              {/* Agent Area Fill */}
              <polygon
                points={`30,180 ${agentPointsSvg} 550,180`}
                fill="url(#cyanGrad)"
              />

              {/* Agent Polyline (Cyan) */}
              <polyline
                points={agentPointsSvg}
                fill="none"
                stroke="#00D5E8"
                strokeWidth="2.5"
              />

              {/* X Axis Points Labels */}
              {equityPoints.map((p, i) => (
                <text
                  key={i}
                  x={getX(i)}
                  y="196"
                  fill="#64748B"
                  fontSize="9"
                  fontFamily="IBM Plex Mono"
                  textAnchor="middle"
                >
                  {p.date}
                </text>
              ))}
            </svg>
          </div>

          <div className="flex items-center justify-between text-xs font-mono pt-3 border-t border-slate-200 dark:border-[#253242]">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 bg-[#0284C7] dark:bg-[#00D5E8]"></span>
                <strong className="text-slate-900 dark:text-white">Cognyx Agent</strong> (+{cumReturn}%)
              </span>
              <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <span className="w-2.5 h-0.5 bg-[#A855F7] border-dashed"></span>
                Benchmark 60/40 (+18.86%)
              </span>
            </div>
            <span className="text-slate-500 text-[10px]">Active Horizon: {timeFilter}</span>
          </div>
        </div>

        {/* Right 1 Col: Live Agent State Pipeline */}
        <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#253242]">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white font-mono flex items-center gap-2">
                Reasoning Architecture
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 flex items-center gap-1 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#26C98A] animate-ping"></span> Live
                </span>
              </h2>
              <span className="text-[10px] text-slate-500 font-mono">Pipeline v2.0</span>
            </div>

            <div className="mt-4 space-y-3.5">
              {[
                { name: "Market Data Ingested", status: "Completed", time: "10:32:01", icon: CheckCircle2, color: "text-[#26C98A]" },
                { name: "4-Tier Memory Retrieval", status: "Completed", time: "10:32:02", icon: CheckCircle2, color: "text-[#26C98A]" },
                { name: "8-Block Context Assembly", status: "Completed", time: "10:32:04", icon: CheckCircle2, color: "text-[#26C98A]" },
                { name: "NVIDIA NIM Inference", status: "Running", time: "10:32:06", icon: Clock, color: "text-[#00D5E8] animate-spin" },
                { name: "Decision Validation", status: "Pending", time: "--:--:--", icon: AlertCircle, color: "text-slate-600" },
                { name: "Reflection Update", status: "Pending", time: "--:--:--", icon: AlertCircle, color: "text-slate-600" }
              ].map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-3.5 h-3.5 ${step.color}`} />
                      <span className={`font-mono ${step.status === 'Running' ? 'text-[#00D5E8] font-semibold' : (step.status === 'Completed' ? 'text-slate-300' : 'text-slate-500')}`}>
                        {step.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 text-[9px] font-mono rounded ${
                        step.status === 'Completed' ? 'bg-[#26C98A]/10 text-[#26C98A] border border-[#26C98A]/20' :
                        step.status === 'Running' ? 'bg-[#00D5E8]/10 text-[#00D5E8] border border-[#00D5E8]/30 animate-pulse' :
                        'bg-slate-800/40 text-slate-500'
                      }`}>
                        {step.status}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono w-14 text-right">{step.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-200 dark:border-[#253242] flex items-center justify-between">
            <span className="text-[11px] text-slate-500 dark:text-slate-400">Inspect full reasoning:</span>
            <button
              onClick={() => onNavigate('workspace')}
              className="text-xs font-mono text-[#0284C7] dark:text-[#00D5E8] hover:underline flex items-center gap-1 font-semibold"
            >
              Open Workspace <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Latest Agent Decisions Table */}
      <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#253242]">
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white font-mono">Latest Agent Decisions ({filteredDecisions.length})</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">High-conviction BUY / HOLD / SELL decisions generated with memory attribution.</p>
          </div>
          <button
            onClick={() => onNavigate('journal')}
            className="text-xs font-mono text-[#0284C7] dark:text-[#00D5E8] hover:underline flex items-center gap-1 font-semibold"
          >
            View Decision Journal <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto mt-3">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-slate-50 dark:bg-transparent text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-[#253242]">
                <th className="py-2.5 px-3">TIMESTAMP</th>
                <th className="py-2.5 px-3">ASSET</th>
                <th className="py-2.5 px-3">ACTION</th>
                <th className="py-2.5 px-3">CONFIDENCE</th>
                <th className="py-2.5 px-3">SUPPORTING MEMORIES</th>
                <th className="py-2.5 px-3">STATUS</th>
                <th className="py-2.5 px-3 text-right">INSPECT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#253242]/50 text-slate-700 dark:text-slate-300">
              {filteredDecisions.map((item) => (
                <tr key={item.id} className="hover:bg-[#0D131B]/50 transition-colors">
                  <td className="py-2.5 px-3 text-slate-400">{item.timestamp}</td>
                  <td className="py-2.5 px-3">
                    <span className="flex items-center gap-1.5 font-bold text-white">
                      {item.asset === 'BTC' ? <span className="text-[#F7931A]">₿</span> : <span className="text-[#E82127]">T</span>}
                      {item.asset}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono tracking-wider ${
                      item.action === 'BUY' ? 'bg-[#26C98A]/20 text-[#26C98A] border border-[#26C98A]/40' :
                      item.action === 'SELL' ? 'bg-[#F05265]/20 text-[#F05265] border border-[#F05265]/40' :
                      'bg-[#E5B454]/20 text-[#E5B454] border border-[#E5B454]/40'
                    }`}>
                      {item.action === 'BUY' && '▲ '}
                      {item.action === 'SELL' && '▼ '}
                      {item.action === 'HOLD' && '● '}
                      {item.action}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-200">{Math.round(item.confidence * 100)}%</td>
                  <td className="py-2.5 px-3 text-slate-400">{item.supporting_memories}</td>
                  <td className="py-2.5 px-3">
                    <span className="flex items-center gap-1 text-[11px] text-[#26C98A]">
                      <CheckCircle2 className="w-3 h-3" /> Executed
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => onNavigate('journal')}
                      className="px-2 py-1 rounded bg-[#0D131B] hover:bg-[#00D5E8] hover:text-[#090D12] border border-[#253242] text-[10px] text-slate-300 transition-colors"
                    >
                      Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* System Health Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* LLM Card */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-[#00D5E8]/10 border border-sky-200 dark:border-[#00D5E8]/30 flex items-center justify-center text-[#0284C7] dark:text-[#00D5E8]">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">LLM Provider (NVIDIA NIM)</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">mistralai/mistral-large-4-1t-a52b</div>
            </div>
          </div>
          <div className="text-right">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 dark:bg-[#26C98A]/10 text-[#15803D] dark:text-[#26C98A] border border-emerald-200 dark:border-[#26C98A]/30">
              Operational
            </span>
            <div className="text-[10px] text-slate-500 font-mono mt-1">Latency: 1.2s</div>
          </div>
        </div>

        {/* Vector DB Card */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-[#648CFF]/10 border border-blue-200 dark:border-[#648CFF]/30 flex items-center justify-center text-[#2563EB] dark:text-[#648CFF]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">Cognitive Store (ChromaDB)</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">1,071 Embedded Vectors</div>
            </div>
          </div>
          <div className="text-right">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 dark:bg-[#26C98A]/10 text-[#15803D] dark:text-[#26C98A] border border-emerald-200 dark:border-[#26C98A]/30">
              Connected
            </span>
            <div className="text-[10px] text-slate-500 font-mono mt-1">BAAI/bge-small</div>
          </div>
        </div>

        {/* Temporal Cutoff Card */}
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-[#26C98A]/10 border border-emerald-200 dark:border-[#26C98A]/30 flex items-center justify-center text-[#15803D] dark:text-[#26C98A]">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">Anti-Lookahead Engine</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Timestamp Filtering: Strict</div>
            </div>
          </div>
          <div className="text-right">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 dark:bg-[#26C98A]/10 text-[#15803D] dark:text-[#26C98A] border border-emerald-200 dark:border-[#26C98A]/30">
              Protected
            </span>
            <div className="text-[10px] text-slate-500 font-mono mt-1">0% Leakage</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandCenter;
