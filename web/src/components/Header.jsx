import React, { useState } from 'react';
import { Search, Bell, Activity, Sparkles, Terminal, CheckCircle2, ChevronDown, ExternalLink, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Header = ({ currentView, onViewChange, onSearchClick, currentUser, onSignOut }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const { theme, isDark, toggleTheme } = useTheme();

  const getBreadcrumb = (view) => {
    switch (view) {
      case 'dashboard':
        return { section: 'Overview', page: 'Dashboard' };
      case 'workspace':
        return { section: 'Intelligence', page: 'Agent Workspace' };
      case 'memory':
        return { section: 'Intelligence', page: 'Memory Explorer' };
      case 'journal':
        return { section: 'Intelligence', page: 'Decision Journal' };
      case 'performance':
        return { section: 'Quantitative', page: 'Performance Lab' };
      case 'backtest':
        return { section: 'Quantitative', page: 'Backtesting Studio' };
      case 'research':
        return { section: 'Research', page: 'Architecture' };
      case 'settings':
        return { section: 'System', page: 'Settings' };
      default:
        return { section: 'Platform', page: view };
    }
  };

  const breadcrumb = getBreadcrumb(currentView);

  return (
    <header className="h-16 border-b border-slate-200 dark:border-[#253242] bg-white/95 dark:bg-[#090D12]/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40 transition-colors duration-200">
      {/* Left: Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-500 dark:text-slate-400">{breadcrumb.section}</span>
        <span className="text-slate-400 dark:text-slate-600">/</span>
        <span className="text-slate-900 dark:text-white font-medium">{breadcrumb.page}</span>
      </div>

      {/* Center: Search Bar */}
      <div className="hidden md:flex items-center">
        <button
          onClick={onSearchClick}
          className="flex items-center gap-3 w-80 lg:w-96 px-3.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] hover:border-[#0284C7] dark:hover:border-[#00D5E8]/60 text-slate-500 dark:text-slate-400 text-xs transition-colors group text-left shadow-sm"
        >
          <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0284C7] dark:group-hover:text-[#00D5E8] transition-colors" />
          <span className="flex-1">Search decisions, memories, runs...</span>
          <kbd className="px-1.5 py-0.5 text-[10px] bg-white dark:bg-[#182331] text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-[#253242] rounded font-mono shadow-sm">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right: Status Indicators & Profile */}
      <div className="flex items-center gap-3">
        {/* Environment Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-50 dark:bg-[#121B25] border border-sky-200 dark:border-[#00D5E8]/30 text-[#0284C7] dark:text-[#00D5E8] text-xs font-mono tracking-wide">
          <Terminal className="w-3.5 h-3.5" />
          <span>SIMULATION ENVIRONMENT</span>
        </div>

        {/* Backend Status Pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] text-xs text-slate-700 dark:text-slate-300 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#26C98A] animate-pulse"></span>
          <span className="text-[11px] hidden sm:inline text-slate-500 dark:text-slate-400">Backend:</span>
          <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200">Operational</span>
        </div>

        {/* Model Status Pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] text-xs text-slate-700 dark:text-slate-300 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#26C98A]"></span>
          <span className="text-[11px] hidden sm:inline text-slate-500 dark:text-slate-400">Model:</span>
          <span className="text-[11px] font-medium text-slate-800 dark:text-slate-200">Online</span>
        </div>

        {/* Theme Toggle Button (Light/Dark Mode) */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-[#0284C7] dark:hover:border-[#00D5E8]/60 transition-all flex items-center justify-center group shadow-sm"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme mode"
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
          ) : (
            <Moon className="w-4 h-4 text-[#0284C7] group-hover:-rotate-12 transition-transform duration-300" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 transition-colors relative shadow-sm"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#0284C7] dark:bg-[#00D5E8] rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 p-3 bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] rounded-xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-[#253242] mb-2">
                <span className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider font-mono">System Events</span>
                <span className="text-[10px] text-[#0284C7] dark:text-[#00D5E8] cursor-pointer">Clear</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]/70 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] dark:text-[#26C98A] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">Decision Executed: TSLA BUY</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">Memory retrieval & prompt synthesis completed</p>
                  </div>
                </div>
                <div className="p-2 rounded bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242]/70 flex items-start gap-2">
                  <Activity className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#00D5E8] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">Memory Sync Completed</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">ChromaDB re-indexed 1,071 historical vectors</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar & Sign Out */}
        <div className="flex items-center gap-2">
          <div
            onClick={() => onViewChange('settings')}
            className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#00D5E8] to-[#648CFF] text-[#090D12] font-bold text-xs flex items-center justify-center cursor-pointer shadow-sm hover:opacity-90 transition-opacity"
            title={`${currentUser?.name || 'Researcher'} (${currentUser?.email || 'Settings'})`}
          >
            {(currentUser?.name || 'R').charAt(0).toUpperCase()}
          </div>
          <button
            onClick={onSignOut}
            title="Sign Out"
            className="hidden sm:inline-block text-slate-600 dark:text-slate-400 hover:text-red-500 text-xs font-mono px-2 py-1 rounded bg-white dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] transition-colors shadow-sm"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
