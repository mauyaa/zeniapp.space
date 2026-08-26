import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthProvider';
import { AuthPage } from './AuthPage';

const CONTACT_OPS_URL = 'mailto:zeniapp.ke@gmail.com?subject=Operations%20Support';
import { Eye, EyeOff } from 'lucide-react';
import { prefetchRoute } from '../../lib/prefetch';
import { ApiError } from '../../types/api';

import { GoogleSignInButton } from '../../components/auth/GoogleSignInButton';
import { ZeniMark } from '../../components/brand/ZeniMark';

type RoleTab = 'user' | 'agent' | 'admin';

function roleHome(role: RoleTab) {
  if (role === 'admin') return '/admin/verification';
  if (role === 'agent') return '/agent/dashboard';
  return '/app/home';
}

export function LoginPage({
  forcedRole,
  locked: lockedProp,
}: { forcedRole?: RoleTab; locked?: boolean } = {}) {
  const params = useParams<{ role?: string }>();
  const paramRole: RoleTab | undefined =
    params.role === 'agent' || params.role === 'admin' ? (params.role as RoleTab) : undefined;

  const effectiveForcedRole = forcedRole ?? paramRole;
  const locked =
    lockedProp ??
    Boolean(
      paramRole === 'agent' ||
      paramRole === 'admin' ||
      forcedRole === 'agent' ||
      forcedRole === 'admin'
    );

  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');
  const [requireOtp, setRequireOtp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [cooldownSec, setCooldownSec] = useState<number | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginWithGoogle, clearLocalSession } = useAuth();
  const didClearForFreshLogin = useRef(false);
  const [googleError, setGoogleError] = useState<string | null>(null);

  const GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID as string) || '';

  // When sent from landing page with requireFreshLogin, clear any existing session so we never log in as another user
  useEffect(() => {
    const state = location.state as {
      from?: { pathname?: string; search?: string };
      requireFreshLogin?: boolean;
    } | null;
    if (!state?.requireFreshLogin || didClearForFreshLogin.current) return;
    didClearForFreshLogin.current = true;
    clearLocalSession();
    navigate('/login', { replace: true, state: { from: state.from } });
    // Intentionally run only on mount; we read location.state once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGoogleSuccess = async (credential: string) => {
    setGoogleError(null);
    setLoading(true);
    try {
      const user = await loginWithGoogle(credential);

      // Agent/Admin portals: only allow access if the logged-in user has the correct role
      if (effectiveForcedRole === 'agent' && user.role !== 'agent') {
        setGoogleError('You do not have access to the Agent portal. Use the main login at /login.');
        setLoading(false);
        return;
      }
      if (effectiveForcedRole === 'admin' && user.role !== 'admin') {
        setGoogleError('You do not have access to the Admin portal. Use the main login at /login.');
        setLoading(false);
        return;
      }

      const fromState = (
        location.state as { from?: { pathname?: string; search?: string; hash?: string } }
      )?.from;
      const from = fromState
        ? `${fromState.pathname ?? ''}${fromState.search ?? ''}${fromState.hash ?? ''}`
        : undefined;
      const target = from || roleHome(user.role as RoleTab);
      setTimeout(() => navigate(target, { replace: true }), 0);
    } catch (err) {
      setGoogleError(err instanceof Error ? err.message : 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setGoogleError(null);
    setError(null);
    try {
      const user = await login(emailOrPhone, password, { otp });

      // Prefetch secondary routes for the user's portal so they're instant after login
      const portalRoutes: Record<RoleTab, string[]> = {
        user: ['/app/explore', '/app/messages', '/app/saved', '/app/viewings'],
        agent: ['/agent/listings', '/agent/leads', '/agent/analytics', '/agent/messages'],
        admin: ['/admin/overview', '/admin/reports', '/admin/users', '/admin/listings'],
      };
      (portalRoutes[user.role as RoleTab] ?? []).forEach(prefetchRoute);

      // Agent/Admin portals: only allow access if the logged-in user has the correct role
      if (effectiveForcedRole === 'agent' && user.role !== 'agent') {
        setError(
          'You do not have access to the Agent portal. Use the main login at /login for buyer or tenant access.'
        );
        setLoading(false);
        return;
      }
      if (effectiveForcedRole === 'admin' && user.role !== 'admin') {
        setError(
          'You do not have access to the Admin portal. Use the main login at /login for buyer or tenant access.'
        );
        setLoading(false);
        return;
      }

      const fromState = (
        location.state as { from?: { pathname?: string; search?: string; hash?: string } }
      )?.from;
      const from = fromState
        ? `${fromState.pathname ?? ''}${fromState.search ?? ''}${fromState.hash ?? ''}`
        : undefined;
      const target = from || roleHome(user.role as RoleTab);
      // Defer so AuthProvider state is committed before protected route renders (avoids redirect back to login)
      setTimeout(() => navigate(target, { replace: true }), 0);
    } catch (err) {
      if (err instanceof ApiError && err.code === 'OTP_REQUIRED') {
        setRequireOtp(true);
        setError(err.message || 'Please enter your Security Token (OTP)');
      } else {
        setError(err instanceof Error ? err.message : 'Login failed');
      }
      if (err instanceof ApiError && err.status === 429) {
        setCooldownSec(60);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (cooldownSec === null || cooldownSec <= 0) return;
    const t = setInterval(() => setCooldownSec((s) => (s === null || s <= 1 ? null : s - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldownSec]);

  const adminLoginLayout = (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-x-hidden p-4 sm:p-6 font-sans">
      {/* Fullscreen Background */}
      <div className="fixed inset-0 z-0">
        <img
          src="/assets/auth_bg.jpg"
          alt="Zeni Admin Portal"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Top Left Brand Header */}
      <a
        href="/"
        className="fixed top-6 left-6 z-20 inline-flex items-center gap-3 text-white/95 hover:text-white transition-opacity"
        aria-label="Back to home"
      >
        <ZeniMark size={36} className="text-white drop-shadow-sm" />
        <span className="text-base font-bold tracking-widest text-white uppercase drop-shadow-sm">
          ZENI OPS
        </span>
      </a>

      {/* Centered Admin Card */}
      <div className="relative z-10 w-full max-w-[420px] rounded-3xl bg-white p-7 sm:p-9 shadow-2xl shadow-black/80 my-10 border border-black/5">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex justify-center">
            <ZeniMark size={48} className="text-ink" />
          </div>
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">
            Operations & Admin
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Admin Sign In
          </h1>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Restricted access for verification, moderation, and system ops
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          autoComplete="off"
          aria-busy={loading}
          aria-describedby={error ? 'login-error' : undefined}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
              Admin Identifier
            </label>
            <input
              type="text"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              required
              placeholder="admin@zeniapp.space"
              autoComplete="username"
              className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
              Master Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 pr-10 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-ink transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {requireOtp && (
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                2FA Security Code
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                placeholder="6-digit token"
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              />
            </div>
          )}

          {error && (
            <div
              id="login-error"
              className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs text-rose-700 font-medium"
              role="alert"
            >
              {error}
            </div>
          )}

          {googleError && (
            <div
              className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs text-rose-700 font-medium"
              role="alert"
            >
              {googleError}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || cooldownSec !== null}
            className="w-full rounded-xl bg-ink py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-ink-hover active:scale-[0.99] disabled:opacity-50"
          >
            {loading
              ? 'Authorizing...'
              : cooldownSec !== null
                ? `Retry in ${cooldownSec}s`
                : 'Authorize Entry'}
          </button>
        </form>

        <div className="mt-5">
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-line" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] bg-white px-2 font-medium">
              Enterprise SSO
            </div>
          </div>
          <GoogleSignInButton
            clientId={GOOGLE_CLIENT_ID}
            onSuccess={handleGoogleSuccess}
            onError={setGoogleError}
            disabled={loading}
          />
        </div>

        <div className="mt-6 border-t border-line pt-4 text-center text-xs text-[var(--color-text-muted)]">
          <a href="/login" className="font-semibold text-ink hover:underline">
            ← Member Sign In
          </a>
        </div>
      </div>
    </div>
  );

  const agentSecureLayout = (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-x-hidden p-4 sm:p-6 font-sans">
      {/* Fullscreen Background */}
      <div className="fixed inset-0 z-0">
        <img
          src="/assets/auth_bg.jpg"
          alt="Zeni Partner Portal"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/60" />
      </div>

      {/* Top Left Brand Header */}
      <a
        href="/"
        className="fixed top-6 left-6 z-20 inline-flex items-center gap-3 text-white/95 hover:text-white transition-opacity"
        aria-label="Back to home"
      >
        <ZeniMark size={36} className="text-white drop-shadow-sm" />
        <span className="text-base font-bold tracking-widest text-white uppercase drop-shadow-sm">
          ZENI PARTNER
        </span>
      </a>

      {/* Top Right Close Button */}
      <a
        href="/"
        className="fixed top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white/90 hover:bg-black/60 hover:text-white backdrop-blur-sm border border-white/10 transition-all shadow-lg"
        aria-label="Close"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25">
          <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      {/* Floating Centered Agent Auth Card */}
      <div className="relative z-10 w-full max-w-[420px] rounded-3xl bg-white p-7 sm:p-9 shadow-2xl shadow-black/80 my-10 border border-black/5">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex justify-center">
            <ZeniMark size={48} className="text-ink" />
          </div>
          <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-2">
            Agent & Landlord Portal
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Partner Sign In
          </h1>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Manage your verified listings, buyer leads, and viewings
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          autoComplete="off"
          aria-busy={loading}
          aria-describedby={error ? 'login-error' : undefined}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
              Agent Email or Phone
            </label>
            <input
              type="text"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              required
              placeholder="agent@company.com or 07xx"
              autoComplete="username"
              className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)]">
                Password
              </label>
              <a
                href={CONTACT_OPS_URL}
                className="text-xs font-medium text-[var(--color-accent)] hover:underline"
              >
                Help?
              </a>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 pr-10 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-ink transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {requireOtp && (
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Security 2FA Code
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                placeholder="6-digit security code"
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              />
            </div>
          )}

          {error && (
            <div
              id="login-error"
              className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs text-rose-700 font-medium"
              role="alert"
            >
              {error}
            </div>
          )}

          {googleError && (
            <div
              className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 text-center text-xs text-rose-700 font-medium"
              role="alert"
            >
              {googleError}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || cooldownSec !== null}
            className="w-full rounded-xl bg-ink py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-ink-hover active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading
              ? 'Signing In...'
              : cooldownSec !== null
                ? `Retry in ${cooldownSec}s`
                : 'Sign In to Agent Portal'}
          </button>
        </form>

        <div className="mt-5">
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-line" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] bg-white px-2 font-medium">
              Or with Google
            </div>
          </div>
          <GoogleSignInButton
            clientId={GOOGLE_CLIENT_ID}
            onSuccess={handleGoogleSuccess}
            onError={setGoogleError}
            disabled={loading}
          />
        </div>

        <div className="mt-6 border-t border-line pt-4 text-center text-xs text-[var(--color-text-muted)]">
          Looking for a home as a buyer or renter?{' '}
          <a href="/login" className="font-semibold text-ink hover:underline">
            Member Login →
          </a>
        </div>
      </div>
    </div>
  );

  const secureLayout = effectiveForcedRole === 'admin' ? adminLoginLayout : agentSecureLayout;

  if (locked) return secureLayout;

  return (
    <AuthPage
      initialMode="login"
      onModeChange={(mode) => {
        navigate(mode === 'login' ? '/login' : '/register', { replace: true });
      }}
    />
  );
}
