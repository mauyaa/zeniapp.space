import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ZeniMark } from '../../components/brand/ZeniMark';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye } from 'lucide-react';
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
/** What an account actually gets you — the reason to finish this form. */
const ACCOUNT_BENEFITS = [
  'Save listings and get alerts when prices change',
  'Message agents without sharing your phone number',
  'Book viewings and keep a record of every visit',
];
type RedirectState = {
  from?: {
    pathname?: string;
    search?: string;
    hash?: string;
  };
};

type FloatingInputProps = {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
};

export function AuthPage({ initialMode = 'login', onModeChange }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [loginEmailOrPhone, setLoginEmailOrPhone] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginCooldownSec, setLoginCooldownSec] = useState<number | null>(null);
  const [loginTouched, setLoginTouched] = useState<LoginTouched>({});

  const [registerForm, setRegisterForm] = useState<RegisterFormState>({
    name: '',
    emailOrPhone: '',
    password: '',
    confirm: '',
    agree: true,
  });
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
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
    if (!registerForm.name.trim()) next.name = 'Name is required';
    else if (registerForm.name.trim().length < 2) next.name = 'Name is too short';
    next.emailOrPhone = validateEmailOrPhone(registerForm.emailOrPhone);
    next.password = validatePassword(registerForm.password);
    if (!registerForm.confirm) next.confirm = 'Please confirm your password';
    else if (registerForm.confirm !== registerForm.password)
      next.confirm = 'Passwords do not match';
    if (!registerForm.agree) next.agree = 'Please accept the terms';
    return next;
  }, [registerForm]);

  const strength = passwordScore(registerForm.password);
  const strengthBars = [
    strength >= 2 ? 'bg-[var(--color-accent)]' : 'bg-line',
    strength >= 4 ? 'bg-[var(--color-accent)]' : 'bg-line',
    strength >= 5 ? 'bg-[var(--color-accent)]' : 'bg-line',
  ];

  const markLoginTouched = useCallback((field: keyof LoginTouched) => {
    setLoginTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const updateRegisterField = useCallback(
    <K extends keyof RegisterFormState>(field: K, value: RegisterFormState[K]) => {
      setRegisterForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const markRegisterTouched = useCallback((field: keyof RegisterTouchedState) => {
    setRegisterTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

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
    <div className="flex min-h-svh bg-white text-ink selection:bg-accent-wash">
      {/* LEFT PANEL: Branding & Visuals */}
      {/* Brand panel: the animated mark rather than a stock interior — the same
          artwork the home page uses, so signing up looks like the same product. */}
      <div className="hidden md:flex md:w-[45%] bg-ink relative flex-col justify-between p-16 text-white overflow-hidden">
        <div aria-hidden="true" className="zeni-diagonals-on-dark absolute inset-0 z-0" />

        <div className="relative z-10">
          <Link
            to="/"
            aria-label="Zeni home"
            className="inline-flex hover:opacity-80 transition-opacity"
          >
            <ZeniMark size={44} title="Zeni" className="text-white" />
          </Link>
        </div>

        <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
          <ZeniMark size={280} className="zeni-float text-white/[0.10]" />
        </div>

        <div className="relative z-10">
          <h2 className="text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-white">
            Search verified homes in Nairobi
          </h2>
          <ul className="mt-8 space-y-4">
            {ACCOUNT_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-white/75">
                <svg
                  viewBox="0 0 24 24"
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {benefit}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-white/50">Free — no card required.</p>
        </div>
      </div>

      {/* RIGHT PANEL: Auth Forms */}
      <div className="w-full md:w-[55%] flex flex-col justify-center items-center relative bg-white border-l border-zinc-100 overflow-y-auto min-h-svh">
        <div className="w-full max-w-md px-10 py-12">
          <div className="mb-10 flex justify-center md:hidden">
            <Link
              to="/"
              aria-label="Zeni home"
              className="inline-flex text-ink transition-opacity hover:opacity-80"
            >
              <ZeniMark size={48} title="Zeni" className="text-ink" />
            </Link>
          </div>

          <div className="mb-12 text-center md:text-left">
            <span className="eyebrow mb-3 block">{isLogin ? 'Log in' : 'Sign up'}</span>
            <h1 className="text-[2rem] font-semibold tracking-[-0.02em] text-ink">
              {isLogin ? 'Welcome back' : 'Create a free account'}
            </h1>
            <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
              {isLogin
                ? 'Pick up where you left off.'
                : 'Takes a minute. Free for buyers and renters.'}
            </p>
          </div>

          <div className="relative">
            {/* LOGIN FORM */}
            <div
              className={`transition-all duration-500 ${isLogin ? 'opacity-100 translate-y-0 relative z-10' : 'opacity-0 translate-y-4 pointer-events-none absolute inset-0'}`}
            >
              <form className="space-y-10" onSubmit={onLoginSubmit}>
                <FloatingInput
                  id="login-email"
                  label="Email or Phone"
                  type="text"
                  value={loginEmailOrPhone}
                  onChange={setLoginEmailOrPhone}
                  onBlur={() => markLoginTouched('emailOrPhone')}
                  error={loginTouched.emailOrPhone ? loginErrors.emailOrPhone : undefined}
                />

                <div className="relative">
                  <FloatingInput
                    id="login-pass"
                    label="Password"
                    type={showLoginPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={setLoginPassword}
                    onBlur={() => markLoginTouched('password')}
                    error={loginTouched.password ? loginErrors.password : undefined}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-0 bottom-3 text-[var(--color-text-muted)] hover:text-ink transition-colors"
                    aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                  >
                    <Eye size={16} strokeWidth={1.5} />
                  </button>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <label className="flex items-center gap-2.5 cursor-pointer text-[var(--color-text-secondary)] hover:text-ink transition-colors">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 border-zinc-300 accent-[var(--color-accent)] rounded-sm"
                    />
                    Keep me logged in
                  </label>
                  <button
                    type="button"
                    onClick={() => navigate('/forgot')}
                    className="text-[var(--color-text-secondary)] hover:text-ink transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>

                {loginError && (
                  <div className="text-sm text-[var(--color-destructive)] text-center">
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loginLoading || loginCooldownSec !== null}
                  className="w-full rounded-md bg-ink text-white py-4 text-sm font-medium hover:bg-ink-hover transition-all flex justify-center items-center group active:scale-[0.99] disabled:opacity-50"
                >
                  {loginLoading
                    ? 'Processing...'
                    : loginCooldownSec
                      ? `Retry in ${loginCooldownSec}s`
                      : 'Log in'}
                  <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              <div className="text-center mt-12">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  New to Zeni?
                  <button
                    onClick={() => handleModeChange('register')}
                    className="ml-2 font-medium text-[var(--color-accent)] hover:underline underline-offset-4"
                  >
                    Create one
                  </button>
                </p>
              </div>
            </div>

            {/* REGISTER FORM */}
            <div
              className={`transition-all duration-500 ${!isLogin ? 'opacity-100 translate-y-0 relative z-10' : 'opacity-0 translate-y-4 pointer-events-none absolute inset-0'}`}
            >
              <form className="space-y-8" onSubmit={onRegisterSubmit}>
                <FloatingInput
                  id="reg-name"
                  label="Legal Name"
                  type="text"
                  value={registerForm.name}
                  onChange={(v: string) => updateRegisterField('name', v)}
                  onBlur={() => markRegisterTouched('name')}
                  error={registerTouched.name ? registerErrors.name : undefined}
                />
                <FloatingInput
                  id="reg-email"
                  label="Email / Phone"
                  type="text"
                  value={registerForm.emailOrPhone}
                  onChange={(v: string) => updateRegisterField('emailOrPhone', v)}
                  onBlur={() => markRegisterTouched('emailOrPhone')}
                  error={registerTouched.emailOrPhone ? registerErrors.emailOrPhone : undefined}
                />

                <div className="relative">
                  <FloatingInput
                    id="reg-pass"
                    label="Create Password"
                    type={showRegisterPassword ? 'text' : 'password'}
                    value={registerForm.password}
                    onChange={(v: string) => updateRegisterField('password', v)}
                    onBlur={() => markRegisterTouched('password')}
                    error={registerTouched.password ? registerErrors.password : undefined}
                  />
                  <div className="flex space-x-1 absolute right-0 -top-4">
                    {strengthBars.map((bar, i) => (
                      <div key={i} className={`w-4 h-0.5 ${bar} transition-colors duration-500`} />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                    className="absolute right-0 bottom-3 text-[var(--color-text-muted)] hover:text-ink transition-colors"
                    aria-label={showRegisterPassword ? 'Hide password' : 'Show password'}
                  >
                    <Eye size={16} strokeWidth={1.5} />
                  </button>
                </div>

                <FloatingInput
                  id="reg-confirm"
                  label="Confirm Password"
                  type="password"
                  value={registerForm.confirm}
                  onChange={(v: string) => updateRegisterField('confirm', v)}
                  onBlur={() => markRegisterTouched('confirm')}
                  error={registerTouched.confirm ? registerErrors.confirm : undefined}
                />

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    checked={registerForm.agree}
                    onChange={(e) => updateRegisterField('agree', e.target.checked)}
                    onBlur={() => markRegisterTouched('agree')}
                    className="mt-0.5 mr-3 accent-[var(--color-accent)] w-4 h-4 rounded-sm"
                  />
                  <span className="text-sm text-[var(--color-text-secondary)] leading-normal">
                    Accept{' '}
                    <span className="text-[var(--color-accent)] underline cursor-pointer">
                      Terms & Privacy
                    </span>
                  </span>
                </div>
                {registerTouched.agree && registerErrors.agree && (
                  <p className="text-xs text-[var(--color-destructive)]">{registerErrors.agree}</p>
                )}

                {registerError && (
                  <div className="text-sm text-[var(--color-destructive)] text-center">
                    {registerError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={registerLoading}
                  className="w-full rounded-md bg-ink text-white py-4 text-sm font-medium hover:bg-ink-hover transition-all disabled:opacity-50"
                >
                  {registerLoading ? 'Processing...' : 'Create account'}
                </button>
              </form>

              <div className="text-center mt-12">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Already have an account?
                  <button
                    onClick={() => handleModeChange('login')}
                    className="ml-2 font-medium text-[var(--color-accent)] hover:underline underline-offset-4"
                  >
                    Log in
                  </button>
                </p>
              </div>
            </div>
          </div>

          {/* Social Sign In */}
          <div className="relative my-12">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-100" />
            </div>
            <div className="relative flex justify-center text-xs bg-white px-4 text-[var(--color-text-muted)]">
              Or continue with
            </div>
          </div>

          <div className="flex justify-center mb-10">
            <GoogleSignInButton
              clientId={GOOGLE_CLIENT_ID}
              onSuccess={handleGoogleSuccess}
              onError={setGoogleError}
              disabled={loginLoading || registerLoading || loginCooldownSec !== null}
            />
          </div>
          {googleError && (
            <p className="text-sm text-[var(--color-destructive)] text-center mb-4">
              {googleError}
            </p>
          )}

          <div className="text-center text-sm text-[var(--color-text-muted)]">
            Need help? <span className="ml-1 text-[var(--color-accent)]">zeniapp.ke@gmail.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const FloatingInput = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
}: FloatingInputProps) => (
  <div className="relative border-b border-line transition-colors duration-200 focus-within:border-[var(--color-accent)]">
    <input
      type={type}
      id={id}
      /* 16px prevents iOS from zooming the viewport on focus. */
      className="peer w-full bg-transparent py-3 text-base text-ink outline-none placeholder-transparent"
      placeholder={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
    />
    <label
      htmlFor={id}
      className="absolute left-0 -top-2.5 text-xs font-medium text-[var(--color-accent)] transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-[var(--color-text-muted)] peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[var(--color-accent)]"
    >
      {label}
    </label>
    {error && (
      <p
        id={`${id}-error`}
        className="absolute left-0 -bottom-6 text-xs text-[var(--color-destructive)]"
      >
        {error}
      </p>
    )}
  </div>
);

export default AuthPage;
