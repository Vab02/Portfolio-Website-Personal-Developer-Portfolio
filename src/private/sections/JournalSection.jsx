import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, Check, Loader2, Plus, Search, Trash2 } from 'lucide-react';
import { journalApi } from '../api';

const MOODS = ['Grateful', 'Focused', 'Reflective', 'Calm', 'Inspired', 'Tired'];
const todayIso = () => new Date().toISOString().slice(0, 10);

export default function JournalSection({ notify, onChanged }) {
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [saveState, setSaveState] = useState('idle'); // 'idle' | 'saving' | 'saved'
  const [form, setForm] = useState({
    title: '',
    content: '',
    entryDate: todayIso(),
    mood: 'Reflective',
    isDraft: false,
  });

  const autoSaveTimer = useRef(null);
  const dirtyRef = useRef(false);

  const loadEntries = useCallback(async (q = '') => {
    try {
      const data = await journalApi.list(q);
      setEntries(data);
    } catch {
      notify('error', 'Failed to load journal entries.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    const t = setTimeout(() => loadEntries(search), 220);
    return () => clearTimeout(t);
  }, [search, loadEntries]);

  const startNew = () => {
    clearTimeout(autoSaveTimer.current);
    dirtyRef.current = false;
    setSelectedId(null);
    setSaveState('idle');
    setForm({ title: '', content: '', entryDate: todayIso(), mood: 'Reflective', isDraft: false });
  };

  const selectEntry = (entry) => {
    clearTimeout(autoSaveTimer.current);
    dirtyRef.current = false;
    setSelectedId(entry.id);
    setSaveState('idle');
    setForm({
      title: entry.title,
      content: entry.content,
      entryDate: entry.entryDate,
      mood: entry.mood || '',
      isDraft: entry.isDraft,
    });
  };

  const saveEntry = useCallback(
    async (draftOverride, isAuto = false) => {
      if (!form.title.trim() || !form.entryDate) {
        if (!isAuto) notify('error', 'Please enter a title and date.');
        return;
      }

      setSaveState('saving');
      const payload = {
        ...form,
        isDraft: typeof draftOverride === 'boolean' ? draftOverride : form.isDraft,
      };

      try {
        const saved = selectedId
          ? await journalApi.update(selectedId, payload)
          : await journalApi.create(payload);

        setSelectedId(saved.id);
        setForm({
          title: saved.title,
          content: saved.content,
          entryDate: saved.entryDate,
          mood: saved.mood || '',
          isDraft: saved.isDraft,
        });
        dirtyRef.current = false;
        setSaveState('saved');
        await loadEntries(search);
        onChanged?.();
        if (!isAuto) notify('success', saved.isDraft ? 'Draft saved.' : 'Journal entry saved.');
      } catch (err) {
        setSaveState('idle');
        if (!isAuto) notify('error', err.response?.data?.message || 'Could not save entry.');
      }
    },
    [form, selectedId, search, loadEntries, notify, onChanged]
  );

  // Auto-save existing or titled drafts after 1.3s pause
  useEffect(() => {
    if (!dirtyRef.current || !form.title.trim() || !form.content.trim()) return;
    clearTimeout(autoSaveTimer.current);
    autoSaveTimer.current = setTimeout(() => {
      saveEntry(undefined, true);
    }, 1300);
    return () => clearTimeout(autoSaveTimer.current);
  }, [form, saveEntry]);

  const updateField = (field, value) => {
    dirtyRef.current = true;
    setSaveState('idle');
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this journal entry permanently?')) return;
    try {
      await journalApi.remove(id);
      if (selectedId === id) startNew();
      await loadEntries(search);
      onChanged?.();
      notify('success', 'Journal entry deleted.');
    } catch {
      notify('error', 'Failed to delete entry.');
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Entry List Sidebar */}
      <div className="glass-panel flex flex-col rounded-2xl border border-white/[0.08] p-4 lg:col-span-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-white">Journal</h2>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500/20 px-3 py-1.5 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-500/30"
          >
            <Plus className="h-3.5 w-3.5" />
            New
          </button>
        </div>

        <div className="relative mb-3">
          <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search entries..."
            className="w-full rounded-xl border border-white/10 bg-[#070a12]/80 py-2 pr-3 pl-9 text-xs text-white placeholder-slate-500 focus:border-blue-400 focus:outline-none"
          />
        </div>

        <div className="max-h-[540px] space-y-2 overflow-y-auto pr-1">
          {loading ? (
            <div className="flex items-center justify-center py-8 text-xs text-slate-400">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading...
            </div>
          ) : entries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center text-xs text-slate-500">
              No journal entries yet. Start writing today.
            </div>
          ) : (
            entries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => selectEntry(entry)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                  selectedId === entry.id
                    ? 'border-blue-400/50 bg-blue-500/15'
                    : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-white">{entry.title}</p>
                  {entry.isDraft && (
                    <span className="shrink-0 rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] text-amber-300">
                      Draft
                    </span>
                  )}
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">{entry.content}</p>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-slate-500">
                  <span>{entry.entryDate}</span>
                  {entry.mood && <span className="text-cyan-300/80">{entry.mood}</span>}
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Distraction-Free Journal Editor */}
      <div className="glass-panel rounded-2xl border border-white/[0.08] p-6 sm:p-8 lg:col-span-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <BookOpen className="h-4 w-4 text-blue-400" />
            <span className="font-mono">
              {selectedId ? 'Editing entry' : 'New journal entry'}
            </span>
            {saveState === 'saving' && (
              <span className="ml-2 inline-flex items-center gap-1 font-mono text-[11px] text-blue-300">
                <Loader2 className="h-3 w-3 animate-spin" /> Auto-saving...
              </span>
            )}
            {saveState === 'saved' && (
              <span className="ml-2 inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300">
                <Check className="h-3 w-3" /> Saved
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {selectedId && (
              <button
                type="button"
                onClick={() => handleDelete(selectedId)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            )}
            <button
              type="button"
              onClick={() => saveEntry(true, false)}
              className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/[0.08]"
            >
              Save Draft
            </button>
            <button
              type="button"
              onClick={() => saveEntry(false, false)}
              className="rounded-lg bg-gradient-to-r from-blue-500 to-violet-600 px-4 py-1.5 text-xs font-semibold text-white hover:brightness-110"
            >
              Save Entry
            </button>
          </div>
        </div>

        <input
          type="text"
          value={form.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="Give today’s entry a title..."
          className="w-full bg-transparent font-display text-2xl font-bold text-white placeholder-slate-600 focus:outline-none sm:text-3xl"
        />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            type="date"
            value={form.entryDate}
            onChange={(e) => updateField('entryDate', e.target.value)}
            className="rounded-lg border border-white/10 bg-[#070a12]/80 px-3 py-1.5 font-mono text-xs text-slate-200 focus:border-blue-400 focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5">
            {MOODS.map((mood) => (
              <button
                key={mood}
                type="button"
                onClick={() => updateField('mood', form.mood === mood ? '' : mood)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                  form.mood === mood
                    ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                    : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200'
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={form.content}
          onChange={(e) => updateField('content', e.target.value)}
          rows={15}
          placeholder="Write freely — your thoughts auto-save to your private database..."
          className="mt-6 w-full resize-y rounded-xl border border-white/[0.07] bg-[#07090f]/70 p-4 text-sm leading-relaxed text-slate-200 placeholder-slate-600 focus:border-blue-400/50 focus:outline-none"
        />
      </div>
    </div>
  );
}
