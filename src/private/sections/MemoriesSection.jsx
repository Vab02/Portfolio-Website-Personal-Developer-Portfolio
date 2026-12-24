import { useCallback, useEffect, useState } from 'react';
import { Calendar, ImagePlus, Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import { memoriesApi } from '../api';

const todayIso = () => new Date().toISOString().slice(0, 10);

export default function MemoriesSection({ notify, onChanged }) {
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '',
    description: '',
    memoryDate: todayIso(),
  });

  const loadMemories = useCallback(async () => {
    try {
      setMemories(await memoriesApi.list());
    } catch {
      notify('error', 'Failed to load memories.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadMemories();
  }, [loadMemories]);

  const openNew = () => {
    setEditing('new');
    setFile(null);
    setForm({ title: '', description: '', memoryDate: todayIso() });
  };

  const openEdit = (m) => {
    setEditing(m.id);
    setFile(null);
    setForm({ title: m.title, description: m.description, memoryDate: m.memoryDate });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      notify('error', 'Title and description are required.');
      return;
    }
    setSaving(true);
    try {
      const saved =
        editing === 'new'
          ? await memoriesApi.create(form)
          : await memoriesApi.update(editing, form);

      if (file) {
        await memoriesApi.uploadImage(saved.id, file);
      }

      setEditing(null);
      setFile(null);
      await loadMemories();
      onChanged?.();
      notify('success', editing === 'new' ? 'Memory saved.' : 'Memory updated.');
    } catch (err) {
      notify('error', err.response?.data?.message || 'Could not save memory.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this memory permanently?')) return;
    try {
      await memoriesApi.remove(id);
      if (editing === id) setEditing(null);
      await loadMemories();
      onChanged?.();
      notify('success', 'Memory deleted.');
    } catch {
      notify('error', 'Failed to delete memory.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Memories</h2>
          <p className="text-xs text-slate-400">
            Timeline of moments you want to keep forever. Uploaded photos stay strictly private.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Add Memory
        </button>
      </div>

      {editing !== null && (
        <form
          onSubmit={handleSave}
          className="glass-panel space-y-4 rounded-2xl border border-amber-500/30 p-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-white">
              {editing === 'new' ? 'New Memory' : 'Edit Memory'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="Memory title"
              className="rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none sm:col-span-2"
            />
            <input
              type="date"
              value={form.memoryDate}
              onChange={(e) => setForm((p) => ({ ...p, memoryDate: e.target.value }))}
              className="rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-2.5 font-mono text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Describe this moment..."
            className="w-full rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-3 text-sm text-slate-200 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300 hover:bg-white/[0.07]">
              <ImagePlus className="h-4 w-4 text-amber-300" />
              <span>{file ? file.name : 'Attach photo (JPG, PNG, WebP, GIF · max 5 MB)'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="sr-only"
              />
            </label>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 px-5 py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Save Memory
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-12 text-xs text-slate-400">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading timeline...
        </div>
      ) : memories.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-dashed border-white/10 py-14 text-center text-sm text-slate-400">
          No memories preserved yet. Add your first moment above.
        </div>
      ) : (
        <div className="relative pl-6 sm:pl-8">
          <div
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-amber-400/60 via-rose-400/40 to-transparent sm:left-3"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {memories.map((m) => (
              <div key={m.id} className="relative">
                <span className="absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-amber-400/60 bg-[#080b12] sm:-left-[27px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                </span>

                <article className="glass-panel overflow-hidden rounded-2xl border border-white/[0.08]">
                  {m.imageUrl && (
                    <div className="max-h-80 overflow-hidden bg-black/40">
                      <img
                        src={memoriesApi.imageUrl(m.imageUrl)}
                        alt={m.title}
                        loading="lazy"
                        className="h-full max-h-80 w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300">
                          <Calendar className="h-3 w-3" />
                          {m.memoryDate}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-white">
                          {m.title}
                        </h3>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(m)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(m.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
                      {m.description}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
