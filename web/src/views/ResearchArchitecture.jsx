import React from 'react';
import { 
  GitFork, 
  Award, 
  BookOpen, 
  ExternalLink, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  RotateCcw, 
  Terminal,
  FileText
} from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);


export const ResearchArchitecture = () => {
  const researchTeam = [
    { name: "Urvi Kava", role: "Lead Researcher", focus: "Agentic AI, NLP, Information Retrieval", initial: "UK" },
    { name: "Harsh Patel", role: "Researcher", focus: "Financial ML, Quantitative Reasoning, LLM Systems", initial: "HP" },
    { name: "Thomas Mandl", role: "Research Advisor", focus: "Information Retrieval, NLP, Evaluation", initial: "TM" },
    { name: "Sandip Modha", role: "Faculty Advisor", focus: "Machine Learning, AI Systems, Quantitative Finance", initial: "SM" }
  ];

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Title & Paper Badges */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#253242]">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans flex items-center gap-3">
            Inside Cognyx
            <span className="text-xs font-normal font-mono px-2.5 py-0.5 rounded border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] bg-sky-50 dark:bg-[#00D5E8]/10 font-semibold">
              RESEARCH ARCHITECTURE
            </span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-sans">
            Research-driven autonomous financial intelligence powered by hierarchical cognitive memory.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-amber-50 dark:bg-[#E5B454]/10 border border-amber-200 dark:border-[#E5B454]/40 text-amber-700 dark:text-[#E5B454] text-xs font-mono flex items-center gap-1.5 font-semibold">
            <Award className="w-3.5 h-3.5" /> CLEF FinMMEval 2026 Outstanding Paper Award
          </span>
          <span className="px-2.5 py-1 rounded bg-sky-50 dark:bg-[#00D5E8]/10 border border-sky-200 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] text-xs font-mono font-semibold">
            IEEE GSCON 2027 Accepted
          </span>
        </div>
      </div>

      {/* Research Abstract Overview */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white font-mono uppercase tracking-wider flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#0284C7] dark:text-[#00D5E8]" /> Research Abstract & Problem Statement
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
          Conventional trading agents often make decisions based on limited recent context, which can lead to incomplete understanding of long-term fundamentals, corporate disclosures, and past decision outcomes. Cognyx introduces a <strong>four-tier hierarchical cognitive memory system</strong> to support retrieval-grounded financial decision-making over multiple temporal horizons, combining market signals, recent news, and SEC filings with reflection-based learning to enhance decision quality, robustness, and quantitative explainability.
        </p>
      </div>

      {/* System Architecture 7-Layer Interactive Diagram */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-6">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white font-mono uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0284C7] dark:text-[#00D5E8]" /> System Architecture: Cognyx Autonomous Trading Agent
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-sans">End-to-end cognitive decision pipeline with continuous reflection loop.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 font-mono text-xs">
          {/* Layer 1: Input Layer */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] space-y-2">
            <span className="text-[#0284C7] dark:text-[#00D5E8] font-bold block">1. Input Layer</span>
            <div className="space-y-1 text-[10px] text-slate-600 dark:text-slate-400">
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Market Data (OHLCV)</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Financial News Feeds</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">SEC 10-Q (Quarterly)</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">SEC 10-K (Annual)</div>
            </div>
          </div>

          {/* Layer 2: Cognitive Memory */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] space-y-2">
            <span className="text-[#2563EB] dark:text-[#648CFF] font-bold block">2. Memory Layer</span>
            <div className="space-y-1 text-[10px] text-slate-600 dark:text-slate-400">
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm text-[#0284C7] dark:text-[#00D5E8] font-semibold">Short-Term (ST)</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm text-[#2563EB] dark:text-[#648CFF] font-semibold">Mid-Term (MT)</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm text-[#7C3AED] dark:text-[#A855F7] font-semibold">Long-Term (LT)</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm text-[#B45309] dark:text-[#E5B454] font-semibold">Reflection (RF)</div>
            </div>
          </div>

          {/* Layer 3: Retrieval Layer */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] space-y-2">
            <span className="text-[#7C3AED] dark:text-[#A855F7] font-bold block">3. Retrieval Layer</span>
            <div className="space-y-1 text-[10px] text-slate-600 dark:text-slate-400">
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">BGE Embeddings (384d)</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Semantic Top-K Match</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Compound Scoring</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm text-[#15803D] dark:text-[#26C98A] font-semibold">Anti-Lookahead Guard</div>
            </div>
          </div>

          {/* Layer 4: Reasoning Layer */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] space-y-2">
            <span className="text-[#B45309] dark:text-[#E5B454] font-bold block">4. Reasoning Layer</span>
            <div className="space-y-1 text-[10px] text-slate-600 dark:text-slate-400">
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Asset Expert Persona</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">8-Block Prompt Engine</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Mistral Large 4 (NIM)</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Expectation Variance</div>
            </div>
          </div>

          {/* Layer 5: Decision Layer */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] space-y-2">
            <span className="text-[#15803D] dark:text-[#26C98A] font-bold block">5. Decision Layer</span>
            <div className="space-y-1 text-[10px] text-slate-600 dark:text-slate-400">
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Structured JSON Parser</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm text-[#15803D] dark:text-[#26C98A] font-semibold">BUY / HOLD / SELL</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">CVXPY Portfolio Optim</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Position Weights</div>
            </div>
          </div>

          {/* Layer 6: Reflection Layer */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] space-y-2">
            <span className="text-[#DC2626] dark:text-[#F05265] font-bold block">6. Reflection Loop</span>
            <div className="space-y-1 text-[10px] text-slate-600 dark:text-slate-400">
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Ex-Post Evaluation</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">Reflection Synthesis</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm">ChromaDB Persistence</div>
              <div className="p-1 rounded bg-white dark:bg-[#121B25] border border-slate-200 dark:border-transparent shadow-sm text-[#15803D] dark:text-[#26C98A] font-semibold">Continuous Learning</div>
            </div>
          </div>
        </div>

        {/* Continuous Learning Loop Banner */}
        <div className="p-3 rounded-xl bg-sky-50 dark:bg-[#00D5E8]/10 border border-sky-200 dark:border-[#00D5E8]/40 text-center font-mono text-xs text-[#0284C7] dark:text-[#00D5E8] flex items-center justify-center gap-2 font-medium">
          <RotateCcw className="w-4 h-4 animate-spin" />
          <span>Continuous Learning Loop: Decision → Market Outcome → Reflection Record → Stored in Cognitive Memory → Higher Alpha in Future Cycles</span>
        </div>
      </div>

      {/* Core Research Contributions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-2">
          <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-[#00D5E8]/20 text-[#0284C7] dark:text-[#00D5E8] flex items-center justify-center font-bold font-mono">01</div>
          <h3 className="text-xs font-bold text-slate-900 dark:text-white font-mono">Hierarchical Memory</h3>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 font-sans">Multi-horizon retention separating fast news signals from quarterly disclosures and secular fundamentals.</p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-2">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-[#648CFF]/20 text-[#2563EB] dark:text-[#648CFF] flex items-center justify-center font-bold font-mono">02</div>
          <h3 className="text-xs font-bold text-slate-900 dark:text-white font-mono">Retrieval-Grounded Reasoning</h3>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 font-sans">Semantically grounded context construction prevents hallucinations and forces verifiable evidence citations.</p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-[#26C98A]/20 text-[#15803D] dark:text-[#26C98A] flex items-center justify-center font-bold font-mono">03</div>
          <h3 className="text-xs font-bold text-slate-900 dark:text-white font-mono">Anti-Lookahead Safeguards</h3>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 font-sans">Strict temporal filtering ensures no post-cutoff disclosure leaks into backtest inferences, making results robust.</p>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-2">
          <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-[#E5B454]/20 text-[#B45309] dark:text-[#E5B454] flex items-center justify-center font-bold font-mono">04</div>
          <h3 className="text-xs font-bold text-slate-900 dark:text-white font-mono">Reflection Memory</h3>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 font-sans">Post-decision performance analysis updates reflection memory, enabling adaptive learning without model weight updates.</p>
        </div>
      </div>

      {/* Publication & Research Team */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Publication Card */}
        <div className="p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-4 font-mono text-xs flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-slate-900 dark:text-white font-bold uppercase tracking-wider block pb-2 border-b border-slate-200 dark:border-[#253242]">
              Published Paper
            </span>
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#0284C7] dark:text-[#00D5E8] font-sans">
                Cognyx Agent: A Tiered Cognitive Memory Architecture for LLM-Driven Financial Decision Making
              </h4>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 font-sans">
                Urvi Kava, Harsh Patel, Thomas Mandl, Sandip Modha
              </p>
              <div className="text-[10px] text-slate-500">
                CLEF 2026 – FinMMEval (Task 3: Agent Market Arena) · CEUR Workshop Proceedings
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-[#253242]">
            <a
              href="https://ceur-ws.org/Vol-4283/paper199.pdf"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] dark:bg-[#00D5E8] dark:hover:bg-[#19e0f2] text-white dark:text-[#090D12] font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <FileText className="w-4 h-4" />
              <span>Read CEUR Paper (PDF)</span>
            </a>
            <a
              href="https://github.com/harshpatel080503/EdgeQuant-Agent"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2 rounded-lg bg-slate-50 dark:bg-[#0D131B] hover:bg-slate-100 dark:hover:bg-[#182331] border border-slate-200 dark:border-[#253242] text-slate-800 dark:text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View on GitHub</span>
            </a>
          </div>
        </div>

        {/* Research Team (2 cols) */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-sm space-y-4">
          <span className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider block pb-2 border-b border-slate-200 dark:border-[#253242]">
            Research Team & Authors
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {researchTeam.map((member, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] flex items-center gap-3 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#0284C7] to-[#4F46E5] dark:from-[#00D5E8] dark:to-[#648CFF] text-white dark:text-[#090D12] font-bold flex items-center justify-center text-xs font-mono shrink-0 shadow-sm dark:shadow-[0_0_10px_rgba(0,213,232,0.3)]">
                  {member.initial}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white font-sans">{member.name}</div>
                  <div className="text-[11px] text-[#0284C7] dark:text-[#00D5E8] font-mono font-semibold">{member.role}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{member.focus}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResearchArchitecture;
