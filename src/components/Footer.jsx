import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { contactEmail, socialLinks } from '../data/siteContent';

const footerRoutes = [
  { label: 'Works', to: '/projects' },
  { label: 'Graphic Design', to: '/projects/graphic-designing' },
  { label: 'Web Projects', to: '/projects/web-projects' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-ink/10 bg-white/80 py-14 backdrop-blur-xl dark:border-paper/10 dark:bg-ink/75">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="mx-auto flex w-[min(1120px,92vw)] flex-col gap-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Sandesh Visuals Studio
            </p>
            <p className="font-display text-3xl font-bold leading-tight md:text-4xl">
              Let&apos;s turn raw frames into{' '}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                high-impact stories.
              </span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70 dark:text-paper/70">
              Available for brand campaigns, social media reels, commercial photography, graphic design systems, and web experiences.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-orange-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-card transition hover:scale-105"
            >
              Start a Project
            </Link>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center rounded-full border border-ink/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:border-accent hover:text-accent dark:border-paper/20 dark:text-paper"
            >
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-6 dark:border-paper/10">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink/70 dark:text-paper/70">
            {footerRoutes.map((route) => (
              <Link key={route.to} to={route.to} className="transition hover:text-accent">
                {route.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.14em]">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                className="rounded-full border border-ink/15 px-3.5 py-1.5 transition hover:border-accent hover:text-accent dark:border-paper/15"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.label}
              </a>
            ))}
            <span className="text-ink/55 dark:text-paper/55">© 2026 Sandesh Vengala</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
