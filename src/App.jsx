import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Navigate, NavLink, Outlet, Route, Routes, useNavigate, useOutletContext } from 'react-router-dom';
import { account } from './config/appwrite.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Auth from './pages/Auth.jsx';
import Documentation from './pages/Documentation.jsx';

const loadTheme = () => {
  try { return JSON.parse(localStorage.getItem('theme')) || 'dark'; } catch { return 'dark'; }
};

function Layout({ user, logout, theme, setTheme }) {
  return (
    <>
      <header className="site-header">
        <Link className="logo" to="/"><img src="/favicon/favicon-32x32.png" alt="" /><span>Turbex</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/docs">Documentation</NavLink>
        </nav>
        {user ? <button className="auth-button" onClick={logout}>{user.name || user.email} · Logout</button>
          : <Link className="auth-button" to="/auth">Login / Sign up</Link>}
        <button className="theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </header>
      <Outlet context={{ user }} />
    </>
  );
}

function ProtectedRoute() {
  const { user } = useOutletContext();
  return user ? <Outlet /> : <Navigate to="/auth" replace />;
}

function AppRoutes() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [theme, setTheme] = useState(loadTheme);

  const refreshUser = async () => {
    if (!account) { setUser(null); setAuthChecked(true); return; }
    try { setUser(await account.get()); } catch { setUser(null); } finally { setAuthChecked(true); }
  };

  useEffect(() => { refreshUser(); }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', JSON.stringify(theme));
  }, [theme]);

  const logout = async () => {
    if (account) { try { await account.deleteSession({ sessionId: 'current' }); } catch {} }
    setUser(null);
  };

  if (!authChecked) return <div className="loading-screen">Loading Turbex...</div>;

  return (
    <Routes>
      <Route element={<Layout user={user} logout={logout} theme={theme} setTheme={setTheme} />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="auth" element={user ? <Navigate to="/docs" replace /> : <Auth refreshUser={refreshUser} />} />
        <Route element={<ProtectedRoute />}>
          <Route path="docs" element={<Documentation />} />
          <Route path="docs/:pageId" element={<Documentation />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
