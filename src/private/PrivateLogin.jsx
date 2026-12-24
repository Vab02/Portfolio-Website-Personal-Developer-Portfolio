import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { authApi } from './api';
import useNoIndex from './useNoIndex';

export default function PrivateLogin() {
  useNoIndex('Private Space — Sign In');

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const expiredReason = searchParams.get('reason') === 'expired';

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [initialized, setInitialized] = useState(true);
  const [backendOffline, setBackendOffline] = useState(false);
  const [error, setError] = useState(
    expiredReason ? 'Your session expired. Please sign in again.' : ''
  );

  useEffect(() => {
    let active = true;
    authApi
      .status()
      .then((res) => {
        if (!active) return;
        setInitialized(res.initialized);
        if (res.authenticated) {
          navigate('/private/dashboard', { replace: true });
        }
      })
      .catch(() => {
        if (!active) return;
        setBackendOffline(true);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await authApi.login(password);
      setPassword('');
      navigate('/private/dashboard', { replace: true });
    } catch (err) {
      const status = err.response?.status;
      if (!err.response) {
        setError('Unable to reach the authentication server. Ensure Spring Boot backend is running.');
      } else if (status === 429) {
        const retryAfter = err.response.headers?.['retry-after'];
        setError(
          retryAfter
            ? `Too many failed attempts. Please wait ${retryAfter} seconds before trying again.`
            : 'Too many failed attempts. Please wait before trying again.'
        );
      } else {
        setError(err.response?.data?.message || 'Invalid password.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#06070a] px-4 py-12 text-slate-100">
      {/* Subtle Ambient Aura */}
      <div
        className="pointer-events-none fixed inset-0 bg-grid-pattern mask-radial-faded opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -top-40 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-600/20 via-violet-600/20 to-cyan-500/15 blur-[120px]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-cyan-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <div className="glass-panel rounded-3xl border border-white/10 p-7 shadow-2xl shadow-black/60 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/30 bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-cyan-500/15 text-violet-300 shadow-lg shadow-violet-500/15">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
              Private Space
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Personal digital journal &amp; sanctuary. Owner access only.
            </p>
          </div>

          {checking ? (
            <div className="mt-8 flex items-center justify-center gap-2 py-6 font-mono text-xs text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
              Checking session...
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5" autoComplete="off">
              {backendOffline && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <p>
                    Spring Boot backend is not reachable right now. Start it from{' '}
                    <code className="rounded bg-black/30 px-1 py-0.5 font-mono">backend/</code> on port{' '}
                    <code className="font-mono">5001</code>.
                  </p>
                </div>
              )}

              {!backendOffline && !initialized && (
                <div className="flex items-start gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3.5 text-xs leading-relaxed text-cyan-200">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <p>
                    No owner password is initialized yet. Set{' '}
                    <code className="rounded bg-black/30 px-1 py-0.5 font-mono">
                      PRIVATE_SPACE_INITIAL_PASSWORD
                    </code>{' '}
                    and restart the backend once.
                  </p>
                </div>
              )}

              <div>
                <label
                  htmlFor="private-password"
                  className="mb-2 block font-mono text-xs font-medium tracking-wider text-slate-300 uppercase"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="private-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your private password"
                    autoFocus
                    disabled={loading}
                    className="w-full rounded-xl border border-white/10 bg-[#070a12]/90 py-3 pr-11 pl-4 text-sm text-white placeholder-slate-500 transition-colors focus:border-violet-400 focus:outline-none disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs leading-relaxed text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || backendOffline}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    Unlock Private Space
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-7 flex items-center justify-center gap-1.5 border-t border-white/[0.08] pt-5 font-mono text-[10px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400/80" />
            Protected by Spring Security · BCrypt · HTTP-only cookies
          </div>
        </div>
      </motion.div>
    </div>
  );
}
