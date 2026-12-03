import { FormEvent, useEffect, useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { BarChart3, BriefcaseBusiness, FileText, Inbox, IndianRupee, LogOut } from 'lucide-react';
import { getApiErrorMessage, loginAdmin, logoutAdmin, verifyAdminSession } from '@/lib/api';

const ADMIN_LINKS = [
  { label: 'Overview', to: '/admin', icon: BarChart3, end: true },
  { label: 'Enquiries', to: '/admin/enquiries', icon: Inbox },
  { label: 'Projects', to: '/admin/projects', icon: BriefcaseBusiness },
  { label: 'Site content', to: '/admin/content', icon: FileText },
  { label: 'Pricing', to: '/admin/pricing', icon: IndianRupee },
];

export default function AdminLayout() {
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    verifyAdminSession()
      .then(() => {
        if (active) setAuthenticated(true);
      })
      .catch((sessionError: unknown) => {
        if (active) setError(getApiErrorMessage(sessionError, 'Please sign in to access the admin panel.'));
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await loginAdmin({ username, password });
      setAuthenticated(true);
      setPassword('');
    } catch (loginError: unknown) {
      setError(getApiErrorMessage(loginError, 'Unable to sign in. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setError('');
    try {
      await logoutAdmin();
      setAuthenticated(false);
    } catch (logoutError: unknown) {
      setError(getApiErrorMessage(logoutError, 'Unable to sign out. Please try again.'));
    }
  };

  if (checkingSession) {
    return <div className="min-h-screen flex items-center justify-center" style={{ background: '#101B17', color: '#A7B4AA' }}>Checking admin session...</div>;
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#101B17', color: '#F4F2EA' }}>
        <form onSubmit={handleLogin} className="w-full max-w-md p-8 rounded-2xl space-y-5" style={{ background: '#192720', border: '1px solid #344139' }}>
          <div>
            <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#C5F36B' }}>CodeByPii</p>
            <h1 className="font-display font-bold text-2xl">Admin sign in</h1>
          </div>
          <label className="block text-sm">Username
            <input
              required
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="mt-2 w-full rounded-lg px-4 py-3 text-sm outline-none"
              style={{ background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' }}
            />
          </label>
          <label className="block text-sm">Password
            <input
              required
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-lg px-4 py-3 text-sm outline-none"
              style={{ background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' }}
            />
          </label>
          {error && <p className="text-sm" role="alert" style={{ color: '#fca5a5' }}>{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-full px-5 py-3 rounded-full font-semibold text-sm disabled:opacity-60"
            style={{ background: '#C5F36B', color: '#101B17' }}
          >
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen md:flex" style={{ background: '#101B17', color: '#F4F2EA' }}>
      <aside className="w-full md:w-64 md:min-h-screen md:shrink-0 p-5 md:p-6" style={{ background: '#0a1310', borderRight: '1px solid #344139' }}>
        <Link to="/admin" className="flex items-center gap-3 mb-8">
          <img src="/logo2.png" alt="" className="w-8 h-8 object-contain" aria-hidden="true" />
          <span className="font-display font-semibold text-lg">Admin panel</span>
        </Link>
        <nav className="flex md:flex-col gap-2 overflow-x-auto" aria-label="Admin navigation">
          {ADMIN_LINKS.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-lime-300' : 'text-slate-300 hover:text-white'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'rgba(197, 243, 107, 0.1)' : 'transparent',
                color: isActive ? '#C5F36B' : '#A7B4AA',
              })}
            >
              <Icon size={17} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <Link to="/" className="hidden md:inline-flex mt-10 text-sm" style={{ color: '#A7B4AA' }}>
          ← Back to website
        </Link>
        <button type="button" onClick={handleLogout} className="mt-5 inline-flex items-center gap-2 text-sm" style={{ color: '#A7B4AA' }}>
          <LogOut size={15} aria-hidden="true" /> Sign out
        </button>
      </aside>

      <div className="min-w-0 flex-1 p-4 md:p-8 lg:p-10">
        <div className="mx-auto max-w-6xl">
          <div className="p-4 rounded-xl mb-8 text-sm leading-relaxed" role="note" style={{ background: 'rgba(197, 243, 107, 0.08)', border: '1px solid rgba(197, 243, 107, 0.3)', color: '#D5E4D9' }}>
            Project entries and enquiries are stored in the backend. Site content and calculator pricing are still saved only in this browser.
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
