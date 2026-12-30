import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PRIMARY_NAV_GROUPS } from '../../data/sitemap';


export function Header() {
  const { pathname } = useLocation();
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-slate-200/90 border-t-2 border-t-gold-400 bg-white/95 shadow-xs backdrop-blur supports-[backdrop-filter]:bg-white/90"
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-3 rounded-lg py-1 pr-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.png?v=2`}
            alt="DD Golden Logo"
            className="h-11 w-11 shrink-0 rounded-lg object-contain ring-1 ring-slate-200/80 transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transition-none"
          />

          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight text-navy-950 sm:text-base">
              DD&apos;s Group of Companies
            </span>
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-600 sm:block">
              Business Ecosystem
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV_GROUPS.map((group) => {
            const isOpen = openGroup === group.id;
            const isActive = group.items.some((item) => pathname === item.to);
            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenGroup(group.id)}
                onMouseLeave={() => setOpenGroup((current) => (current === group.id ? null : current))}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenGroup(isOpen ? null : group.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
                    isActive || isOpen
                      ? 'bg-navy-950/5 text-navy-950'
                      : 'text-slate-700 hover:bg-slate-100/80 hover:text-navy-950'
                  }`}
                >
                  <span>{group.label}</span>
                  <svg
                    className={`h-4 w-4 text-slate-500 transition-transform duration-200 motion-reduce:transition-none ${
                      isOpen ? 'rotate-180 text-accent-600' : ''
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    aria-label={`${group.label} submenu`}
                    className="absolute left-0 top-full z-50 mt-1.5 w-84 rounded-xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-navy-950/5"
                  >
                    <ul className="grid gap-1">
                      {group.items.map((item) => {
                        const itemActive = pathname === item.to;
                        return (
                          <li key={item.to} role="none">
                            <Link
                              role="menuitem"
                              to={item.to}
                              className={`block rounded-lg border-l-2 px-3 py-2.5 transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy-900 ${
                                itemActive
                                  ? 'border-l-gold-400 bg-slate-50 text-navy-950'
                                  : 'border-l-transparent hover:border-l-gold-400/70 hover:bg-slate-50'
                              }`}
                            >
                              <div className="text-sm font-semibold text-navy-950">
                                {item.label}
                              </div>
                              <div className="mt-0.5 text-xs text-slate-600">{item.description}</div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}

          <Link
            to="/news"
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 ${
              pathname === '/news'
                ? 'bg-navy-950/5 text-navy-950'
                : 'text-slate-700 hover:bg-slate-100/80 hover:text-navy-950'
            }`}
          >
            News
          </Link>

          <Link
            to="/contact"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg bg-navy-950 px-4 py-2 text-sm font-semibold text-white shadow-xs ring-1 ring-gold-400/30 transition-colors duration-200 motion-reduce:transition-none hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
          >
            <span>Contact Us</span>
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900 lg:hidden"
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <ul className="divide-y divide-slate-100">
            {PRIMARY_NAV_GROUPS.map((group) => {
              const expanded = mobileExpanded === group.id;
              return (
                <li key={group.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : group.id)}
                    className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-navy-950 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                  >
                    <span>{group.label}</span>
                    <svg
                      className={`h-4 w-4 text-slate-500 transition-transform duration-200 motion-reduce:transition-none ${
                        expanded ? 'rotate-180 text-accent-600' : ''
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  {expanded && (
                    <ul className="mt-1 space-y-1 border-l-2 border-gold-400/50 pl-3 pb-2 ml-3">
                      {group.items.map((item) => (
                        <li key={item.to}>
                          <Link
                            to={item.to}
                            className="flex min-h-10 items-center rounded-md px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-navy-950"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
            <li className="py-1.5">
              <Link
                to="/news"
                className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-semibold text-navy-950 hover:bg-slate-50"
              >
                News & Updates
              </Link>
            </li>
            <li className="pt-3">
              <Link
                to="/contact"
                className="flex min-h-11 w-full items-center justify-center rounded-lg bg-navy-950 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-navy-800"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
