import { useCallback, useEffect, useState } from 'react';
import { Loader2, Pin, PinOff, Plus, Search, Trash2, X } from 'lucide-react';
import { notesApi } from '../api';

const CATEGORIES = ['All', 'Personal', 'Ideas', 'Learning', 'Tech', 'Reflections'];

export default function NotesSection({ notify, onChanged }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    content: '',
    category: 'Personal',
    tags: '',
    pinned: false,
  });

  const loadNotes = useCallback(async () => {
    try {
      const data = await notesApi.list(category === 'All' ? '' : category, search);
      setNotes(data);
    } catch {
      notify('error', 'Failed to load notes.');
    } finally {
      setLoading(false);
    }
  }, [category, search, notify]);

  useEffect(() => {
    const t = setTimeout(loadNotes, 200);
    return () => clearTimeout(t);
  }, [loadNotes]);

  const openNew = () => {
    setEditing('new');
    setForm({ title: '', content: '', category: 'Personal', tags: '', pinned: false });
  };

  const openEdit = (note) => {
    setEditing(note.id);
    setForm({
      title: note.title,
      content: note.content,
      category: note.category,
      tags: note.tags || '',
      pinned: note.pinned,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      notify('error', 'Title is required.');
      return;
    }
    try {
      if (editing === 'new') {
        await notesApi.create(form);
        notify('success', 'Note created.');
      } else {
        await notesApi.update(editing, form);
        notify('success', 'Note updated.');
      }
      setEditing(null);
      await loadNotes();
      onChanged?.();
    } catch (err) {
      notify('error', err.response?.data?.message || 'Could not save note.');
    }
  };

  const togglePin = async (note) => {
    try {
      await notesApi.update(note.id, {
        title: note.title,
        content: note.content,
        category: note.category,
        tags: note.tags || '',
        pinned: !note.pinned,
      });
      await loadNotes();
      onChanged?.();
    } catch {
      notify('error', 'Could not update pin state.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note?')) return;
    try {
      await notesApi.remove(id);
      if (editing === id) setEditing(null);
      await loadNotes();
      onChanged?.();
      notify('success', 'Note deleted.');
    } catch {
      notify('error', 'Failed to delete note.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Personal Notes</h2>
          <p className="text-xs text-slate-400">Pin important notes, organize by category &amp; tags.</p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          New Note
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                category === cat
                  ? 'border-violet-400/50 bg-violet-500/20 text-violet-200'
                  : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes or tags..."
            className="w-full rounded-xl border border-white/10 bg-[#070a12]/80 py-2 pr-3 pl-9 text-xs text-white placeholder-slate-500 focus:border-violet-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Inline Editor Card */}
      {editing !== null && (
        <form
          onSubmit={handleSave}
          className="glass-panel rounded-2xl border border-violet-500/30 p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-white">
              {editing === 'new' ? 'Create Note' : 'Edit Note'}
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
              placeholder="Note title"
              className="rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-violet-400 focus:outline-none sm:col-span-2"
            />
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              className="rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
            >
              {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <textarea
            rows={5}
            value={form.content}
            onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
            placeholder="Write your note..."
            className="w-full rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-3 text-sm text-slate-200 placeholder-slate-500 focus:border-violet-400 focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              value={form.tags}
              onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
              placeholder="Tags (comma-separated, e.g. spring,ideas)"
              className="w-full rounded-xl border border-white/10 bg-[#070a12] px-3.5 py-2 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-violet-400 focus:outline-none sm:w-72"
            />
            <div className="flex items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={form.pinned}
                  onChange={(e) => setForm((p) => ({ ...p, pinned: e.target.checked }))}
                  className="accent-violet-500"
                />
                Pin note
              </label>
              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-violet-500 to-blue-600 px-5 py-2 text-xs font-semibold text-white hover:brightness-110"
              >
                Save Note
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Notes Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12 text-xs text-slate-400">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading notes...
        </div>
      ) : notes.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-dashed border-white/10 py-14 text-center text-sm text-slate-400">
          No notes found. Click &ldquo;New Note&rdquo; to capture an idea.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {notes.map((note) => (
            <div
              key={note.id}
              className={`glass-panel flex flex-col rounded-2xl border p-5 transition-all hover:border-white/20 ${
                note.pinned ? 'border-violet-400/40 bg-violet-500/[0.05]' : 'border-white/[0.08]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-violet-300">
                  {note.category}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => togglePin(note)}
                    title={note.pinned ? 'Unpin' : 'Pin'}
                    className={`rounded-lg p-1.5 transition-colors hover:bg-white/10 ${
                      note.pinned ? 'text-amber-300' : 'text-slate-400'
                    }`}
                  >
                    {note.pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(note.id)}
                    title="Delete"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openEdit(note)}
                className="mt-3 text-left focus:outline-none"
              >
                <h3 className="font-display text-base font-bold text-white hover:text-violet-300">
                  {note.title}
                </h3>
                <p className="mt-2 line-clamp-4 whitespace-pre-wrap text-xs leading-relaxed text-slate-300">
                  {note.content}
                </p>
              </button>

              <div className="mt-auto pt-4">
                {note.tags && (
                  <div className="mb-2 flex flex-wrap gap-1">
                    {note.tags
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
                        >
                          #{tag}
                        </span>
                      ))}
                  </div>
                )}
                <p className="font-mono text-[10px] text-slate-500">
                  Updated {new Date(note.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
