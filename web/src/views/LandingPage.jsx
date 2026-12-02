import React from 'react';
import { 
  ArrowRight, 
  ExternalLink, 
  Layers, 
  Bot, 
  TrendingUp, 
  Activity, 
  ShieldCheck, 
  BookOpen, 
  Award, 
  FileText,
  Play,
  RotateCcw,
  CheckCircle2,
  Terminal,
  Sun,
  Moon,
  KeyRound
} from 'lucide-react';
import { CognyxLogo } from '../components/Logo';
import { useTheme } from '../context/ThemeContext';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export const LandingPage = ({ onEnterPlatform, onSignIn, onSignUp, isAuthenticated = false, currentUser = null, onSignOut }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D12] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-[#0284C7] dark:selection:bg-[#00D5E8] selection:text-white dark:selection:text-[#090D12] transition-colors">
      {/* Top Navbar */}
      <nav className="h-16 border-b border-slate-200 dark:border-[#253242] bg-white/95 dark:bg-[#090D12]/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-50 transition-colors">
        <div className="flex items-center gap-8">
          <CognyxLogo size="md" />

          <div className="hidden md:flex items-center gap-6 text-xs font-mono text-slate-600 dark:text-slate-400">
            <button onClick={() => onEnterPlatform('workspace')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Architecture</button>
            <button onClick={() => onEnterPlatform('performance')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Performance</button>
            <button onClick={() => onEnterPlatform('research')} className="hover:text-slate-900 dark:hover:text-white transition-colors">Research</button>
            <a href="https://ceur-ws.org/Vol-4283/paper199.pdf" target="_blank" rel="noreferrer" className="hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1">
              Documentation <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Live Ticker Ribbon & CTAs */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-3 text-xs font-mono px-3 py-1 rounded bg-slate-100 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]">
            <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">BTC</strong> <span className="text-[#15803D] dark:text-[#26C98A] font-semibold">+2.68%</span>
            </span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            <span className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">TSLA</strong> <span className="text-[#15803D] dark:text-[#26C98A] font-semibold">+1.24%</span>
            </span>
          </div>

          <a 
            href="https://github.com/harshpatel080503/EdgeQuant-Agent"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 transition-colors shadow-sm"
            title="GitHub Repository"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-[#0284C7] dark:hover:border-[#00D5E8]/60 transition-all flex items-center justify-center group shadow-sm"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle theme mode"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon className="w-4 h-4 text-[#0284C7] group-hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-600 dark:text-slate-300 hidden sm:inline">
                Signed in as <strong className="text-[#0284C7] dark:text-[#00D5E8]">{currentUser?.name || 'Researcher'}</strong>
              </span>
              <button
                onClick={() => onEnterPlatform('dashboard')}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] dark:bg-[#00D5E8] dark:hover:bg-[#19e0f2] text-white dark:text-[#090D12] text-xs font-bold font-mono shadow-sm dark:shadow-[0_0_15px_rgba(0,213,232,0.4)] transition-all"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onSignOut}
                className="text-xs font-mono text-slate-500 hover:text-red-500 transition-colors px-2 py-1"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={onSignIn}
                className="text-xs font-mono text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors px-3 py-1.5 font-medium"
              >
                Sign In
              </button>

              <button
                onClick={onSignUp}
                className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D131B] hover:bg-slate-50 dark:hover:bg-[#182331] border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] font-bold transition-all shadow-sm dark:shadow-[0_0_10px_rgba(0,213,232,0.15)]"
              >
                Sign Up
              </button>

              <button
                onClick={() => onEnterPlatform('dashboard')}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] dark:bg-[#00D5E8] dark:hover:bg-[#19e0f2] text-white dark:text-[#090D12] text-xs font-bold font-mono shadow-sm dark:shadow-[0_0_20px_rgba(0,213,232,0.4)] transition-all"
              >
                <span>Launch Platform</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-16 lg:py-24 max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-12 overflow-hidden">
        {/* Left: Headline & CTAs */}
        <div className="max-w-2xl space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-[#00D5E8]/10 border border-sky-200 dark:border-[#00D5E8]/30 text-xs font-mono text-[#0284C7] dark:text-[#00D5E8]">
            <span className="w-2 h-2 rounded-full bg-[#0284C7] dark:bg-[#00D5E8] animate-pulse"></span>
            <span>RESEARCH-DRIVEN AUTONOMOUS INTELLIGENCE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans leading-[1.1]">
            Beyond Signals. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0284C7] via-[#4F46E5] to-[#0F172A] dark:from-[#00D5E8] dark:via-[#648CFF] dark:to-white">
              Towards Autonomous Intelligence.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
            An autonomous financial intelligence platform powered by hierarchical cognitive memory, retrieval-grounded reasoning, and quantitative decision-making for institutional-grade market operations.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onEnterPlatform('workspace')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] dark:bg-[#00D5E8] dark:hover:bg-[#19e0f2] text-white dark:text-[#090D12] font-bold text-xs font-mono shadow-sm dark:shadow-[0_0_25px_rgba(0,213,232,0.5)] transition-all"
            >
              <span>Explore Live Platform</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {!isAuthenticated ? (
              <button
                onClick={onSignUp}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#121B25] hover:bg-slate-50 dark:hover:bg-[#182331] border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] font-bold text-xs font-mono transition-all shadow-sm"
              >
                <KeyRound className="w-4 h-4" />
                <span>Create Account (Sign Up)</span>
              </button>
            ) : (
              <button
                onClick={() => onEnterPlatform('research')}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#121B25] hover:bg-slate-50 dark:hover:bg-[#182331] border border-slate-200 dark:border-[#253242] text-slate-900 dark:text-white font-bold text-xs font-mono transition-all shadow-sm"
              >
                <BookOpen className="w-4 h-4 text-[#0284C7] dark:text-[#00D5E8]" />
                <span>Explore Research</span>
              </button>
            )}
          </div>

          {/* Quick Features Tags */}
          <div className="flex flex-wrap items-center gap-4 pt-4 text-xs font-mono text-slate-500">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#00D5E8]" /> BTC & TSLA Personas</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#00D5E8]" /> 4-Tier Memory</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#00D5E8]" /> LLM Reasoning</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#00D5E8]" /> Anti-Lookahead</span>
          </div>
        </div>

        {/* Right: 3D Cognitive Memory Visualizer */}
        <div className="w-full lg:w-1/2 relative flex items-center justify-center">
          <div className="relative w-full max-w-lg p-8 rounded-3xl bg-white dark:bg-gradient-to-b dark:from-[#121B25]/80 dark:to-[#0D131B]/90 border border-slate-200 dark:border-[#253242] shadow-lg dark:shadow-[0_0_50px_rgba(0,213,232,0.15)] space-y-6">
            <div className="text-center">
              <span className="text-[10px] font-mono text-[#0284C7] dark:text-[#00D5E8] uppercase tracking-wider block font-semibold">
                Four-Tier Memory Architecture
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-mono mt-0.5">
                Cognitive Intelligence Core
              </h3>
            </div>

            {/* Visual 4-Stack Diagram */}
            <div className="space-y-3 font-mono text-xs">
              {/* Layer 4 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#182331] border border-amber-300 dark:border-[#E5B454]/60 flex items-center justify-between shadow-sm dark:shadow-[0_0_15px_rgba(229,180,84,0.15)]">
                <div>
                  <span className="text-amber-700 dark:text-[#E5B454] font-bold block">Reflection Memory</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Past decisions, outcomes & reflections</span>
                </div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">Ex-Post Learning</span>
              </div>

              {/* Layer 3 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#182331] border border-purple-300 dark:border-[#A855F7]/60 flex items-center justify-between shadow-sm">
                <div>
                  <span className="text-purple-700 dark:text-[#A855F7] font-bold block">Long-Term Memory</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Annual SEC 10-K filings & fundamentals</span>
                </div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">Multi-Year</span>
              </div>

              {/* Layer 2 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#182331] border border-blue-300 dark:border-[#648CFF]/60 flex items-center justify-between shadow-sm">
                <div>
                  <span className="text-blue-700 dark:text-[#648CFF] font-bold block">Mid-Term Memory</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Quarterly reports & SEC 10-Q disclosures</span>
                </div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">Quarterly</span>
              </div>

              {/* Layer 1 */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#182331] border border-sky-300 dark:border-[#00D5E8]/60 flex items-center justify-between shadow-sm dark:shadow-[0_0_15px_rgba(0,213,232,0.15)]">
                <div>
                  <span className="text-sky-700 dark:text-[#00D5E8] font-bold block">Short-Term Memory</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">Recent market news & live order book events</span>
                </div>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">24h - 7d</span>
              </div>
            </div>

            {/* Central Reasoning Badge */}
            <div className="p-3 rounded-xl bg-sky-50 dark:bg-[#00D5E8]/10 border border-sky-200 dark:border-[#00D5E8]/40 text-center font-mono text-xs">
              <span className="text-slate-900 dark:text-white font-bold block">Cognyx Reasoning Engine</span>
              <span className="text-[10px] text-[#0284C7] dark:text-[#00D5E8]">Compound Retrieval + NVIDIA NIM Reasoner</span>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Capabilities (4 Cards) */}
      <section className="px-6 py-16 border-t border-slate-200 dark:border-[#253242] bg-white dark:bg-[#0D131B]/50 transition-colors">
        <div className="max-w-7xl mx-auto space-y-10">
          <div>
            <span className="text-xs font-mono text-[#0284C7] dark:text-[#00D5E8] uppercase tracking-wider block font-semibold">Platform Capabilities</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-sans mt-1">
              A Cognitive Trading Intelligence Platform
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] hover:border-[#0284C7] dark:hover:border-[#00D5E8]/40 shadow-sm transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-[#00D5E8]/20 text-[#0284C7] dark:text-[#00D5E8] flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">Cognitive Memory Architecture</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                Four-tier hierarchical memory (short, mid, long, reflection) for multi-horizon financial context without context bloat.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] hover:border-blue-500 dark:hover:border-[#648CFF]/40 shadow-sm transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-[#648CFF]/20 text-[#2563EB] dark:text-[#648CFF] flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">Autonomous Financial Reasoning</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                LLM-driven quantitative reasoning with domain personas tailored for Bitcoin (macro liquidity) and Tesla (equity delivery variance).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] hover:border-emerald-500 dark:hover:border-[#26C98A]/40 shadow-sm transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-[#26C98A]/20 text-[#15803D] dark:text-[#26C98A] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">Retrieval-Grounded Decision Making</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                Semantically retrieve relevant, temporally valid disclosures for grounded BUY / HOLD / SELL execution.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] hover:border-amber-500 dark:hover:border-[#E5B454]/40 shadow-sm transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-[#E5B454]/20 text-[#B45309] dark:text-[#E5B454] flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">Quantitative Performance Lab</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                Rigorous evaluation using Sharpe ratio, maximum drawdown, volatility, and live competition benchmarks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Cognyx Works: The Decision-Making Pipeline */}
      <section className="px-6 py-16 border-t border-slate-200 dark:border-[#253242] bg-slate-50/60 dark:bg-transparent transition-colors">
        <div className="max-w-7xl mx-auto space-y-10">
          <div>
            <span className="text-xs font-mono text-[#0284C7] dark:text-[#00D5E8] uppercase tracking-wider block font-semibold">How Cognyx Works</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-sans mt-1">
              The Autonomous Decision-Making Pipeline
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 font-mono text-xs text-center">
            {[
              { step: "01", title: "Market Intelligence", desc: "Ingest spot price, news, and filings" },
              { step: "02", title: "Memory Retrieval", desc: "Query 4 ChromaDB memory tiers" },
              { step: "03", title: "Context Assembly", desc: "Build 8-block hierarchical prompt" },
              { step: "04", title: "LLM Reasoning", desc: "NVIDIA NIM inference (Mistral Large 4)" },
              { step: "05", title: "Decision Generation", desc: "High conviction BUY / SELL / HOLD" },
              { step: "06", title: "Reflection Update", desc: "Ex-post self-reflection stored" },
              { step: "07", title: "Portfolio Evaluation", desc: "CVXPY weight & risk optimization" },
            ].map((p, i) => (
              <div key={i} className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-[#0284C7] dark:text-[#00D5E8] font-bold text-sm block mb-1">{p.step}</span>
                  <h4 className="text-slate-900 dark:text-white font-bold">{p.title}</h4>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-sans mt-2">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quantitative Evaluation Results */}
      <section className="px-6 py-16 border-t border-slate-200 dark:border-[#253242] bg-white dark:bg-[#0D131B]/50 transition-colors">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#0284C7] dark:text-[#00D5E8] uppercase tracking-wider block font-semibold">Research Performance</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-sans mt-1">
                Quantitative Evaluation Results
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Historical Research Results (Jan – Apr 2026)</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
              <span className="text-[11px] text-slate-500">Cumulative Return</span>
              <div className="text-2xl font-bold text-[#15803D] dark:text-[#26C98A] mt-1">+18.09%</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
              <span className="text-[11px] text-slate-500">Sharpe Ratio</span>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">3.165</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
              <span className="text-[11px] text-slate-500">Max Drawdown</span>
              <div className="text-2xl font-bold text-[#DC2626] dark:text-[#F05265] mt-1">-8.22%</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm">
              <span className="text-[11px] text-slate-500">Annualised Volatility</span>
              <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">14.28%</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-[#253242] bg-white dark:bg-[#090D12] px-6 py-10 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <CognyxLogo size="md" />

          <div className="flex items-center gap-6 text-xs font-mono text-slate-600 dark:text-slate-500">
            <button onClick={() => onEnterPlatform('workspace')} className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">Agent Workspace</button>
            <button onClick={() => onEnterPlatform('memory')} className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">Memory Explorer</button>
            <button onClick={() => onEnterPlatform('performance')} className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">Performance Lab</button>
            <button onClick={() => onEnterPlatform('research')} className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">Research Paper</button>
          </div>

          <div className="text-xs font-mono text-slate-500 text-center md:text-right">
            <div className="text-slate-700 dark:text-slate-500">Cognyx v1.0 · CLEF 2026 Outstanding Paper</div>
            <div className="text-[10px] text-slate-400 dark:text-slate-600 mt-0.5">Research & Educational Prototype. Not Investment Advice.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
