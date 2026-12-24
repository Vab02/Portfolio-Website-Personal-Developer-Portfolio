import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Feather, Loader2, Plus, Trash2 } from 'lucide-react';
import { thoughtsApi } from '../api';

export default function ThoughtsSection({ notify, onChanged }) {
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [title, setTitle] = useState('Untitled Thought');
  const [content, setContent] = useState('');
  const [saveState, setSaveState] = useState('idle'); // 'idle' | 'saving' | 'saved'

  const timerRef = useRef(null);
  const dirtyRef = useRef(false);

  const loadDrafts = useCallback(async () => {
    try {
      const data = await thoughtsApi.list();
      setDrafts(data);
    } catch {
      notify('error', 'Failed to load thoughts.');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadDrafts();
  }, [loadDrafts]);

  const startNew = () => {
    clearTimeout(timerRef.current);
    dirtyRef.current = false;
    setSelectedId(null);
    setTitle('Untitled Thought');
    setContent('');
    setSaveState('idle');
  };

  const selectDraft = (d) => {
    clearTimeout(timerRef.current);
    dirtyRef.current = false;
    setSelectedId(d.id);
    setTitle(d.title);
    setContent(d.content);
    setSaveState('saved');
  };

  const persist = useCallback(async () => {
    if (!title.trim()) return;
    setSaveState('saving');
    try {
      const payload = { title: title.trim(), content, isDraft: true };
      const saved = selectedId
        ? await thoughtsApi.update(selectedId, payload)
        : await thoughtsApi.create(payload);
      setSelectedId(saved.id);
      dirtyRef.current = false;
      setSaveState('saved');
      await loadDrafts();
      onChanged?.();
    } catch {
      setSaveState('idle');
      notify('error', 'Auto-save failed.');
    }
  }, [title, content, selectedId, loadDrafts, notify, onChanged]);

  useEffect(() => {
    if (!dirtyRef.current || (!content.trim() && title === 'Untitled Thought')) return;
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      persist();
    }, 900);
    return () => clearTimeout(timerRef.current);
  }, [title, content, persist]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this thought draft?')) return;
    try {
      await thoughtsApi.remove(id);
      if (selectedId === id) startNew();
      await loadDrafts();
      onChanged?.();
      notify('success', 'Draft deleted.');
    } catch {
      notify('error', 'Failed to delete draft.');
    }
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Minimal Drafts List */}
      <div className="glass-panel rounded-2xl border border-white/[0.08] p-4 lg:col-span-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">Drafts</span>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-medium text-cyan-200 hover:bg-cyan-500/25"
          >
            <Plus className="h-3.5 w-3.5" />
            New
          </button>
        </div>

        <div className="max-h-[540px] space-y-1.5 overflow-y-auto pr-1">
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
            </div>
          ) : drafts.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">No drafts yet.</p>
          ) : (
            drafts.map((d) => (
              <div
                key={d.id}
                className={`group flex items-start justify-between gap-2 rounded-xl border p-3 transition-colors ${
                  selectedId === d.id
                    ? 'border-cyan-400/40 bg-cyan-500/10'
                    : 'border-white/[0.05] bg-white/[0.02] hover:border-white/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectDraft(d)}
                  className="min-w-0 flex-1 text-left"
                >
                  <p className="truncate text-xs font-semibold text-slate-100">{d.title}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                    {new Date(d.updatedAt).toLocaleDateString()}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(d.id)}
                  aria-label="Delete draft"
                  className="rounded p-1 text-slate-500 opacity-0 transition-opacity group-hover:opacity-100 hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Distraction-Free Sanctuary Editor */}
      <div className="glass-panel rounded-2xl border border-white/[0.08] bg-[#070910]/90 p-6 sm:p-10 lg:col-span-9">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5 text-cyan-300/80">
            <Feather className="h-3.5 w-3.5" />
            Distraction-Free Space
          </span>
          <div className="flex items-center gap-4">
            <span>
              {wordCount} words · {content.length} chars
            </span>
            {saveState === 'saving' && (
              <span className="inline-flex items-center gap-1 text-blue-300">
                <Loader2 className="h-3 w-3 animate-spin" /> Saving...
              </span>
            )}
            {saveState === 'saved' && (
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <Check className="h-3 w-3" /> Saved
              </span>
            )}
          </div>
        </div>

        <input
          type="text"
          value={title}
          onChange={(e) => {
            dirtyRef.current = true;
            setSaveState('idle');
            setTitle(e.target.value);
          }}
          placeholder="Title..."
          className="w-full bg-transparent font-display text-3xl font-bold tracking-tight text-white placeholder-slate-700 focus:outline-none"
        />

        <textarea
          value={content}
          onChange={(e) => {
            dirtyRef.current = true;
            setSaveState('idle');
            setContent(e.target.value);
          }}
          rows={18}
          placeholder="Let your thoughts flow... Everything auto-saves quietly as you write."
          className="mt-6 w-full resize-none bg-transparent text-base leading-8 text-slate-200 placeholder-slate-700 focus:outline-none"
        />
      </div>
    </div>
  );
}
