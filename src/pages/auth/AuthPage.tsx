import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ZeniMark } from '../../components/brand/ZeniMark';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, EyeOff, User, Mail, Lock, ShieldCheck, Check } from 'lucide-react';
import { useAuth, type AuthUser } from '../../context/AuthProvider';
import { GoogleSignInButton } from '../../components/auth/GoogleSignInButton';
import { validateEmailOrPhone, passwordScore, validatePassword } from '../../lib/validation';
import { ApiError } from '../../types/api';

const loginEmailError = (v: string) => validateEmailOrPhone(v);
const loginPasswordError = (v: string) => (v ? undefined : 'Password is required');
const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID as string) || '';

type AuthMode = 'login' | 'register';

type AuthPageProps = {
  initialMode?: AuthMode;
  onModeChange?: (mode: AuthMode) => void;
};

type RegisterErrors = {
  name?: string;
  emailOrPhone?: string;
  password?: string;
  confirm?: string;
  agree?: string;
};

type LoginTouched = { emailOrPhone?: boolean; password?: boolean };
type RegisterFormState = {
  name: string;
  emailOrPhone: string;
  password: string;
  confirm: string;
  agree: boolean;
};
type RegisterTouchedState = Partial<Record<keyof RegisterFormState, boolean>>;

type RedirectState = {
  from?: {
    pathname?: string;
    search?: string;
    hash?: string;
  };
};

