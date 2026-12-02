import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  Layers, 
  BookOpen, 
  BarChart3, 
  FlaskConical, 
  GitFork, 
  Settings,
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  LogOut,
  Globe
} from 'lucide-react';
import { CognyxLogo } from './Logo';

export const Sidebar = ({ currentView, onViewChange, onToggleLanding, currentUser, onSignOut }) => {
  const navSections = [
    {
      title: "OVERVIEW",
      items: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard }
      ]
    },
    {
      title: "INTELLIGENCE",
      items: [
        { id: "workspace", label: "Agent Workspace", icon: Bot, badge: "Live" },
        { id: "memory", label: "Memory Explorer", icon: Layers },
        { id: "journal", label: "Decision Journal", icon: BookOpen }
      ]
    },
    {
      title: "QUANTITATIVE",
      items: [
        { id: "performance", label: "Performance Lab", icon: BarChart3 },
        { id: "backtest", label: "Backtesting Studio", icon: FlaskConical }
      ]
    },
    {
      title: "RESEARCH",
      items: [
        { id: "research", label: "Architecture", icon: GitFork }
      ]
    },
    {
      title: "SYSTEM",
      items: [
        { id: "settings", label: "Settings", icon: Settings }
      ]
    }
  ];

  return (
    <aside className="w-64 bg-white dark:bg-[#090D12] border-r border-slate-200 dark:border-[#253242] flex flex-col h-screen select-none shrink-0 sticky top-0 transition-colors">
      {/* Brand Header */}
      <div className="h-16 px-5 border-b border-slate-200 dark:border-[#253242] flex items-center justify-between">
        <button 
          onClick={() => onViewChange('dashboard')} 
          className="hover:opacity-90 transition-opacity text-left focus:outline-none"
        >
          <CognyxLogo size="md" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {navSections.map((section) => (
          <div key={section.title} className="space-y-1">
            <h3 className="px-3 text-[11px] font-mono tracking-wider text-slate-500 font-semibold uppercase">
              {section.title}
            </h3>
            <div className="space-y-0.5 mt-1.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                      isActive
                        ? "bg-sky-50 text-[#0284C7] border border-sky-200 dark:bg-[#121B25] dark:text-[#00D5E8] dark:border-[#00D5E8]/40 shadow-sm dark:shadow-[0_0_15px_rgba(0,213,232,0.15)]"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#0D131B]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 transition-colors ${
                        isActive ? "text-[#0284C7] dark:text-[#00D5E8]" : "text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200"
                      }`} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className={`px-1.5 py-0.5 text-[9px] font-mono uppercase rounded-full ${
                        isActive 
                          ? "bg-sky-100 text-[#0284C7] dark:bg-[#00D5E8]/20 dark:text-[#00D5E8]" 
                          : "bg-emerald-50 text-[#15803D] dark:bg-emerald-500/10 dark:text-emerald-400"
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Switcher: User & Landing Page */}
      <div className="p-3 border-t border-slate-200 dark:border-[#253242] bg-slate-50/80 dark:bg-[#090D12]/95 space-y-2">
        {currentUser && (
          <div className="p-2.5 rounded-xl bg-white dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#00D5E8] to-[#648CFF] text-[#090D12] font-bold text-xs flex items-center justify-center shrink-0">
                {(currentUser.name || 'U').charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate font-sans">{currentUser.name || 'Researcher'}</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate font-mono">{currentUser.email}</div>
              </div>
            </div>

            <button
              onClick={onSignOut}
              title="Sign Out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <button
          onClick={onToggleLanding}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-[#0D131B] hover:bg-slate-100 dark:hover:bg-[#121B25] border border-slate-200 dark:border-[#253242] transition-colors shadow-sm"
        >
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#00D5E8]" />
            <span>Public Landing Page</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        </button>

        <div className="px-3 py-1.5 rounded-lg bg-slate-100/60 dark:bg-[#0D131B]/60 border border-slate-200 dark:border-[#253242]/40 text-[10px] text-slate-500 flex items-center justify-between font-mono">
          <span>Cognyx v1.0</span>
          <span className="text-[#15803D] dark:text-[#26C98A]">CLEF 2026 Winner</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

