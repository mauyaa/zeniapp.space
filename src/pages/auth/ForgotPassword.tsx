import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ShieldCheck } from 'lucide-react';
import { ZeniMark } from '../../components/brand/ZeniMark';
import { forgotPassword } from '../../lib/api';

export function ForgotPasswordPage() {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setMessage(null);
    try {
      const res = await forgotPassword(emailOrPhone.trim());
      setStatus('sent');
      if (res.resetToken) {
        setMessage(`Reset code generated: ${res.resetToken}`);
        setTimeout(() => {
          navigate(`/reset?token=${res.resetToken}`);
        }, 2500);
      } else {
        setMessage('Check your inbox or phone for your secure reset instructions.');
      }
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Could not send reset link');
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-x-hidden p-4 sm:p-6 font-sans">
      {/* Fullscreen Background */}
      <div className="fixed inset-0 z-0">
        <img
          src="/assets/auth_bg.jpg"
          alt="Zeni Account Recovery"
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
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2">
            Account Recovery
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Reset Password
          </h1>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Enter your account email or phone number to receive recovery instructions.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
              Account Email or Phone
            </label>
            <input
              type="text"
              required
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              className="w-full rounded-xl border border-line bg-slate-50/50 px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              placeholder="you@example.com or 07xx"
            />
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
            disabled={status === 'loading'}
            className="w-full rounded-xl bg-ink py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-ink-hover active:scale-[0.99] disabled:opacity-50"
          >
            {status === 'loading' ? 'Sending Link...' : 'Send Recovery Link'}
          </button>
        </form>

        <div className="mt-6 border-t border-line pt-4 text-center text-xs text-[var(--color-text-muted)]">
          Remembered your password?{' '}
          <Link to="/login" className="font-semibold text-ink hover:underline">
            Back to Sign In →
          </Link>
        </div>
      </div>
    </div>
  );
}