export function AuthPage({ initialMode = 'register', onModeChange }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  
  // Login state
  const [loginEmailOrPhone, setLoginEmailOrPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginCooldownSec, setLoginCooldownSec] = useState<number | null>(null);
  const [loginTouched, setLoginTouched] = useState<LoginTouched>({});

  // Register state
  const [registerForm, setRegisterForm] = useState<RegisterFormState>({
    name: '',
    emailOrPhone: '',
    password: '',
    confirm: '',
    agree: true,
  });
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerError, setRegisterError] = useState<string | null>(null);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerTouched, setRegisterTouched] = useState<RegisterTouchedState>({});

  const { login, loginWithGoogle, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [googleError, setGoogleError] = useState<string | null>(null);

  useEffect(() => {
    setIsLogin(initialMode === 'login');
  }, [initialMode]);

  const loginErrors = useMemo(
    () => ({
      emailOrPhone: loginEmailError(loginEmailOrPhone),
      password: loginPasswordError(loginPassword),
    }),
    [loginEmailOrPhone, loginPassword]
  );

  const registerErrors: RegisterErrors = useMemo(() => {
    const next: RegisterErrors = {};
    if (!registerForm.name.trim()) next.name = 'Full name is required';
    else if (registerForm.name.trim().length < 2) next.name = 'Name is too short';
    next.emailOrPhone = validateEmailOrPhone(registerForm.emailOrPhone);
    next.password = validatePassword(registerForm.password);
    if (!registerForm.confirm) next.confirm = 'Please confirm password';
    else if (registerForm.confirm !== registerForm.password)
      next.confirm = 'Passwords do not match';
    if (!registerForm.agree) next.agree = 'Please accept the terms';
    return next;
  }, [registerForm]);

  const strength = passwordScore(registerForm.password);

  const updateRegisterField = useCallback(
    <K extends keyof RegisterFormState>(field: K, value: RegisterFormState[K]) => {
      setRegisterForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleModeChange = useCallback(
    (mode: AuthMode) => {
      setIsLogin(mode === 'login');
      setLoginError(null);
      setRegisterError(null);
      setGoogleError(null);
      setLoginTouched({});
      setRegisterTouched({});
      onModeChange?.(mode);
    },
    [onModeChange]
  );

  const handleAuthSuccess = (user: AuthUser) => {
    const fromState = (location.state as RedirectState | null)?.from;
    let from = fromState
      ? `${fromState.pathname ?? ''}${fromState.search ?? ''}${fromState.hash ?? ''}`
      : undefined;
    if (from?.startsWith('/agent') && user.role !== 'agent') from = undefined;
    if (from?.startsWith('/admin') && user.role !== 'admin') from = undefined;
    const home =
      user.role === 'admin'
        ? '/admin/verification'
        : user.role === 'agent'
          ? '/agent/dashboard'
          : '/app/home';
    const target = from || home;
    setTimeout(() => navigate(target, { replace: true }), 0);
  };

  const onLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginTouched({ emailOrPhone: true, password: true });

    if (Object.values(loginErrors).some(Boolean)) return;

    setLoginLoading(true);
    try {
      const user = await login(loginEmailOrPhone, loginPassword, { rememberMe });
      handleAuthSuccess(user);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      setLoginError(msg);
      if (err instanceof ApiError && err.status === 429) setLoginCooldownSec(60);
    } finally {
      setLoginLoading(false);
    }
  };

  const onRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterLoading(true);
    setRegisterError(null);
    if (Object.values(registerErrors).some(Boolean)) {
      setRegisterTouched({
        name: true,
        emailOrPhone: true,
        password: true,
        confirm: true,
        agree: true,
      });
      setRegisterLoading(false);
      return;
    }
    try {
      const user = await register({
        name: registerForm.name,
        emailOrPhone: registerForm.emailOrPhone,
        password: registerForm.password,
      });
      handleAuthSuccess(user);
    } catch (err) {
      if (err instanceof ApiError && (err.code === 'USER_EXISTS' || err.status === 409)) {
        setRegisterError('Account already exists. Try logging in.');
      } else if (err instanceof ApiError && err.status === 408) {
        setRegisterError('Server is waking up. Please wait a moment and try again.');
      } else {
        setRegisterError(
          err instanceof Error ? err.message : 'Registration failed. Please try again.'
        );
      }
    } finally {
      setRegisterLoading(false);
    }
  };

  const handleGoogleSuccess = async (credential: string) => {
    setGoogleError(null);
    try {
      const user = await loginWithGoogle(credential, { rememberMe });
      handleAuthSuccess(user);
    } catch (err) {
      setGoogleError(err instanceof Error ? err.message : 'Google sign-in failed');
    }
  };

  useEffect(() => {
    if (loginCooldownSec === null || loginCooldownSec <= 0) return;
    const t = setInterval(
      () => setLoginCooldownSec((s) => (s === null || s <= 1 ? null : s - 1)),
      1000
    );
    return () => clearInterval(t);
  }, [loginCooldownSec]);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#09090b] px-4 py-10 selection:bg-emerald-500/20 text-slate-100 font-sans overflow-x-hidden">
      
      {/* Aesthetic ambient lighting on the dark backdrop */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[350px] w-[600px] rounded-full bg-amber-500/5 blur-[100px]" />
      
      {/* Top Bar with Logo & Return Link */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20 max-w-5xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-white/90 hover:text-white transition-opacity"
          aria-label="Back to home"
        >
          <ZeniMark size={32} className="text-white" />
          <span className="text-sm font-bold tracking-widest uppercase">Zeni</span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md border border-white/10 transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to site</span>
        </Link>
      </div>

      {/* ========================================================================= */}
      {/* COMPACT, CALM, CLEAN FLOATING AUTH CARD                                    */}
      {/* ========================================================================= */}
      <div className="relative z-10 w-full max-w-[420px] rounded-3xl bg-white p-7 sm:p-9 text-slate-900 shadow-2xl shadow-black/80 ring-1 ring-slate-200/50 mt-12 mb-6 transition-all duration-300">
        
        {/* Header inside Card */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-md">
            <ZeniMark size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            {isLogin
              ? 'Access saved listings, inquiries and tours'
              : 'Free for buyers and renters in Kenya'}
          </p>
        </div>

        {/* Mode Switcher Pill */}
        <div className="flex rounded-xl bg-slate-100 p-1 mb-6">
          <button
            type="button"
            onClick={() => handleModeChange('register')}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all duration-200 ${
              !isLogin
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('login')}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all duration-200 ${
              isLogin
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Log In
          </button>
        </div>

        {/* One-Tap Google SSO */}
        <div className="mb-5">
          <GoogleSignInButton
            clientId={GOOGLE_CLIENT_ID}
            onSuccess={handleGoogleSuccess}
            onError={setGoogleError}
            disabled={loginLoading || registerLoading || loginCooldownSec !== null}
          />
          {googleError && (
            <p className="mt-2 text-center text-xs font-medium text-rose-600">
              {googleError}
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-[11px] uppercase tracking-wider text-slate-400 bg-white px-3 font-semibold">
            Or with email
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SIGN UP FORM                                                             */}
        {/* ========================================================================= */}
        {!isLogin && (
          <form onSubmit={onRegisterSubmit} className="space-y-3.5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={registerForm.name}
                  onChange={(e) => updateRegisterField('name', e.target.value)}
                  onBlur={() => setRegisterTouched((p) => ({ ...p, name: true }))}
                  placeholder="e.g. Felix Mauya"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2.5 pl-10 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                />
              </div>
              {registerTouched.name && registerErrors.name && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{registerErrors.name}</p>
              )}
            </div>

            {/* Email / Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email or Phone
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={registerForm.emailOrPhone}
                  onChange={(e) => updateRegisterField('emailOrPhone', e.target.value)}
                  onBlur={() => setRegisterTouched((p) => ({ ...p, emailOrPhone: true }))}
                  placeholder="name@email.com or 07xx"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2.5 pl-10 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                />
              </div>
              {registerTouched.emailOrPhone && registerErrors.emailOrPhone && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{registerErrors.emailOrPhone}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                {/* Mini strength bar */}
                {registerForm.password && (
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-slate-400">Strength</span>
                    <div className="flex gap-0.5">
                      <div className={`h-1 w-3 rounded-full ${strength >= 2 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                      <div className={`h-1 w-3 rounded-full ${strength >= 4 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                      <div className={`h-1 w-3 rounded-full ${strength >= 5 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                    </div>
                  </div>
                )}
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={showRegisterPassword ? 'text' : 'password'}
                  value={registerForm.password}
                  onChange={(e) => updateRegisterField('password', e.target.value)}
                  onBlur={() => setRegisterTouched((p) => ({ ...p, password: true }))}
                  placeholder="Minimum 8 characters"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showRegisterPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {registerTouched.password && registerErrors.password && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{registerErrors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={registerForm.confirm}
                  onChange={(e) => updateRegisterField('confirm', e.target.value)}
                  onBlur={() => setRegisterTouched((p) => ({ ...p, confirm: true }))}
                  placeholder="Re-enter password"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {registerTouched.confirm && registerErrors.confirm && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{registerErrors.confirm}</p>
              )}
            </div>

            {/* Agree Terms */}
            <div className="pt-1">
              <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={registerForm.agree}
                  onChange={(e) => updateRegisterField('agree', e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 accent-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  I agree to Zeni's terms of service and privacy protection.
                </span>
              </label>
            </div>

            {registerError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs font-semibold text-rose-700">
                {registerError}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={registerLoading}
              className="w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white shadow-md shadow-slate-900/20 transition-all duration-200 hover:bg-emerald-700 active:scale-[0.99] disabled:opacity-50"
            >
              {registerLoading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        )}

        {/* ========================================================================= */}
        {/* LOGIN FORM                                                               */}
        {/* ========================================================================= */}
        {isLogin && (
          <form onSubmit={onLoginSubmit} className="space-y-4">
            {/* Email / Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email or Phone
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={loginEmailOrPhone}
                  onChange={(e) => setLoginEmailOrPhone(e.target.value)}
                  onBlur={() => setLoginTouched((p) => ({ ...p, emailOrPhone: true }))}
                  placeholder="name@email.com or 07xx"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2.5 pl-10 pr-3 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                />
              </div>
              {loginTouched.emailOrPhone && loginErrors.emailOrPhone && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{loginErrors.emailOrPhone}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => navigate('/forgot')}
                  className="text-xs font-semibold text-emerald-700 hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  onBlur={() => setLoginTouched((p) => ({ ...p, password: true }))}
                  placeholder="Enter password"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {loginTouched.password && loginErrors.password && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{loginErrors.password}</p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 accent-emerald-600 focus:ring-emerald-500"
                />
                <span>Remember me</span>
              </label>
            </div>

            {loginError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs font-semibold text-rose-700">
                {loginError}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loginLoading || loginCooldownSec !== null}
              className="w-full rounded-xl bg-slate-900 py-3 text-sm font-bold text-white shadow-md shadow-slate-900/20 transition-all duration-200 hover:bg-emerald-700 active:scale-[0.99] disabled:opacity-50"
            >
              {loginLoading
                ? 'Signing in...'
                : loginCooldownSec
                  ? `Retry in ${loginCooldownSec}s`
                  : 'Sign In'}
            </button>
          </form>
        )}

        {/* Footer info */}
        <div className="mt-6 border-t border-slate-100 pt-4 text-center">
          <p className="text-xs text-slate-500">
            Are you an agent or landlord?{' '}
            <Link to="/agentlogin" className="font-bold text-emerald-700 hover:underline">
              Agent Portal →
            </Link>
          </p>
        </div>
      </div>

      {/* Trust caption at very bottom */}
      <div className="relative z-10 text-center text-xs text-slate-400 mt-2">
        <span>100% verified Kenyan real estate platform</span>
      </div>

    </div>
  );
}

export default AuthPage;
