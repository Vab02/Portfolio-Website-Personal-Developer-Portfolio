import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Feather,
  Image,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Shield,
  StickyNote,
  Target,
  X,
} from 'lucide-react';
import { authApi, dashboardApi } from './api';
import useNoIndex from './useNoIndex';
import OverviewSection from './sections/OverviewSection';
import JournalSection from './sections/JournalSection';
import NotesSection from './sections/NotesSection';
import GoalsSection from './sections/GoalsSection';
import MemoriesSection from './sections/MemoriesSection';
import ThoughtsSection from './sections/ThoughtsSection';
import SecuritySection from './sections/SecuritySection';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'journal', label: 'Personal Journal', icon: BookOpen },
  { id: 'notes', label: 'Personal Notes', icon: StickyNote },
  { id: 'goals', label: 'My Goals', icon: Target },
  { id: 'memories', label: 'Memories', icon: Image },
  { id: 'thoughts', label: 'My Thoughts', icon: Feather },
  { id: 'security', label: 'Security', icon: Shield },
];

export default function PrivateDashboard() {
  useNoIndex('Private Space — Dashboard');

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [summary, setSummary] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const loadSummary = useCallback(async () => {
    try {
      const data = await dashboardApi.summary();
      setSummary(data);
    } catch {
      // 401 handled globally by ProtectedRoute interceptor
    }
  }, []);

  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } finally {
      navigate('/private-login', { replace: true });
    }
  };

  const selectTab = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#06070a] text-slate-100">
      <div
        className="pointer-events-none fixed inset-0 bg-grid-pattern mask-radial-faded opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -top-48 right-0 h-[420px] w-[520px] rounded-full bg-violet-600/12 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-white/[0.07] bg-[#080a10]/90 p-5 backdrop-blur-xl lg:flex">
          <div className="flex items-center gap-3 px-2 pb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">Private Space</p>
              <p className="font-mono text-[10px] text-slate-500">Digital Sanctuary</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'border border-violet-500/30 bg-gradient-to-r from-blue-500/15 to-violet-500/15 text-white'
                      : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? 'text-cyan-300' : 'text-slate-500'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="space-y-1.5 border-t border-white/[0.07] pt-4">
            <Link
              to="/"
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-400 hover:bg-white/[0.04] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Portfolio
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-rose-300/90 hover:bg-rose-500/10 hover:text-rose-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Mobile Header + Drawer */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/[0.07] bg-[#080a10]/90 px-4 py-3 backdrop-blur-xl lg:hidden">
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 text-violet-300" />
              <span className="font-display text-sm font-bold text-white">Private Space</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </header>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden border-b border-white/[0.08] bg-[#090c14] px-4 py-3 lg:hidden"
              >
                <div className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectTab(item.id)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                          activeTab === item.id
                            ? 'bg-violet-500/20 text-white'
                            : 'text-slate-400 hover:bg-white/[0.05]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3">
                  <Link to="/" className="text-xs text-slate-400 hover:text-white">
                    ← Portfolio
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 text-xs text-rose-300"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Sign Out
                  </button>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Main Workspace Content */}
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                {activeTab === 'overview' && (
                  <OverviewSection summary={summary} onNavigate={selectTab} />
                )}
                {activeTab === 'journal' && (
                  <JournalSection notify={notify} onChanged={loadSummary} />
                )}
                {activeTab === 'notes' && (
                  <NotesSection notify={notify} onChanged={loadSummary} />
                )}
                {activeTab === 'goals' && (
                  <GoalsSection notify={notify} onChanged={loadSummary} />
                )}
                {activeTab === 'memories' && (
                  <MemoriesSection notify={notify} onChanged={loadSummary} />
                )}
                {activeTab === 'thoughts' && (
                  <ThoughtsSection notify={notify} onChanged={loadSummary} />
                )}
                {activeTab === 'security' && <SecuritySection notify={notify} />}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className={`fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-xl ${
              toast.type === 'success'
                ? 'border-emerald-500/35 bg-emerald-950/90 text-emerald-200'
                : 'border-rose-500/35 bg-rose-950/90 text-rose-200'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4 w-4 text-rose-400" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
