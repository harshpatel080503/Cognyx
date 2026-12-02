import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowUpRight, 
  ArrowDownRight, 
  ShieldCheck, 
  Sliders,
  RotateCcw,
  Zap
} from 'lucide-react';

export const PaperTrading = () => {
  const [paperState, setPaperState] = useState({
    available_cash: 62410.00,
    portfolio_equity: 118090.00,
    initial_capital: 100000.00,
    unrealized_pnl: 2086.00,
    unrealized_pnl_pct: 2.09,
    realized_pnl: 16004.00,
    total_exposure: 55680.00,
    total_exposure_pct: 47.15,
    positions: {
      TSLA: { side: "BUY", position: "Long", qty: 50, entry_price: 244.12, current_price: 250.80, exposure: 12540.00, unrealized_pnl: 334.00, unrealized_pnl_pct: 2.74 },
      BTC: { side: "BUY", position: "Long", qty: 0.64, entry_price: 65210.00, current_price: 67420.00, exposure: 43136.00, unrealized_pnl: 1752.00, unrealized_pnl_pct: 3.39 }
    },
    risk_controls: {
      daily_loss_limit: -5000.0,
      max_position_size: 25000.0,
      max_portfolio_exposure: 80000.0,
      trading_paused: false,
      emergency_stop: false
    }
  });

  const [orderAsset, setOrderAsset] = useState('TSLA');
  const [orderAction, setOrderAction] = useState('BUY');
  const [orderQty, setOrderQty] = useState(50);
  const [orderMessage, setOrderMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPaperPortfolio = () => {
    fetch('/api/v1/paper-trading')
      .then(res => res.json())
      .then(data => {
        if (data.positions) {
          setPaperState(data);
        }
      })
      .catch(err => console.error("Error fetching paper trading portfolio:", err));
  };

  useEffect(() => {
    fetchPaperPortfolio();
  }, []);

  const executeOrder = async () => {
    setIsSubmitting(true);
    setOrderMessage('');
    try {
      const res = await fetch('/api/v1/paper-trading/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ asset: orderAsset, action: orderAction, qty: Number(orderQty) })
      });
      const data = await res.json();
      if (res.ok) {
        setOrderMessage(data.message || `Executed: ${orderAction} ${orderQty} ${orderAsset}`);
        fetchPaperPortfolio();
      } else {
        setOrderMessage(`Error: ${data.detail || 'Order execution failed'}`);
      }
    } catch (err) {
      setOrderMessage('Simulation order error: Network or backend issue.');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setOrderMessage(''), 5000);
    }
  };

  const toggleEmergencyStop = async () => {
    const nextVal = !paperState.risk_controls.emergency_stop;
    setPaperState(prev => ({
      ...prev,
      risk_controls: { ...prev.risk_controls, emergency_stop: nextVal }
    }));
    try {
      await fetch('/api/v1/paper-trading/risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emergency_stop: nextVal })
      });
    } catch (err) {
      console.error("Error updating emergency stop:", err);
    }
  };

  const togglePause = async () => {
    const nextVal = !paperState.risk_controls.trading_paused;
    setPaperState(prev => ({
      ...prev,
      risk_controls: { ...prev.risk_controls, trading_paused: nextVal }
    }));
    try {
      await fetch('/api/v1/paper-trading/risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trading_paused: nextVal })
      });
    } catch (err) {
      console.error("Error updating pause:", err);
    }
  };

  const quickFillOrder = (asset, action, qty) => {
    setOrderAsset(asset);
    setOrderAction(action);
    setOrderQty(qty);
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#253242]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white font-sans flex items-center gap-3">
            Paper Trading
            <span className="text-xs font-normal font-mono px-2.5 py-0.5 rounded border border-[#E5B454]/40 text-[#E5B454] bg-[#E5B454]/10">
              SIMULATED PORTFOLIO
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Monitor simulated portfolio positions, test autonomous order executions, and enforce risk control boundaries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1 rounded bg-[#26C98A]/10 border border-[#26C98A]/40 text-[#26C98A] text-xs font-mono">
            Environment: SANDBOX ACTIVE
          </div>
        </div>
      </div>

      {/* Portfolio Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-xl bg-[#121B25] border border-[#253242]">
          <span className="text-xs text-slate-400 font-mono">PORTFOLIO EQUITY</span>
          <div className="text-xl font-bold font-mono text-white mt-1">
            ${Number(paperState.portfolio_equity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Base: $100,000</span>
        </div>

        <div className="p-4 rounded-xl bg-[#121B25] border border-[#253242]">
          <span className="text-xs text-slate-400 font-mono">AVAILABLE CASH</span>
          <div className="text-xl font-bold font-mono text-slate-200 mt-1">
            ${Number(paperState.available_cash).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Liquid Capital</span>
        </div>

        <div className="p-4 rounded-xl bg-[#121B25] border border-[#253242]">
          <span className="text-xs text-slate-400 font-mono">UNREALIZED P&L</span>
          <div className={`text-xl font-bold font-mono mt-1 ${paperState.unrealized_pnl >= 0 ? 'text-[#26C98A]' : 'text-[#F05265]'}`}>
            {paperState.unrealized_pnl >= 0 ? '+' : ''}${Number(paperState.unrealized_pnl).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-[#26C98A] font-mono">Open Positions</span>
        </div>

        <div className="p-4 rounded-xl bg-[#121B25] border border-[#253242]">
          <span className="text-xs text-slate-400 font-mono">REALIZED P&L</span>
          <div className="text-xl font-bold font-mono text-[#26C98A] mt-1">
            +${Number(paperState.realized_pnl).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Historical Closed</span>
        </div>

        <div className="p-4 rounded-xl bg-[#121B25] border border-[#253242]">
          <span className="text-xs text-slate-400 font-mono">TOTAL EXPOSURE</span>
          <div className="text-xl font-bold font-mono text-[#00D5E8] mt-1">
            ${Number(paperState.total_exposure).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[10px] text-slate-500 font-mono">Market Assets</span>
        </div>
      </div>

      {/* Main Grid: Active Positions & Order Preview Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Active Simulated Positions Table */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-[#121B25] border border-[#253242]">
          <div className="flex items-center justify-between pb-3 border-b border-[#253242]">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Active Paper Positions ({Object.keys(paperState.positions || {}).length} Open)
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Updated Real-Time</span>
          </div>

          <div className="overflow-x-auto mt-3">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="text-slate-500 border-b border-[#253242]">
                  <th className="py-2 px-3">ASSET</th>
                  <th className="py-2 px-3">SIDE</th>
                  <th className="py-2 px-3">QTY</th>
                  <th className="py-2 px-3">ENTRY PRICE</th>
                  <th className="py-2 px-3">CURRENT PRICE</th>
                  <th className="py-2 px-3">EXPOSURE</th>
                  <th className="py-2 px-3 text-right">UNREALIZED P&L</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#253242]/50 text-slate-300">
                {Object.entries(paperState.positions || {}).map(([sym, pos]) => (
                  <tr key={sym} className="hover:bg-[#0D131B] transition-colors">
                    <td className="py-2.5 px-3 font-bold text-white flex items-center gap-1.5">
                      {sym === 'BTC' ? <span className="text-[#F7931A]">₿</span> : <span className="text-[#E82127]">T</span>}
                      {sym}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        pos.side === 'BUY' ? 'bg-[#26C98A]/20 text-[#26C98A]' : 'bg-[#F05265]/20 text-[#F05265]'
                      }`}>
                        {pos.position || 'Long'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">{pos.qty}</td>
                    <td className="py-2.5 px-3 text-slate-400">${Number(pos.entry_price).toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-white font-bold">${Number(pos.current_price).toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-slate-200">${Number(pos.exposure).toLocaleString()}</td>
                    <td className={`py-2.5 px-3 text-right font-bold ${pos.unrealized_pnl >= 0 ? 'text-[#26C98A]' : 'text-[#F05265]'}`}>
                      {pos.unrealized_pnl >= 0 ? '+' : ''}${Number(pos.unrealized_pnl).toLocaleString()} ({pos.unrealized_pnl_pct}%)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick-Fill Presets */}
          <div className="mt-5 pt-3 border-t border-[#253242]">
            <span className="text-[10px] text-slate-400 font-mono block mb-2 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#00D5E8]" /> Quick-Fill Order Presets:
            </span>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <button
                onClick={() => quickFillOrder('TSLA', 'BUY', 50)}
                className="px-2.5 py-1 rounded bg-[#0D131B] hover:bg-[#182331] border border-[#253242] text-slate-300"
              >
                +50 TSLA (BUY)
              </button>
              <button
                onClick={() => quickFillOrder('TSLA', 'SELL', 25)}
                className="px-2.5 py-1 rounded bg-[#0D131B] hover:bg-[#182331] border border-[#253242] text-slate-300"
              >
                -25 TSLA (SELL)
              </button>
              <button
                onClick={() => quickFillOrder('BTC', 'BUY', 0.25)}
                className="px-2.5 py-1 rounded bg-[#0D131B] hover:bg-[#182331] border border-[#253242] text-slate-300"
              >
                +0.25 BTC (BUY)
              </button>
              <button
                onClick={() => quickFillOrder('BTC', 'SELL', 0.15)}
                className="px-2.5 py-1 rounded bg-[#0D131B] hover:bg-[#182331] border border-[#253242] text-slate-300"
              >
                -0.15 BTC (SELL)
              </button>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Simulated Order Execution Panel */}
        <div className="p-5 rounded-xl bg-[#121B25] border border-[#253242] space-y-4 font-mono text-xs">
          <span className="font-bold text-white uppercase tracking-wider block pb-2 border-b border-[#253242]">
            Order Execution (Simulation)
          </span>

          <div className="space-y-3">
            <div>
              <label className="text-[10px] text-slate-500 block mb-1">Target Asset</label>
              <select
                value={orderAsset}
                onChange={(e) => setOrderAsset(e.target.value)}
                className="w-full px-3 py-1.5 rounded bg-[#0D131B] border border-[#253242] text-white focus:border-[#00D5E8] focus:outline-none"
              >
                <option value="TSLA">TSLA (Tesla, Inc. - $244.12)</option>
                <option value="BTC">BTC (Bitcoin - $67,420.00)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] text-slate-500 block mb-1">Simulated Action</label>
              <div className="grid grid-cols-3 gap-2">
                {['BUY', 'SELL', 'HOLD'].map((act) => (
                  <button
                    key={act}
                    onClick={() => setOrderAction(act)}
                    className={`py-1.5 rounded border text-center font-bold ${
                      orderAction === act
                        ? (act === 'BUY' ? 'bg-[#26C98A]/20 border-[#26C98A] text-[#26C98A]' : (act === 'SELL' ? 'bg-[#F05265]/20 border-[#F05265] text-[#F05265]' : 'bg-[#E5B454]/20 border-[#E5B454] text-[#E5B454]'))
                        : 'bg-[#0D131B] border-[#253242] text-slate-400'
                    }`}
                  >
                    {act}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] text-slate-500 block mb-1">Position Size (Units)</label>
              <input
                type="number"
                step="any"
                value={orderQty}
                onChange={(e) => setOrderQty(e.target.value)}
                className="w-full px-3 py-1.5 rounded bg-[#0D131B] border border-[#253242] text-white focus:border-[#00D5E8] focus:outline-none"
              />
            </div>

            <div className="p-3 rounded-lg bg-[#0D131B] border border-[#253242] space-y-1.5 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Order Type:</span>
                <span className="text-slate-300">Market (Instant Simulation)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated Exposure:</span>
                <span className="text-white font-bold">
                  ≈ ${(Number(orderQty) * (orderAsset === 'TSLA' ? 244.12 : 67420.00)).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {orderMessage && (
              <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-[11px] animate-in fade-in">
                {orderMessage}
              </div>
            )}

            <button
              onClick={executeOrder}
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-lg bg-[#00D5E8] hover:bg-[#19e0f2] text-[#090D12] font-bold text-xs font-mono shadow-[0_0_15px_rgba(0,213,232,0.3)] transition-all"
            >
              {isSubmitting ? 'EXECUTING ORDER...' : 'SUBMIT SIMULATED ORDER'}
            </button>
          </div>
        </div>
      </div>

      {/* Risk Controls Row */}
      <div className="p-5 rounded-xl bg-[#121B25] border border-[#253242] space-y-4 font-mono text-xs">
        <span className="font-bold text-white uppercase tracking-wider block pb-2 border-b border-[#253242]">
          Institutional Risk Controls (Simulation Guardrails)
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3 rounded-lg bg-[#0D131B] border border-[#253242]">
            <span className="text-slate-500 text-[10px] block">Daily Loss Limit</span>
            <div className="text-base font-bold text-white mt-1">-$5,000.00</div>
            <span className="text-[10px] text-slate-500">5.0% of capital</span>
          </div>

          <div className="p-3 rounded-lg bg-[#0D131B] border border-[#253242]">
            <span className="text-slate-500 text-[10px] block">Max Position Size</span>
            <div className="text-base font-bold text-white mt-1">$25,000.00</div>
            <span className="text-[10px] text-slate-500">25.0% of equity</span>
          </div>

          <div className="p-3 rounded-lg bg-[#0D131B] border border-[#253242] flex items-center justify-between">
            <div>
              <span className="text-slate-500 text-[10px] block">Trading Pause</span>
              <div className="text-sm font-bold text-white mt-0.5">
                {paperState.risk_controls?.trading_paused ? 'PAUSED' : 'ACTIVE'}
              </div>
            </div>
            <button
              onClick={togglePause}
              className={`w-9 h-5 rounded-full transition-colors relative ${paperState.risk_controls?.trading_paused ? 'bg-[#E5B454]' : 'bg-slate-700'}`}
            >
              <span className={`w-3.5 h-3.5 rounded-full bg-[#090D12] absolute top-0.5 transition-transform ${paperState.risk_controls?.trading_paused ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>

          <div className="p-3 rounded-lg bg-[#0D131B] border border-[#253242] flex items-center justify-between">
            <div>
              <span className="text-slate-500 text-[10px] block">Emergency Stop</span>
              <div className="text-sm font-bold text-white mt-0.5">
                {paperState.risk_controls?.emergency_stop ? 'HALTED' : 'STANDBY'}
              </div>
            </div>
            <button
              onClick={toggleEmergencyStop}
              className={`w-9 h-5 rounded-full transition-colors relative ${paperState.risk_controls?.emergency_stop ? 'bg-[#F05265]' : 'bg-slate-700'}`}
            >
              <span className={`w-3.5 h-3.5 rounded-full bg-[#090D12] absolute top-0.5 transition-transform ${paperState.risk_controls?.emergency_stop ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaperTrading;
