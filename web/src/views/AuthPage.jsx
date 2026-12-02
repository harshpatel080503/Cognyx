import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Play, 
  ShieldCheck, 
  Layers, 
  Bot, 
  TrendingUp, 
  Lock, 
  Mail, 
  User, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Check, 
  HelpCircle,
  KeyRound,
  Sparkles,
  Sun,
  Moon
} from 'lucide-react';
import { CognyxLogo } from '../components/Logo';
import { useTheme } from '../context/ThemeContext';

export const AuthPage = ({ onLoginSuccess, onBackToLanding, initialMode = 'signin', initialMessage = '' }) => {
  const { isDark, toggleTheme } = useTheme();
  const [mode, setMode] = useState(initialMode); // 'signin' or 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(initialMessage || '');
  const [successMessage, setSuccessMessage] = useState('');
  const [suggestSignUp, setSuggestSignUp] = useState(false);

  // Clear messages on mode switch
  const switchMode = (newMode) => {
    setMode(newMode);
    setErrorMessage('');
    setSuccessMessage('');
    setSuggestSignUp(false);
  };

  // Password Validation Engine
  const criteria = {
    length: password.length >= 8 && password.length <= 12,
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>\-_+=\[\]~`/\\]/.test(password),
  };

  const passedCount = Object.values(criteria).filter(Boolean).length;
  const isPasswordValid = Object.values(criteria).every(Boolean);

  // Strength calculation
  let strengthLabel = 'Too Short';
  let strengthColor = 'bg-slate-600';
  let strengthTextColor = 'text-slate-400';
  let strengthPercent = 0;

  if (password.length > 0) {
    if (password.length > 12) {
      strengthLabel = 'Too Long (Max 12 chars)';
      strengthColor = 'bg-red-500';
      strengthTextColor = 'text-red-400';
      strengthPercent = 25;
    } else if (passedCount <= 2 || password.length < 8) {
      strengthLabel = 'Weak';
      strengthColor = 'bg-red-500';
      strengthTextColor = 'text-red-400';
      strengthPercent = 25;
    } else if (passedCount === 3 || passedCount === 4) {
      strengthLabel = 'Moderate';
      strengthColor = 'bg-amber-400';
      strengthTextColor = 'text-amber-400';
      strengthPercent = 65;
    } else if (isPasswordValid) {
      strengthLabel = 'Strong & Secure';
      strengthColor = 'bg-[#26C98A]';
      strengthTextColor = 'text-[#26C98A]';
      strengthPercent = 100;
    }
  }

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    setSuggestSignUp(false);

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please enter both your email address and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.setItem('cognyx_token', data.token);
        localStorage.setItem('cognyx_user', JSON.stringify(data.user));
        localStorage.setItem('edgequant_token', data.token);
        localStorage.setItem('edgequant_user', JSON.stringify(data.user));
        onLoginSuccess(data.user, data.token);
      } else {
        const errMsg = data.detail || data.error || 'Authentication failed.';
        setErrorMessage(errMsg);
        if (res.status === 404 || errMsg.toLowerCase().includes('sign up first')) {
          setSuggestSignUp(true);
        }
      }
    } catch (err) {
      setErrorMessage('Failed to connect to authentication server. Please verify backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!isPasswordValid) {
      setErrorMessage('Please ensure your password satisfies all 4 complexity rules below (8–12 chars, uppercase, number, special char).');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please re-type your password confirmation.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/v1/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setSuccessMessage('Account created successfully in SQLite database! Please sign in with your credentials now.');
        setMode('signin');
        setPassword('');
        setConfirmPassword('');
      } else {
        setErrorMessage(data.detail || data.error || 'Registration failed.');
      }
    } catch (err) {
      setErrorMessage('Failed to register account with SQLite database. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D12] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-[#0284C7] dark:selection:bg-[#00D5E8] selection:text-white dark:selection:text-[#090D12] transition-colors">
      {/* Top Bar */}
      <div className="h-16 px-6 sm:px-8 flex items-center justify-between border-b border-slate-200 dark:border-[#253242]/60 bg-white/95 dark:bg-[#090D12]/90 backdrop-blur-md sticky top-0 z-50 transition-colors">
        <button onClick={onBackToLanding} className="hover:opacity-90 flex items-center gap-2">
          <CognyxLogo size="md" />
        </button>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-600 dark:text-slate-400">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-[#0284C7] dark:hover:border-[#00D5E8]/60 transition-all flex items-center justify-center shadow-sm"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle theme mode"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400 hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon className="w-4 h-4 text-[#0284C7] hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>

          {mode === 'signin' ? (
            <>
              <span className="hidden sm:inline">Don't have an account?</span>
              <button 
                onClick={() => switchMode('signup')}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D131B] hover:bg-slate-100 dark:hover:bg-[#182331] border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] font-bold transition-all shadow-sm"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">Already registered?</span>
              <button 
                onClick={() => switchMode('signin')}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#0D131B] hover:bg-slate-100 dark:hover:bg-[#182331] border border-sky-300 dark:border-[#00D5E8]/40 text-[#0284C7] dark:text-[#00D5E8] font-bold transition-all shadow-sm"
              >
                Sign In
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 lg:p-12 max-w-7xl mx-auto w-full gap-8 lg:gap-14">
        
        {/* Left Side: Brand Narrative & 4-Tier Memory Proof */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-[#00D5E8]/10 border border-sky-200 dark:border-[#00D5E8]/30 text-xs font-mono text-[#0284C7] dark:text-[#00D5E8]">
            <KeyRound className="w-3.5 h-3.5" />
            <span>SECURE INSTITUTIONAL GATEWAY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Autonomous Alpha <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0284C7] via-[#4F46E5] to-[#0F172A] dark:from-[#00D5E8] dark:via-[#648CFF] dark:to-white">
              Grounded in Memory.
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans max-w-lg">
            Cognyx enforces strict four-tier cognitive memory attribution, temporal anti-lookahead filters, and quantitative decision verification powered by state-of-the-art LLM reasoning.
          </p>

          {/* Cognitive Architecture Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] space-y-3.5 max-w-md shadow-md dark:shadow-lg">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-900 dark:text-white font-bold flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#0284C7] dark:text-[#00D5E8]" /> Four-Tier Memory Engine
              </span>
              <span className="text-[#15803D] dark:text-[#26C98A] text-[10px] font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#26C98A] animate-pulse"></span>
                ChromaDB Live (1,071 docs)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-sky-300 dark:border-[#00D5E8]/40">
                <span className="text-sky-700 dark:text-[#00D5E8] font-bold block text-[11px]">Short-Term</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">News & sentiment feeds</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-blue-300 dark:border-[#648CFF]/40">
                <span className="text-blue-700 dark:text-[#648CFF] font-bold block text-[11px]">Mid-Term</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">SEC 10-Q quarterly reports</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-purple-300 dark:border-[#A855F7]/40">
                <span className="text-purple-700 dark:text-[#A855F7] font-bold block text-[11px]">Long-Term</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">SEC 10-K annual fundamentals</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0D131B] border border-amber-300 dark:border-[#E5B454]/40">
                <span className="text-amber-700 dark:text-[#E5B454] font-bold block text-[11px]">Reflection</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">Self-evaluated theses</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Sign In / Sign Up Card */}
        <div className="w-full lg:w-1/2 max-w-md">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#121B25] border border-slate-200 dark:border-[#253242] shadow-xl dark:shadow-[0_0_50px_rgba(0,0,0,0.6)] space-y-5">
            
            {/* Mode Switch Tabs */}
            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] text-xs font-mono">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className={`flex-1 py-2 rounded-lg font-bold transition-all text-center ${
                  mode === 'signin' 
                    ? 'bg-[#0284C7] dark:bg-[#00D5E8] text-white dark:text-[#090D12] shadow-sm dark:shadow-[0_0_15px_rgba(0,213,232,0.3)]' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className={`flex-1 py-2 rounded-lg font-bold transition-all text-center ${
                  mode === 'signup' 
                    ? 'bg-[#0284C7] dark:bg-[#00D5E8] text-white dark:text-[#090D12] shadow-sm dark:shadow-[0_0_15px_rgba(0,213,232,0.3)]' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Sign Up
              </button>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-sans">
                {mode === 'signin' ? 'Sign In to Cognyx' : 'Create an Account'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
                {mode === 'signin' 
                  ? 'Access your autonomous quantitative research terminal.' 
                  : 'Register your credentials in the local SQLite database.'}
              </p>
            </div>

            {/* Error Message Alert */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/40 text-red-300 text-xs font-sans flex items-start gap-2.5 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <span>{errorMessage}</span>
                  {suggestSignUp && (
                    <div className="mt-2">
                      <button
                        type="button"
                        onClick={() => switchMode('signup')}
                        className="px-2.5 py-1 rounded bg-red-500/20 hover:bg-red-500/30 text-white font-bold text-[11px] font-mono flex items-center gap-1"
                      >
                        Click here to Sign Up first <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Success Message Alert */}
            {successMessage && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 text-xs font-sans flex items-start gap-2.5 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-[#26C98A] shrink-0 mt-0.5" />
                <div>{successMessage}</div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={mode === 'signin' ? handleSignIn : handleSignUp} className="space-y-4 font-mono text-xs">
              
              {/* Full Name (Sign Up only) */}
              {mode === 'signup' && (
                <div>
                  <label className="text-slate-600 dark:text-slate-400 block mb-1 uppercase tracking-wider text-[10px]">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-slate-900 dark:text-white focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none"
                      placeholder="e.g. Harsh Patel"
                    />
                  </div>
                </div>
              )}

              {/* Email Address */}
              <div>
                <label className="text-slate-600 dark:text-slate-400 block mb-1 uppercase tracking-wider text-[10px]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-slate-900 dark:text-white focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none"
                    placeholder="researcher@cognyx.ai"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-slate-600 dark:text-slate-400 uppercase tracking-wider text-[10px]">Password</label>
                  {mode === 'signup' && (
                    <span className="text-[10px] text-slate-500">
                      {password.length}/12 chars
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    maxLength={14}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-10 py-2 rounded-xl bg-white dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-slate-900 dark:text-white focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none"
                    placeholder={mode === 'signup' ? "8-12 characters with A-Z, 0-9, symbol" : "Enter your password"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Password Strength Meter & Live Checklist (Visible during Sign Up or typing password) */}
              {mode === 'signup' && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D131B] border border-slate-200 dark:border-[#253242] space-y-2.5 font-sans">
                  {/* Strength Bar */}
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-mono mb-1">
                      <span className="text-slate-500 dark:text-slate-400">Password Trust & Strength:</span>
                      <span className={`font-bold ${strengthTextColor}`}>{strengthLabel}</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-[#182331] h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${strengthColor}`} 
                        style={{ width: `${strengthPercent}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Requirements Checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] pt-1">
                    <div className={`flex items-center gap-1.5 ${criteria.length ? 'text-[#26C98A]' : 'text-slate-500'}`}>
                      {criteria.length ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-600 flex items-center justify-center shrink-0"></div>}
                      <span>8 to 12 characters</span>
                    </div>

                    <div className={`flex items-center gap-1.5 ${criteria.hasUpper ? 'text-[#26C98A]' : 'text-slate-500'}`}>
                      {criteria.hasUpper ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-600 flex items-center justify-center shrink-0"></div>}
                      <span>One uppercase (A-Z)</span>
                    </div>

                    <div className={`flex items-center gap-1.5 ${criteria.hasNumber ? 'text-[#26C98A]' : 'text-slate-500'}`}>
                      {criteria.hasNumber ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-600 flex items-center justify-center shrink-0"></div>}
                      <span>One number (0-9)</span>
                    </div>

                    <div className={`flex items-center gap-1.5 ${criteria.hasSpecial ? 'text-[#26C98A]' : 'text-slate-500'}`}>
                      {criteria.hasSpecial ? <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-slate-600 flex items-center justify-center shrink-0"></div>}
                      <span>One special (!@#$%^...)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Confirm Password (Sign Up only) */}
              {mode === 'signup' && (
                <div>
                  <label className="text-slate-600 dark:text-slate-400 block mb-1 uppercase tracking-wider text-[10px]">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2 rounded-xl bg-white dark:bg-[#0D131B] border border-slate-300 dark:border-[#253242] text-slate-900 dark:text-white focus:border-[#0284C7] dark:focus:border-[#00D5E8] focus:outline-none"
                      placeholder="Repeat your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {confirmPassword && password !== confirmPassword && (
                    <span className="text-[10px] text-red-600 dark:text-red-400 mt-1 block">Passwords do not match yet.</span>
                  )}
                  {confirmPassword && password === confirmPassword && (
                    <span className="text-[10px] text-[#15803D] dark:text-[#26C98A] mt-1 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Passwords match perfectly.
                    </span>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || (mode === 'signup' && (!isPasswordValid || password !== confirmPassword))}
                className={`w-full py-2.5 rounded-xl font-bold text-xs font-mono transition-all flex items-center justify-center gap-2 mt-2 ${
                  loading || (mode === 'signup' && (!isPasswordValid || password !== confirmPassword))
                    ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed shadow-none'
                    : 'bg-[#0284C7] hover:bg-[#0369A1] dark:bg-[#00D5E8] dark:hover:bg-[#19e0f2] text-white dark:text-[#090D12] shadow-sm dark:shadow-[0_0_20px_rgba(0,213,232,0.4)]'
                }`}
              >
                {loading ? (
                  <span>Processing...</span>
                ) : mode === 'signin' ? (
                  <>
                    <span>Sign In to Platform</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Create Account & Save to Database</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Bottom Mode Switcher link */}
              <div className="text-center pt-2">
                {mode === 'signin' ? (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">
                    Don't have an account yet?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="text-[#0284C7] dark:text-[#00D5E8] font-bold hover:underline"
                    >
                      Sign Up First
                    </button>
                  </p>
                ) : (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signin')}
                      className="text-[#0284C7] dark:text-[#00D5E8] font-bold hover:underline"
                    >
                      Sign In Here
                    </button>
                  </p>
                )}
              </div>
            </form>

            <div className="text-[10px] text-slate-500 text-center font-mono pt-2 border-t border-slate-200 dark:border-[#253242]/60">
              Cognyx Security · SQLite Encrypted Credentials · CLEF FinMMEval 2026
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
