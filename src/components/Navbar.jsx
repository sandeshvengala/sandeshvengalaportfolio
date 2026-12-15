import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Resume', to: '/resume' },
  { label: 'Works', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-ink/15 bg-paper/85 shadow-[0_10px_30px_rgba(13,17,23,0.08)] backdrop-blur-2xl dark:border-paper/15 dark:bg-ink/85 dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
          : 'border-ink/10 bg-paper/65 backdrop-blur-xl dark:border-paper/10 dark:bg-ink/65'
      }`}
    >
      <nav className="mx-auto flex w-[min(1120px,92vw)] items-center justify-between py-3">
        <Link to="/" className="group flex items-center gap-3">
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-ink p-1 shadow-sm ring-1 ring-accent/40 transition-transform duration-300 group-hover:scale-105 group-hover:ring-accent">
            <img
              src="/assets/logos/sandeshvisuals.png"
              alt="Sandesh Visuals"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink dark:text-paper">
              Sandesh
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
              Visuals
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-full border border-ink/10 bg-white/75 p-1.5 shadow-sm backdrop-blur-md dark:border-paper/10 dark:bg-ink/50 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.to === '/'
                ? pathname === '/'
                : pathname === item.to || pathname.startsWith(`${item.to}/`);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'text-white dark:text-ink'
                    : 'text-ink/75 hover:text-accent dark:text-paper/75 dark:hover:text-accent'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-accent to-orange-500 shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 bg-white/75 transition hover:border-accent hover:text-accent dark:border-paper/20 dark:bg-ink/45 md:hidden"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span className="relative h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  mobileOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  mobileOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>

          <motion.button
            whileTap={{ scale: 0.9, rotate: 15 }}
            onClick={() => setDarkMode((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 bg-white/75 transition hover:border-accent hover:text-accent dark:border-paper/20 dark:bg-ink/45"
            type="button"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20.2 15.4A8.8 8.8 0 1 1 8.6 3.8a7.4 7.4 0 1 0 11.6 11.6Z" />
              </svg>
            )}
          </motion.button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-ink/10 bg-paper/95 shadow-lg backdrop-blur-md dark:border-paper/10 dark:bg-ink/95 md:hidden"
          >
            <motion.div
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mx-auto flex w-[min(1120px,92vw)] flex-col gap-1 py-4"
            >
              <p className="px-1 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Navigation</p>
              {navItems.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ y: -6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.16, delay: index * 0.03 }}
                >
                  <NavLink
                    to={item.to}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-lg px-2 py-3 text-[15px] font-semibold uppercase tracking-[0.14em] transition ${
                        isActive
                          ? 'text-accent'
                          : 'text-ink/85 hover:text-accent dark:text-paper/85'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-accent/60">/</span>
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
