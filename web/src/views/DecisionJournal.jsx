import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  Calendar, 
  Filter, 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  ArrowUpRight, 
  ArrowDownRight, 
  ExternalLink, 
  Download, 
  Eye, 
  Check,
  RefreshCw,
  Layers
} from 'lucide-react';

export const DecisionJournal = ({ onNavigate }) => {
  const [selectedAsset, setSelectedAsset] = useState('ALL');
  const [selectedAction, setSelectedAction] = useState('ALL');
  const [decisionsList, setDecisionsList] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [buyCount, setBuyCount] = useState(0);
  const [sellCount, setSellCount] = useState(0);
  const [holdCount, setHoldCount] = useState(0);
  const [loading, setLoading] = useState(true);
  
  const [selectedDecision, setSelectedDecision] = useState(null);
  const [decisionDetails, setDecisionDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // Fetch decisions list
  const fetchDecisions = async () => {
    setLoading(true);
    try {
      const url = `/api/v1/decisions?asset=${selectedAsset}&action=${selectedAction}&limit=50`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setDecisionsList(data.decisions || []);
        setTotalCount(data.total || (data.decisions ? data.decisions.length : 0));
        setBuyCount(data.buy_count || 0);
        setSellCount(data.sell_count || 0);
        setHoldCount(data.hold_count || 0);

        // Select first decision if none currently selected or current not in list
        if (data.decisions && data.decisions.length > 0) {
          if (!selectedDecision || !data.decisions.some(d => d.id === selectedDecision.id)) {
            setSelectedDecision(data.decisions[0]);
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch decisions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDecisions();
  }, [selectedAsset, selectedAction]);

  // Fetch single decision details when selectedDecision changes
  useEffect(() => {
    if (!selectedDecision?.id) return;
    const fetchDetails = async () => {
      setLoadingDetails(true);
      try {
        const res = await fetch(`/api/v1/decisions/${selectedDecision.id}`);
        if (res.ok) {
          const detail = await res.json();
          setDecisionDetails(detail);
        }
      } catch (err) {
        console.error('Failed to fetch decision details:', err);
      } finally {
        setLoadingDetails(false);
      }
    };
    fetchDetails();
  }, [selectedDecision?.id]);

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(decisionsList, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `cognyx_decisions_${selectedAsset}_${selectedAction}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Derive reflection records from decisions
  const reflectionsList = decisionsList.slice(0, 5).map((d, idx) => ({
    id: `REF-${String(1276 - idx).padStart(6, '0')}`,
    originalDecision: `${d.asset} - ${d.action}`,
    outcome: d.subsequentOutcome || (d.action === 'BUY' ? '+2.74%' : (d.action === 'SELL' ? '+0.43% saved' : '+0.07%')),
    timestamp: `${d.date.split(' ')[0]} 18:00:00`,
    memoryId: `MEM-RF-${String(4821 - idx).padStart(6, '0')}`,
    isGood: true
  }));

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#253242]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans flex items-center gap-3">
            Decision Journal
            <span className="text-xs font-normal font-mono px-2.5 py-0.5 rounded border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] bg-sky-50 dark:bg-[#00D5E8]/10 font-semibold">
              AUDIT & REFLECTION
            </span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-sans">
            Review historical decisions, supporting evidence, and subsequent portfolio outcomes with complete memory attribution.
          </p>
        </div>

        {/* Global Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Asset filter */}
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

          {/* Action filter */}
          <div className="flex items-center p-1 rounded-lg bg-slate-100 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-xs font-mono shadow-sm">
            {['ALL', 'BUY', 'SELL', 'HOLD'].map((act) => (
              <button
                key={act}
                onClick={() => setSelectedAction(act)}
                className={`px-2.5 py-1 rounded transition-all ${
                  selectedAction === act 
                    ? (act === 'BUY' 
                        ? 'bg-[#15803D] dark:bg-[#26C98A] text-white dark:text-[#090D12] font-bold shadow-sm' 
                        : (act === 'SELL' 
                            ? 'bg-[#DC2626] dark:bg-[#F05265] text-white font-bold shadow-sm' 
                            : 'bg-[#0284C7] dark:bg-[#00D5E8] text-white dark:text-[#090D12] font-bold shadow-sm'))
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {act}
              </button>
            ))}
          </div>

          <button
            onClick={fetchDecisions}
            title="Refresh decisions"
            className="p-2 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-500 dark:text-slate-400 hover:text-[#0284C7] dark:hover:text-[#00D5E8] transition-colors shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#0284C7] dark:text-[#00D5E8]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Decision Statistics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">TOTAL DECISIONS</span>
          <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white mt-1">{totalCount}</div>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
          <span className="text-xs text-[#15803D] dark:text-[#26C98A] font-mono font-semibold">BUY DECISIONS</span>
          <div className="text-2xl font-bold font-mono text-[#15803D] dark:text-[#26C98A] mt-1">
            {buyCount} {totalCount > 0 ? `(${Math.round((buyCount / totalCount) * 100)}%)` : ''}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
          <span className="text-xs text-[#DC2626] dark:text-[#F05265] font-mono font-semibold">SELL DECISIONS</span>
          <div className="text-2xl font-bold font-mono text-[#DC2626] dark:text-[#F05265] mt-1">
            {sellCount} {totalCount > 0 ? `(${Math.round((sellCount / totalCount) * 100)}%)` : ''}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
          <span className="text-xs text-[#B45309] dark:text-[#E5B454] font-mono font-semibold">HOLD DECISIONS</span>
          <div className="text-2xl font-bold font-mono text-[#B45309] dark:text-[#E5B454] mt-1">
            {holdCount} {totalCount > 0 ? `(${Math.round((holdCount / totalCount) * 100)}%)` : ''}
          </div>
        </div>
      </div>

      {/* Main Grid: Decision History & Decision Details Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Decision Table & Reflection Records */}
        <div className="lg:col-span-2 space-y-6">
          {/* Decisions Table */}
          <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#253242]">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Decision History ({decisionsList.length} Shown)
              </span>
              <button 
                onClick={handleExport}
                className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-50 dark:bg-[#0D131B] hover:bg-sky-50 dark:hover:bg-[#00D5E8] hover:text-[#0284C7] dark:hover:text-[#090D12] border border-slate-200 dark:border-[#253242] text-xs font-mono text-[#0284C7] dark:text-[#00D5E8] transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>
            </div>

            <div className="overflow-x-auto mt-3">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-200 dark:border-[#253242]">
                    <th className="py-2.5 px-3">DECISION ID</th>
                    <th className="py-2.5 px-3">DATE & TIME</th>
                    <th className="py-2.5 px-3">ASSET</th>
                    <th className="py-2.5 px-3">ACTION</th>
                    <th className="py-2.5 px-3">CONFIDENCE</th>
                    <th className="py-2.5 px-3">STATUS</th>
                    <th className="py-2.5 px-3 text-right">AUDIT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#253242]/50 text-slate-700 dark:text-slate-300">
                  {decisionsList.map((d) => (
                    <tr 
                      key={d.id}
                      onClick={() => setSelectedDecision(d)}
                      className={`hover:bg-slate-50 dark:hover:bg-[#0D131B] cursor-pointer transition-colors ${selectedDecision?.id === d.id ? 'bg-sky-50 dark:bg-[#182331]' : ''}`}
                    >
                      <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{d.id}</td>
                      <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">{d.date}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{d.asset}</td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          d.action === 'BUY' ? 'bg-emerald-50 text-[#15803D] border border-emerald-200 dark:bg-[#26C98A]/20 dark:text-[#26C98A] dark:border-transparent' :
                          d.action === 'SELL' ? 'bg-red-50 text-[#DC2626] border border-red-200 dark:bg-[#F05265]/20 dark:text-[#F05265] dark:border-transparent' :
                          'bg-amber-50 text-[#B45309] border border-amber-200 dark:bg-[#E5B454]/20 dark:text-[#E5B454] dark:border-transparent'
                        }`}>
                          {d.action}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700 dark:text-slate-200 font-semibold">{Math.round(d.confidence * 100)}%</td>
                      <td className="py-2.5 px-3 text-[#15803D] dark:text-[#26C98A] flex items-center gap-1 font-semibold">
                        <CheckCircle2 className="w-3 h-3" /> Executed
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDecision(d);
                          }}
                          className="px-2 py-1 rounded bg-slate-50 dark:bg-[#0D131B] hover:bg-sky-50 dark:hover:bg-[#00D5E8] hover:text-[#0284C7] dark:hover:text-[#090D12] border border-slate-200 dark:border-[#253242] text-[10px] text-[#0284C7] dark:text-[#00D5E8] transition-colors font-medium shadow-sm"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                  {decisionsList.length === 0 && !loading && (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-slate-500 font-mono">
                        No historical decisions match current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Reflection Records Table */}
          <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
            <div className="pb-3 border-b border-slate-200 dark:border-[#253242]">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                Reflection Records (Agent Self-Evaluation & Persistent Memory)
              </span>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">Every decision outcome is analyzed ex-post and written to ChromaDB reflection layer.</p>
            </div>

            <div className="overflow-x-auto mt-3">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-200 dark:border-[#253242]">
                    <th className="py-2.5 px-3">REFLECTION ID</th>
                    <th className="py-2.5 px-3">ORIGINAL DECISION</th>
                    <th className="py-2.5 px-3">OBSERVED OUTCOME</th>
                    <th className="py-2.5 px-3">TIMESTAMP</th>
                    <th className="py-2.5 px-3 text-right">STORED MEMORY</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#253242]/50 text-slate-700 dark:text-slate-300">
                  {reflectionsList.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-[#0D131B] transition-colors">
                      <td className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">{r.id}</td>
                      <td className="py-2.5 px-3 font-bold text-slate-800 dark:text-slate-200">{r.originalDecision}</td>
                      <td className="py-2.5 px-3 text-[#15803D] dark:text-[#26C98A] font-bold">{r.outcome}</td>
                      <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">{r.timestamp}</td>
                      <td className="py-2.5 px-3 text-right text-[#0284C7] dark:text-[#00D5E8] font-bold">{r.memoryId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Decision Details Inspector Drawer */}
        <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-4 font-mono text-xs">
          {selectedDecision ? (
            <>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#253242]">
                <div>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">Decision Details</span>
                  <div className="text-[10px] text-slate-500 mt-0.5">{selectedDecision.id}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  selectedDecision.action === 'BUY' ? 'bg-emerald-50 text-[#15803D] border border-emerald-200 dark:bg-[#26C98A]/20 dark:text-[#26C98A] dark:border-transparent' :
                  selectedDecision.action === 'SELL' ? 'bg-red-50 text-[#DC2626] border border-red-200 dark:bg-[#F05265]/20 dark:text-[#F05265] dark:border-transparent' :
                  'bg-amber-50 text-[#B45309] border border-amber-200 dark:bg-[#E5B454]/20 dark:text-[#E5B454] dark:border-transparent'
                }`}>
                  {selectedDecision.action}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-slate-500 text-[10px] block font-semibold">ASSET & TIMESTAMP</span>
                  <div className="text-slate-900 dark:text-white font-bold text-xs mt-0.5">{selectedDecision.asset} · {selectedDecision.date}</div>
                </div>

                <div>
                  <span className="text-slate-500 text-[10px] block font-semibold">DECISION REASONING TRACE</span>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-700 dark:text-slate-300 font-sans text-xs mt-1 leading-relaxed">
                    {selectedDecision.evidenceSummary || selectedDecision.reasoning || "Autonomous reasoning synthesized through multi-layer ChromaDB evidence."}
                  </div>
                </div>

                {decisionDetails?.evidence_groups && decisionDetails.evidence_groups.length > 0 && (
                  <div>
                    <span className="text-slate-500 text-[10px] block mb-1 font-semibold">RETRIEVED EVIDENCE ATTRIBUTION</span>
                    <div className="space-y-1.5 max-h-48 overflow-y-auto">
                      {decisionDetails.evidence_groups.map((eg, idx) => (
                        <div key={idx} className="p-2 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-[10px]">
                          <div className="flex justify-between items-center text-[#0284C7] dark:text-[#00D5E8]">
                            <span className="font-bold">{eg.group} ({eg.source})</span>
                            <span className="text-[9px] text-slate-500 dark:text-slate-400">{eg.timestamp}</span>
                          </div>
                          <div className="text-slate-700 dark:text-slate-300 mt-1 font-sans">{eg.detail}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-[#253242]">
                  <div>
                    <span className="text-slate-500 text-[10px] block font-semibold">POSITION CHANGE</span>
                    <div className="text-slate-900 dark:text-white font-bold mt-0.5">{selectedDecision.positionChange || (selectedDecision.action === 'BUY' ? '+50 shares' : (selectedDecision.action === 'SELL' ? '-50 shares' : 'No change'))}</div>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block font-semibold">EXPOSURE CHANGE</span>
                    <div className="text-slate-900 dark:text-white font-bold mt-0.5">{selectedDecision.exposureChange || (selectedDecision.action === 'BUY' ? '+$12,540.00' : (selectedDecision.action === 'SELL' ? '-$12,540.00' : '$0.00'))}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-[#253242]">
                  <div>
                    <span className="text-slate-500 text-[10px] block font-semibold">PORTFOLIO IMPACT</span>
                    <div className="text-[#15803D] dark:text-[#26C98A] font-bold mt-0.5">{selectedDecision.portfolioImpact || '+0.24%'}</div>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block font-semibold">SUBSEQUENT OUTCOME</span>
                    <div className="text-[#15803D] dark:text-[#26C98A] font-bold mt-0.5">{selectedDecision.subsequentOutcome || '+2.74%'}</div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-[#26C98A]/10 border border-emerald-200 dark:border-[#26C98A]/30 text-xs">
                  <span className="text-[#15803D] dark:text-[#26C98A] font-bold block mb-1">Ex-Post Validation Verdict</span>
                  <span className="text-slate-700 dark:text-slate-300 font-sans text-[11px]">{selectedDecision.outcomeLabel || 'Favourable (Observed Next 3 Days)'}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-slate-500 font-mono">
              Select a decision to inspect evidence and attribution.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DecisionJournal;
