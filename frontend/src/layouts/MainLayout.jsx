import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Menu, ShieldCheck, User, X } from 'lucide-react';
import brandLogo from '../assets/parksmart-logo.png';
import { useAuth } from '../context/AuthContext';

const appName = import.meta.env.VITE_APP_NAME?.trim() || 'ParkSmart';

function MainLayout() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'bg-brand-50 text-brand-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const navItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/locations', label: 'Locations' },
    ...(isAuthenticated ? [{ to: '/bookings', label: 'My Bookings' }] : []),
    ...(isAdmin
      ? [
          { to: '/admin/dashboard', label: 'Dashboard' },
          { to: '/admin/locations', label: 'Admin' },
          { to: '/admin/bookings', label: 'Verify QR' },
        ]
      : []),
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50/80 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 p-1 ring-1 ring-brand-100">
              <img
                src={brandLogo}
                alt={`${appName} logo`}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="font-display block text-lg font-bold tracking-tight text-slate-900">
                {appName}
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-wider text-slate-400 sm:block">
                Smart Parking
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <div className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 sm:flex">
                  {isAdmin ? (
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-600" />
                  ) : (
                    <User className="h-3.5 w-3.5 text-slate-500" />
                  )}
                  <span>{user.name}</span>
                  <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-500 ring-1 ring-slate-200">
                    {user.role}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white shadow-xs transition hover:bg-brand-700"
                >
                  Register
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:px-6">
          <span className="font-medium text-slate-600">
            {appName} &mdash; Smart Parking Management System
          </span>
          <span>Live Demo Mode &middot; Software-Only Platform</span>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;
