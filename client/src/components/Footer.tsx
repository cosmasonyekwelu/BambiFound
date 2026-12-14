import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

type FooterLink = { label: string; href: string; route?: boolean };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Explore', href: '/#explore' },
      { label: 'How It Works', href: '/#how-it-works' },
      { label: 'Startups', href: '/#startups' },
      { label: 'Opportunities', href: '/dashboard', route: true },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log In', href: '/auth/login', route: true },
      { label: 'Create Account', href: '/auth/register', route: true },
      { label: 'Founder Onboarding', href: '/onboarding', route: true },
    ],
  },
  {
    title: 'Company',
    // TODO: point these at real pages once About / Contact / legal pages exist.
    links: [
      { label: 'About', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
];

const linkClass =
  'inline-flex min-h-11 min-w-11 items-center text-[15px] text-ink-2 transition-colors duration-150 hover:text-ink sm:min-h-9 sm:min-w-0';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-rule bg-paper">
      <div className="bf-container grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-12">
        <div className="col-span-2 md:col-span-6">
          <Link to="/" aria-label="BambiFound home" className="inline-flex h-11 items-center">
            <Logo />
          </Link>
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink-2">
            Connecting founders, early-stage startups, and technical or domain talent.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <h2 className="text-[13px] font-semibold text-ink">{col.title}</h2>
            <ul className="mt-3">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.route ? (
                    <Link to={l.href} className={linkClass}>{l.label}</Link>
                  ) : (
                    <a href={l.href} className={linkClass}>{l.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="bf-container border-t border-rule py-6 text-[14px] text-ink-3">
        © 2026 BambiFound
      </div>
    </footer>
  );
};
