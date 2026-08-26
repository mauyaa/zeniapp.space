import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ZeniMark } from '../../components/brand/ZeniMark';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Check, ArrowRight } from 'lucide-react';
import { useAuth, type AuthUser } from '../../context/AuthProvider';
import { GoogleSignInButton } from '../../components/auth/GoogleSignInButton';
import { validateEmailOrPhone, validatePassword, passwordScore } from '../../lib/validation';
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
    else if (registerForm.name.trim().length < 2) next.name = 'Name must be at least 2 characters';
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
        setRegisterError('An account with this email or phone already exists. Try logging in.');
      } else if (err instanceof ApiError && err.status === 408) {
        setRegisterError('Server is taking a moment to respond. Please try again.');
      } else {
        setRegisterError(
          err instanceof Error ? err.message : 'Registration failed. Please check your details.'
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
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-x-hidden p-4 sm:p-6 selection:bg-[var(--color-accent)]/20">
      
      {/* Fullscreen Crisp Property Background Image (Smooth, Not Overly Blurred) */}
      <div className="fixed inset-0 z-0">
        <img
          src="/assets/auth_bg.jpg"
          alt="Modern Property"
          className="h-full w-full object-cover object-center"
        />
        {/* Smooth, subtle dark gradient overlay for optimal card focus and architecture clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/55" />
      </div>

      {/* Top Left Brand Header */}
      <Link
        to="/"
        className="fixed top-6 left-6 z-20 inline-flex items-center gap-3 text-white/95 hover:text-white transition-opacity"
        aria-label="Back to home"
      >
        <ZeniMark size={36} className="text-white drop-shadow-sm" />
        <span className="text-base font-bold tracking-widest text-white uppercase drop-shadow-sm">
          ZENI
        </span>
      </Link>

      {/* Top Right Close / Return Button */}
      <Link
        to="/"
        className="fixed top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white/90 hover:bg-black/60 hover:text-white backdrop-blur-sm border border-white/10 transition-all shadow-lg"
        aria-label="Close"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25">
          <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>

      {/* Centered Floating Auth Card */}
      <div className="relative z-10 w-full max-w-[400px] rounded-3xl bg-white p-7 sm:p-9 shadow-2xl shadow-black/70 my-10 border border-black/5">
        
        {/* Card Logo & Header */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex justify-center">
            <ZeniMark size={48} className="text-ink" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            {isLogin ? 'Welcome back' : 'Create an account'}
          </h1>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            {isLogin ? 'Sign in to access saved homes & viewings' : 'Free for buyers and renters in Kenya'}
          </p>
        </div>

        {/* Smooth Tab Switcher */}
        <div className="mb-5 flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => handleModeChange('register')}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all duration-200 ${
              !isLogin
                ? 'bg-white text-ink shadow-sm'
                : 'text-[var(--color-text-secondary)] hover:text-ink'
            }`}
          >
            Sign up
          </button>
          <button
            type="button"
            onClick={() => handleModeChange('login')}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all duration-200 ${
              isLogin
                ? 'bg-white text-ink shadow-sm'
                : 'text-[var(--color-text-secondary)] hover:text-ink'
            }`}
          >
            Log in
          </button>
        </div>

        {/* Google SSO */}
        <div className="mb-4">
          <GoogleSignInButton
            clientId={GOOGLE_CLIENT_ID}
            onSuccess={handleGoogleSuccess}
            onError={setGoogleError}
            disabled={loginLoading || registerLoading || loginCooldownSec !== null}
          />
          {googleError && (
            <p className="mt-2 text-center text-xs font-medium text-[var(--color-destructive)]">
              {googleError}
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-line" />
          </div>
          <div className="relative flex justify-center text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] bg-white px-2 font-medium">
            Or with email
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SIGN UP FORM                                                             */}
        {/* ========================================================================= */}
        {!isLogin && (
          <form onSubmit={onRegisterSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Legal full name
              </label>
              <input
                type="text"
                value={registerForm.name}
                onChange={(e) => updateRegisterField('name', e.target.value)}
                onBlur={() => setRegisterTouched((p) => ({ ...p, name: true }))}
                placeholder="e.g. Felix Mauya"
                autoComplete="name"
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              />
              {registerTouched.name && registerErrors.name && (
                <p className="mt-1 text-xs font-medium text-[var(--color-destructive)]">{registerErrors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Email or phone number
              </label>
              <input
                type="text"
                value={registerForm.emailOrPhone}
                onChange={(e) => updateRegisterField('emailOrPhone', e.target.value)}
                onBlur={() => setRegisterTouched((p) => ({ ...p, emailOrPhone: true }))}
                placeholder="name@email.com or 07xx / 01xx"
                autoComplete="username"
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              />
              {registerTouched.emailOrPhone && registerErrors.emailOrPhone && (
                <p className="mt-1 text-xs font-medium text-[var(--color-destructive)]">{registerErrors.emailOrPhone}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-[var(--color-text-secondary)]">
                  Create password
                </label>
                {registerForm.password && (
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-[var(--color-text-muted)]">Strength</span>
                    <div className="flex gap-0.5">
                      <div className={`h-1 w-2.5 rounded-full ${strength >= 2 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                      <div className={`h-1 w-2.5 rounded-full ${strength >= 4 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                      <div className={`h-1 w-2.5 rounded-full ${strength >= 5 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                    </div>
                  </div>
                )}
              </div>
              <div className="relative">
                <input
                  type={showRegisterPassword ? 'text' : 'password'}
                  value={registerForm.password}
                  onChange={(e) => updateRegisterField('password', e.target.value)}
                  onBlur={() => setRegisterTouched((p) => ({ ...p, password: true }))}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 pr-10 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-ink transition-colors"
                  aria-label={showRegisterPassword ? 'Hide password' : 'Show password'}
                >
                  {showRegisterPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {registerTouched.password && registerErrors.password && (
                <p className="mt-1 text-xs font-medium text-[var(--color-destructive)]">{registerErrors.password}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Confirm password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={registerForm.confirm}
                  onChange={(e) => updateRegisterField('confirm', e.target.value)}
                  onBlur={() => setRegisterTouched((p) => ({ ...p, confirm: true }))}
                  placeholder="Repeat password"
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 pr-10 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-ink transition-colors"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {registerTouched.confirm && registerErrors.confirm && (
                <p className="mt-1 text-xs font-medium text-[var(--color-destructive)]">{registerErrors.confirm}</p>
              )}
            </div>

            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[var(--color-text-secondary)]">
                <input
                  type="checkbox"
                  checked={registerForm.agree}
                  onChange={(e) => updateRegisterField('agree', e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded border-line accent-ink"
                />
                <span>I agree to Zeni terms of service and privacy protection.</span>
              </label>
            </div>

            {registerError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs text-rose-700 font-medium">
                {registerError}
              </div>
            )}

            <button
              type="submit"
              disabled={registerLoading}
              className="w-full rounded-xl bg-ink py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-ink-hover active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {registerLoading ? 'Creating account...' : 'Create Free Account'}
              {!registerLoading && <ArrowRight size={15} />}
            </button>
          </form>
        )}

        {/* ========================================================================= */}
        {/* LOG IN FORM                                                               */}
        {/* ========================================================================= */}
        {isLogin && (
          <form onSubmit={onLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Email or phone number
              </label>
              <input
                type="text"
                value={loginEmailOrPhone}
                onChange={(e) => setLoginEmailOrPhone(e.target.value)}
                onBlur={() => setLoginTouched((p) => ({ ...p, emailOrPhone: true }))}
                placeholder="name@email.com or 07xx"
                autoComplete="username"
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              />
              {loginTouched.emailOrPhone && loginErrors.emailOrPhone && (
                <p className="mt-1 text-xs font-medium text-[var(--color-destructive)]">{loginErrors.emailOrPhone}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-[var(--color-text-secondary)]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => navigate('/forgot')}
                  className="text-xs font-medium text-[var(--color-accent)] hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  onBlur={() => setLoginTouched((p) => ({ ...p, password: true }))}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 pr-10 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-ink transition-colors"
                  aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                >
                  {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {loginTouched.password && loginErrors.password && (
                <p className="mt-1 text-xs font-medium text-[var(--color-destructive)]">{loginErrors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)] pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-line accent-ink"
                />
                <span>Remember me</span>
              </label>
            </div>

            {loginError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs text-rose-700 font-medium">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading || loginCooldownSec !== null}
              className="w-full rounded-xl bg-ink py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-ink-hover active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loginLoading
                ? 'Signing in...'
                : loginCooldownSec
                  ? `Retry in ${loginCooldownSec}s`
                  : 'Sign In'}
              {!loginLoading && <ArrowRight size={15} />}
            </button>
          </form>
        )}

        {/* Footer Link */}
        <div className="mt-6 border-t border-line pt-3.5 text-center text-xs text-[var(--color-text-muted)]">
          Are you an agent or landlord?{' '}
          <Link to="/agentlogin" className="font-semibold text-ink hover:underline">
            Agent Portal →
          </Link>
        </div>
      </div>

    </div>
  );
}

export default AuthPage;
