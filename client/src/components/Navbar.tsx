import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Logo } from './Logo';
import { CloseIcon, MenuIcon } from './icons';

// Section anchors are plain hrefs so they work before JS loads and from any page.
const NAV_LINKS: { label: string; href: string; route?: boolean }[] = [
  { label: 'Explore', href: '/#explore' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Startups', href: '/#startups' },
  { label: 'Opportunities', href: '/dashboard', route: true },
];

const navLinkBase =
  'h-11 items-center rounded-md px-3 text-[15px] font-medium text-ink-2 transition-colors duration-150 hover:bg-paper-2 hover:text-ink';
const navLinkClass = `inline-flex ${navLinkBase}`;

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate('/');
  };

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/95">
      <div className="bf-container flex h-16 items-center gap-3 sm:gap-6">
        <Link to="/" aria-label="BambiFound home" className="-ml-1 inline-flex h-11 shrink-0 items-center rounded-md px-1" onClick={close}>
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                {l.route ? (
                  <Link to={l.href} className={navLinkClass}>{l.label}</Link>
                ) : (
                  <a href={l.href} className={navLinkClass}>{l.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className={`hidden max-w-[14rem] truncate sm:inline-flex ${navLinkBase}`}>
                {user?.fullName || user?.email}
              </Link>
              <button type="button" onClick={handleLogout} className="bf-btn bf-btn-secondary hidden h-11 px-4 text-[15px] sm:inline-flex">
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className={`hidden sm:inline-flex ${navLinkBase}`}>
                Log In
              </Link>
              <Link to="/auth/register" className="bf-btn bf-btn-primary h-11 px-3.5 text-[14px] sm:px-4 sm:text-[15px]">
                Get Started
              </Link>
            </>
          )}

          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink transition-colors duration-150 hover:bg-paper-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-rule bg-paper md:hidden">
        <nav aria-label="Mobile" className="bf-container pb-6 pt-2">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="border-b border-rule">
                {l.route ? (
                  <Link to={l.href} onClick={close} className="flex h-14 items-center text-[17px] font-medium text-ink">
                    {l.label}
                  </Link>
                ) : (
                  <a href={l.href} onClick={close} className="flex h-14 items-center text-[17px] font-medium text-ink">
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={close} className="bf-btn bf-btn-secondary h-12">Dashboard</Link>
                <button type="button" onClick={handleLogout} className="bf-btn bf-btn-primary h-12">Log Out</button>
              </>
            ) : (
              <>
                <Link to="/auth/login" onClick={close} className="bf-btn bf-btn-secondary h-12">Log In</Link>
                <Link to="/auth/register" onClick={close} className="bf-btn bf-btn-primary h-12">Get Started</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};
