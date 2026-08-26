import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { ZeniMark } from '../../components/brand/ZeniMark';
import { resetPassword } from '../../lib/api';
import { validateResetPassword, passwordScore } from '../../lib/validation';

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const tokenFromUrl = params.get('token') || '';
  const [token, setToken] = useState(tokenFromUrl);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const passwordError = useMemo(() => validateResetPassword(password), [password]);
  const confirmError = useMemo(
    () => (confirm ? (password !== confirm ? 'Passwords do not match' : undefined) : undefined),
    [password, confirm]
  );
  const strength = useMemo(() => passwordScore(password), [password]);
  const strengthBars = [
    strength >= 2 ? 'bg-emerald-500' : 'bg-slate-200',
    strength >= 4 ? 'bg-emerald-500' : 'bg-slate-200',
    strength >= 5 ? 'bg-emerald-500' : 'bg-slate-200',
  ];
  const canSubmit = useMemo(
    () =>
      !passwordError && !confirmError && password === confirm && password.length >= 8 && !!token,
    [passwordError, confirmError, password, confirm, token]
  );

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus('loading');
    setMessage(null);
    try {
      await resetPassword(token, password);
      setStatus('done');
      setMessage('Password reset successful! Redirecting to login...');
      setTimeout(() => navigate('/login', { replace: true }), 1500);
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Reset failed');
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-x-hidden p-4 sm:p-6 font-sans">
      {/* Fullscreen Background */}
      <div className="fixed inset-0 z-0">
        <img
          src="/assets/auth_bg.jpg"
          alt="Zeni Security"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/60" />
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

      {/* Top Right Close Button */}
      <Link
        to="/login"
        className="fixed top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white/90 hover:bg-black/60 hover:text-white backdrop-blur-sm border border-white/10 transition-all shadow-lg"
        aria-label="Back to login"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25">
          <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>

      {/* Centered Auth Card */}
      <div className="relative z-10 w-full max-w-[420px] rounded-3xl bg-white p-7 sm:p-9 shadow-2xl shadow-black/80 my-10 border border-black/5">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex justify-center">
            <ZeniMark size={48} className="text-ink" />
          </div>
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 uppercase tracking-wider mb-2">
            Secure Reset
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Set New Password
          </h1>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Create a strong, unique password for your account.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {!tokenFromUrl && (
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Reset Token
              </label>
              <input
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
                placeholder="Paste token from email or SMS"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
              New Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 pr-10 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
                placeholder="At least 8 characters"
                minLength={8}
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
            {password && (
              <div className="mt-1.5 flex gap-1">
                {strengthBars.map((bar, i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${bar}`} />
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
              Confirm Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              placeholder="Confirm new password"
            />
            {confirmError && (
              <p className="mt-1 text-[11px] text-rose-600 font-medium">{confirmError}</p>
            )}
          </div>

          {message && (
            <div
              className={`rounded-xl border p-3 text-xs font-medium text-center ${
                status === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-700'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={!canSubmit || status === 'loading'}
            className="w-full rounded-xl bg-ink py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-ink-hover active:scale-[0.99] disabled:opacity-50"
          >
            {status === 'loading' ? 'Updating Password...' : 'Save New Password'}
          </button>
        </form>

        <div className="mt-6 border-t border-line pt-4 text-center text-xs text-[var(--color-text-muted)]">
          <Link to="/login" className="font-semibold text-ink hover:underline">
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
