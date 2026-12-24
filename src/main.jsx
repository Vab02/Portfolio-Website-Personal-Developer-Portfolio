import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import './index.css';
import App from './App.jsx';
import ProtectedRoute from './private/ProtectedRoute.jsx';

// Lazy-load private routes so private UI code never ships in the public portfolio chunk.
const PrivateLogin = lazy(() => import('./private/PrivateLogin.jsx'));
const PrivateDashboard = lazy(() => import('./private/PrivateDashboard.jsx'));

function RouteLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#06070a] text-slate-400">
      <Loader2 className="h-5 w-5 animate-spin text-violet-400" />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/private-login" element={<PrivateLogin />} />
          <Route
            path="/private/dashboard"
            element={
              <ProtectedRoute>
                <PrivateDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>
);
