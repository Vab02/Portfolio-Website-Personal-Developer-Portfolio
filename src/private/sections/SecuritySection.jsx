import { useState } from 'react';
import { Loader2, Lock, ShieldCheck } from 'lucide-react';
import { authApi } from '../api';

export default function SecuritySection({ notify }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newPassword.length < 10) {
      notify('error', 'New password must be at least 10 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      notify('error', 'New passwords do not match.');
      return;
    }

    setSaving(true);
    try {
      await authApi.changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      notify('success', 'Password updated. All other active sessions were signed out.');
    } catch (err) {
      notify('error', err.response?.data?.message || 'Could not update password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">Security &amp; Password</h2>
        <p className="text-xs text-slate-400">
          Changing your password immediately invalidates all other logged-in sessions.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="glass-panel space-y-4 rounded-2xl border border-white/[0.08] p-6"
        autoComplete="off"
      >
        <div>
          <label className="mb-1.5 block font-mono text-xs text-slate-300 uppercase">
            Current Password
          </label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
            className="w-full rounded-xl border border-white/10 bg-[#070a12] px-4 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-xs text-slate-300 uppercase">
            New Password (min 10 characters)
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            minLength={10}
            className="w-full rounded-xl border border-white/10 bg-[#070a12] px-4 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block font-mono text-xs text-slate-300 uppercase">
            Confirm New Password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={10}
            className="w-full rounded-xl border border-white/10 bg-[#070a12] px-4 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
          Update Password
        </button>
      </form>

      <div className="glass-panel rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-5 text-xs leading-relaxed text-slate-300">
        <div className="mb-2 flex items-center gap-2 font-semibold text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          Active Security Measures
        </div>
        <ul className="list-disc space-y-1 pl-5 text-slate-400">
          <li>Passwords hashed with BCrypt (cost 12) in MySQL — never stored in frontend.</li>
          <li>HTTP-only, SameSite cookies with automatic idle session expiration.</li>
          <li>CSRF token required on every state-changing API call.</li>
          <li>Sliding-window rate limiting on login attempts.</li>
          <li>Uploaded memory images served only through authenticated endpoints.</li>
        </ul>
      </div>
    </div>
  );
}
