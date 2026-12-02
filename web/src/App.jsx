import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import CommandCenter from './views/CommandCenter';
import AgentWorkspace from './views/AgentWorkspace';
import MemoryExplorer from './views/MemoryExplorer';
import PerformanceLab from './views/PerformanceLab';
import BacktestingStudio from './views/BacktestingStudio';
import DecisionJournal from './views/DecisionJournal';
import ResearchArchitecture from './views/ResearchArchitecture';
import SettingsDashboard from './views/SettingsDashboard';
import LandingPage from './views/LandingPage';
import AuthPage from './views/AuthPage';
import { Search, X, Bot, Layers, BarChart3, FlaskConical, BookOpen, Settings, ArrowRight } from 'lucide-react';

export function App() {
  // Always load Landing Page by default when opening the URL
  const [currentView, setCurrentView] = useState('landing');
  const [authMode, setAuthMode] = useState('signin'); // 'signin' or 'signup'
  const [authMessage, setAuthMessage] = useState('');
  
  // Authentication State
  const [token, setToken] = useState(() => localStorage.getItem('cognyx_token') || localStorage.getItem('edgequant_token'));
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('cognyx_user') || localStorage.getItem('edgequant_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Validate active session with backend on mount
  useEffect(() => {
    if (token) {
      fetch(`/api/v1/auth/me?token=${encodeURIComponent(token)}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.authenticated && data.user) {
            setUser(data.user);
            localStorage.setItem('cognyx_user', JSON.stringify(data.user));
          } else {
            // Invalid session
            localStorage.removeItem('cognyx_token');
            localStorage.removeItem('cognyx_user');
            localStorage.removeItem('edgequant_token');
            localStorage.removeItem('edgequant_user');
            setToken(null);
            setUser(null);
          }
        })
        .catch(() => {
          // Keep offline state if server check temporarily fails
        });
    }
  }, [token]);

  // Middleware Guard: Intercepts navigation to ensure user is authenticated
  const handleNavigate = (targetView) => {
    if (targetView === 'landing') {
      setCurrentView('landing');
      return;
    }
    if (targetView === 'auth') {
      setCurrentView('auth');
      return;
    }

    // Protected view requested: check if user is signed in
    if (!token || !user) {
      setAuthMode('signin');
      setAuthMessage('Authentication Required: Please sign in or create an account to access the platform.');
      setCurrentView('auth');
      return;
    }

    // Authenticated: allow navigation
    setCurrentView(targetView);
  };

  const handleLoginSuccess = (loggedInUser, sessionToken) => {
    setUser(loggedInUser);
    setToken(sessionToken);
    setAuthMessage('');
    setCurrentView('dashboard');
  };

  const handleSignOut = async () => {
    try {
      if (token) {
        await fetch(`/api/v1/auth/signout?token=${encodeURIComponent(token)}`, { method: 'POST' });
      }
    } catch (e) {
      console.error('Sign out error:', e);
    } finally {
      localStorage.removeItem('cognyx_token');
      localStorage.removeItem('cognyx_user');
      localStorage.removeItem('edgequant_token');
      localStorage.removeItem('edgequant_user');
      setUser(null);
      setToken(null);
      setCurrentView('landing');
    }
  };

  // Quick navigation items for Cmd+K search modal
  const searchItems = [
    { id: "dashboard", label: "Command Center (Dashboard)", icon: BarChart3, category: "Overview" },
    { id: "workspace", label: "Agent Workspace (6-Stage Pipeline)", icon: Bot, category: "Intelligence" },
    { id: "memory", label: "Memory Explorer (4-Tier ChromaDB)", icon: Layers, category: "Intelligence" },
    { id: "journal", label: "Decision Journal & Reflections", icon: BookOpen, category: "Intelligence" },
    { id: "performance", label: "Quantitative Performance Lab", icon: BarChart3, category: "Quantitative" },
    { id: "backtest", label: "Backtesting Studio & Historical Replay", icon: FlaskConical, category: "Quantitative" },
    { id: "research", label: "Inside Cognyx (Research & Architecture)", icon: BookOpen, category: "Research" },
    { id: "settings", label: "System Settings & Model Config", icon: Settings, category: "System" }
  ];

  const filteredSearchItems = searchItems.filter(item => 
    item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // If on Landing Page
  if (currentView === 'landing') {
    return (
      <LandingPage
        onEnterPlatform={(targetView = 'dashboard') => handleNavigate(targetView)}
        onSignIn={() => {
          setAuthMode('signin');
          setAuthMessage('');
          setCurrentView('auth');
        }}
        onSignUp={() => {
          setAuthMode('signup');
          setAuthMessage('');
          setCurrentView('auth');
        }}
        isAuthenticated={Boolean(token && user)}
        currentUser={user}
        onSignOut={handleSignOut}
      />
    );
  }

  // If on Authentication Page (Sign In / Sign Up)
  if (currentView === 'auth') {
    return (
      <AuthPage
        initialMode={authMode}
        initialMessage={authMessage}
        onLoginSuccess={handleLoginSuccess}
        onBackToLanding={() => setCurrentView('landing')}
      />
    );
  }

  // Protected Platform View (Middleware validated)
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-[#090D12] text-slate-900 dark:text-slate-100 overflow-hidden font-sans transition-colors">
      {/* Left Sidebar */}
      <Sidebar
        currentView={currentView}
        onViewChange={(view) => handleNavigate(view)}
        onToggleLanding={() => setCurrentView('landing')}
        currentUser={user}
        onSignOut={handleSignOut}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-[#090D12]">
        {/* Top Header */}
        <Header
          currentView={currentView}
          onViewChange={(view) => handleNavigate(view)}
          onSearchClick={() => setShowSearchModal(true)}
          currentUser={user}
          onSignOut={handleSignOut}
        />

        {/* View Routing Body */}
        <main className="flex-1 overflow-y-auto">
          {currentView === 'dashboard' && <CommandCenter onNavigate={(view) => handleNavigate(view)} />}
          {currentView === 'workspace' && <AgentWorkspace onNavigate={(view) => handleNavigate(view)} />}
          {currentView === 'memory' && <MemoryExplorer onNavigate={(view) => handleNavigate(view)} />}
          {currentView === 'journal' && <DecisionJournal onNavigate={(view) => handleNavigate(view)} />}
          {currentView === 'performance' && <PerformanceLab />}
          {currentView === 'backtest' && <BacktestingStudio onNavigate={(view) => handleNavigate(view)} />}
          {currentView === 'research' && <ResearchArchitecture />}
          {currentView === 'settings' && <SettingsDashboard />}
        </main>
      </div>

      {/* Global Quick Search (Cmd+K) Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-black/50 dark:bg-black/80 backdrop-blur-sm z-50 flex items-start justify-center pt-20 p-4">
          <div className="bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
            <div className="p-4 border-b border-slate-200 dark:border-[#253242] flex items-center gap-3">
              <Search className="w-4 h-4 text-[#0284C7] dark:text-[#00D5E8]" />
              <input
                type="text"
                autoFocus
                placeholder="Jump to any module, run, or memory layer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none font-mono placeholder-slate-400 dark:placeholder-slate-500"
              />
              <button
                onClick={() => setShowSearchModal(false)}
                className="p-1 rounded bg-slate-100 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredSearchItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      handleNavigate(item.id);
                      setShowSearchModal(false);
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-[#182331] text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] group-hover:border-[#0284C7] dark:group-hover:border-[#00D5E8]/60 flex items-center justify-center text-slate-400 group-hover:text-[#0284C7] dark:group-hover:text-[#00D5E8]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">{item.label}</div>
                        <div className="text-[10px] text-slate-500">{item.category}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 group-hover:text-[#0284C7] dark:group-hover:text-[#00D5E8]" />
                  </button>
                );
              })}
            </div>

            <div className="p-3 border-t border-slate-200 dark:border-[#253242] bg-slate-50 dark:bg-[#090D12] text-[10px] font-mono text-slate-500 flex items-center justify-between">
              <span>Navigate with mouse or enter</span>
              <span>ESC to close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
