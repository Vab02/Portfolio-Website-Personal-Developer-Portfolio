import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { authApi, setUnauthorizedHandler } from './api';

export default function ProtectedRoute({ children }) {
  const [state, setState] = useState('checking'); // 'checking' | 'authed' | 'unauthed' | 'expired'

  useEffect(() => {
    let active = true;

    setUnauthorizedHandler(() => {
      if (active) setState('expired');
    });

    authApi
      .me()
      .then(() => {
        if (active) setState('authed');
      })
      .catch(() => {
        if (active) setState('unauthed');
      });

    return () => {
      active = false;
      setUnauthorizedHandler(null);
    };
  }, []);

  if (state === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#06070a] text-slate-300">
        <div className="flex items-center gap-2.5 font-mono text-xs">
          <Loader2 className="h-4 w-4 animate-spin text-violet-400" />
          Verifying secure session...
        </div>
      </div>
    );
  }

  if (state === 'expired') {
    return <Navigate to="/private-login?reason=expired" replace />;
  }

  if (state === 'unauthed') {
    return <Navigate to="/private-login" replace />;
  }

  return children;
}
