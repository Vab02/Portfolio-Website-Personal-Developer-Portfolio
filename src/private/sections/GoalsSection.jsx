import { useCallback, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Circle, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { goalsApi } from '../api';

export default function GoalsSection({ notify, onChanged }) {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [horizonFilter, setHorizonFilter] = useState('ALL');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    horizon: 'SHORT',
    status: 'PENDING',
    progress: 0,
    targetDate: '',
  });

  const loadGoals = useCallback(async () => {
    try {
      setGoals(await goalsApi.list());
    } catch {
      notify('error', 'Failed to load goals.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadGoals();
  }, [loadGoals]);

  const openNew = () => {
    setEditing('new');
    setForm({
      title: '',
      description: '',
      horizon: 'SHORT',
      status: 'PENDING',
      progress: 0,
      targetDate: '',
    });
  };

  const openEdit = (g) => {
    setEditing(g.id);
    setForm({
      title: g.title,
      description: g.description || '',
      horizon: g.horizon,
      status: g.status,
      progress: g.progress,
      targetDate: g.targetDate || '',
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      notify('error', 'Goal title is required.');
      return;
    }
    const payload = {
      ...form,
      targetDate: form.targetDate || null,
      progress: Number(form.progress),
    };
    try {
      if (editing === 'new') {
        await goalsApi.create(payload);
        notify('success', 'Goal added.');
      } else {
        await goalsApi.update(editing, payload);
        notify('success', 'Goal updated.');
      }
      setEditing(null);
      await loadGoals();
      onChanged?.();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Could not save goal.');
    }
  };

  const toggleStatus = async (goal) => {
    const nextStatus = goal.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED';
    try {
      await goalsApi.update(goal.id, {
        title: goal.title,
        description: goal.description || '',
        horizon: goal.horizon,
        status: nextStatus,
        progress: nextStatus === 'COMPLETED' ? 100 : Math.min(goal.progress, 90),
        targetDate: goal.targetDate || null,
      });
      await loadGoals();
      onChanged?.();
    } catch {
      notify('error', 'Could not update goal status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this goal?')) return;
    try {
      await goalsApi.remove(id);
      if (editing === id) setEditing(null);
      await loadGoals();
      onChanged?.();
      notify('success', 'Goal deleted.');
    } catch {
      notify('error', 'Failed to delete goal.');
    }
  };

  const filtered = goals.filter((g) => horizonFilter === 'ALL' || g.horizon === horizonFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">My Goals</h2>
          <p className="text-xs text-slate-400">Track short-term milestones and long-term vision.</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          New Goal
        </button>
      </div>

      <div className="flex gap-1.5">
        {[
          { id: 'ALL', label: 'All Goals' },
          { id: 'SHORT', label: 'Short-Term' },
          { id: 'LONG', label: 'Long-Term' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setHorizonFilter(tab.id)}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
              horizonFilter === tab.id
                ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {editing !== null && (
        <form
          onSubmit={handleSave}
          className="glass-panel space-y-4 rounded-2xl border border-emerald-500/30 p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-white">
              {editing === 'new' ? 'Create Goal' : 'Edit Goal'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="Goal title"
            className="w-full rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
          />

          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Why does this matter? Key milestones..."
            className="w-full rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
          />

          <div className="grid gap-3 sm:grid-cols-3">
            <select
              value={form.horizon}
              onChange={(e) => setForm((p) => ({ ...p, horizon: e.target.value }))}
              className="rounded-xl border border-white/10 bg-[#070a12] px-3 py-2 text-xs text-white focus:border-emerald-400 focus:outline-none"
            >
              <option value="SHORT">Short-Term</option>
              <option value="LONG">Long-Term</option>
            </select>

            <input
              type="date"
              value={form.targetDate}
              onChange={(e) => setForm((p) => ({ ...p, targetDate: e.target.value }))}
              className="rounded-xl border border-white/10 bg-[#070a12] px-3 py-2 font-mono text-xs text-slate-200 focus:border-emerald-400 focus:outline-none"
            />

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#070a12] px-3 py-2">
              <span className="font-mono text-[10px] text-slate-400">{form.progress}%</span>
              <input
                type="range"
                min={0}
                max={100}
                value={form.progress}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    progress: Number(e.target.value),
                    status: Number(e.target.value) === 100 ? 'COMPLETED' : 'PENDING',
                  }))
                }
                className="w-full accent-emerald-400"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-600 px-5 py-2 text-xs font-semibold text-white hover:brightness-110"
            >
              Save Goal
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-12 text-xs text-slate-400">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading goals...
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-dashed border-white/10 py-14 text-center text-sm text-slate-400">
          No goals yet. Set your first milestone above.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((goal) => {
            const done = goal.status === 'COMPLETED';
            return (
              <div
                key={goal.id}
                className={`glass-panel rounded-2xl border p-5 transition-colors ${
                  done ? 'border-emerald-500/25 bg-emerald-500/[0.04]' : 'border-white/[0.08]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => toggleStatus(goal)}
                      aria-label={done ? 'Mark pending' : 'Mark completed'}
                      className="mt-0.5 text-slate-400 transition-colors hover:text-emerald-400"
                    >
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`font-display text-base font-bold ${
                            done ? 'text-slate-400 line-through' : 'text-white'
                          }`}
                        >
                          {goal.title}
                        </h3>
                        <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                          {goal.horizon === 'LONG' ? 'Long-Term' : 'Short-Term'}
                        </span>
                      </div>
                      {goal.description && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {goal.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(goal)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(goal.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 pl-8">
                  <div className="flex flex-1 items-center gap-2.5 min-w-[160px]">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          done ? 'bg-emerald-400' : 'bg-gradient-to-r from-blue-500 to-cyan-400'
                        }`}
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-slate-300">{goal.progress}%</span>
                  </div>

                  {goal.targetDate && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Calendar className="h-3 w-3 text-cyan-400" />
                      Target: {goal.targetDate}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
