import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroAvatar from '../components/HeroAvatar';
import {
  MOTION_EASE,
  MagneticWrap,
  VelocityMarquee,
} from '../components/MotionPrimitives';
import { socialLinks } from '../data/siteContent';

const highlightStats = [
  { value: '2+', label: 'Years Editing' },
  { value: '200+', label: 'Graphic Designs' },
  { value: '150+', label: 'Photoshoots' },
  { value: 'India', label: 'Based In' },
];

const rotatingRoles = [
  'Graphic Designer',
  'Video Editor',
  'Photo Editor',
  'Videography',
  'Social Media Editor',
  'Content Creator',
  'Community Builder',
];

const longestRole = rotatingRoles.reduce((longest, current) =>
  current.length > longest.length ? current : longest
);

const disciplineTickerTop = [
  'BRAND IDENTITY',
  'CINEMATIC REELS',
  'COLOR GRADING',
  'POSTER CAMPAIGNS',
  'PHOTO RETOUCHING',
  'FULL-STACK WEB',
];

const disciplineTickerBottom = [
  'PREMIERE PRO',
  'AFTER EFFECTS',
  'PHOTOSHOP',
  'LIGHTROOM',
  'REACT & TAILWIND',
  'SANDESH VISUALS',
];

export default function Home() {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const rotatingIdentity = ['Vengala', 'Visuals'];
  const [identityIndex, setIdentityIndex] = useState(0);
  const [typedIdentity, setTypedIdentity] = useState('');
  const [isDeletingIdentity, setIsDeletingIdentity] = useState(false);

  useEffect(() => {
    const current = rotatingIdentity[identityIndex];
    const speed = isDeletingIdentity ? 45 : 90;
    let timer;

    if (!isDeletingIdentity && typedIdentity === current) {
      timer = setTimeout(() => setIsDeletingIdentity(true), 1200);
    } else if (isDeletingIdentity && typedIdentity === '') {
      timer = setTimeout(() => {
        setIsDeletingIdentity(false);
        setIdentityIndex((prev) => (prev + 1) % rotatingIdentity.length);
      }, 250);
    } else {
      timer = setTimeout(() => {
        const next = typedIdentity.length + (isDeletingIdentity ? -1 : 1);
        setTypedIdentity(current.slice(0, next));
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [typedIdentity, isDeletingIdentity, identityIndex]);

  useEffect(() => {
    const currentRole = rotatingRoles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 85;
    let timer;

    if (!isDeleting && typedText === currentRole) {
      timer = window.setTimeout(() => setIsDeleting(true), 900);
    } else if (isDeleting && typedText.length === 0) {
      timer = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
      }, 220);
    } else {
      timer = window.setTimeout(() => {
        const nextLength = typedText.length + (isDeleting ? -1 : 1);
        setTypedText(currentRole.slice(0, nextLength));
      }, typingSpeed);
    }

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <>
      {/* KINETIC HERO STAGE */}
      <section className="relative overflow-hidden pb-12 pt-6 md:pb-20 md:pt-10">
        <div className="mesh-bg" aria-hidden="true" />
        <div className="heritage-pattern" aria-hidden="true" />

        <div className="mx-auto grid w-[min(1120px,92vw)] items-center gap-12 pb-10 pt-4 md:grid-cols-[1.15fr_0.85fr] md:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: MOTION_EASE }}
          >
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-accent/35 bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to Work
            </div>

            <h1 className="font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl md:text-7xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                Sandesh
              </span>{' '}
              <span className="relative inline-block min-w-[8ch]">
                <span className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 bg-clip-text text-transparent">
                  {typedIdentity}
                </span>
                <span className="ml-1 inline-block h-[0.85em] w-[3px] animate-pulse bg-yellow-400 align-middle" />
              </span>
            </h1>

            <div className="mt-5 text-sm font-semibold tracking-[0.04em] text-ink/70 dark:text-paper/75 md:text-base">
              <span className="relative inline-flex h-7 items-center align-middle text-accent md:h-8">
                <span className="invisible whitespace-nowrap">{longestRole}</span>
                <span className="absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap">
                  {typedText}
                  <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-accent align-middle" />
                </span>
              </span>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 dark:text-paper/80 md:text-lg">
              I am a professional visual creator with 2+ years of hands-on experience in photo editing, video editing,
              photography, videography, and graphic design. At{' '}
              <strong className="text-ink dark:text-paper">Sandesh Visuals</strong>, I work with companies, brands, and
              direct clients to turn raw footage, photographs, and ideas into polished visual stories for business and
              social media.
            </p>

            {/* Building Brands */}
            <div className="mt-8">
              <p className="mb-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink/60 dark:text-paper/60">
                Building Brands
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://instagram.com/sandeshvisuals"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3.5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-card dark:border-paper/10 dark:bg-ink/45"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink p-1.5 ring-1 ring-accent/30 transition-transform duration-300 group-hover:scale-105">
                    <img
                      src="/assets/logos/sandeshvisuals.png"
                      alt="Sandesh Visuals"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div>
                    <p className="font-semibold text-ink dark:text-paper">Sandesh Visuals</p>
                    <p className="text-xs text-ink/60 dark:text-paper/60">Photography • Videography • Design</p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/the_studentspot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3.5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-card dark:border-paper/10 dark:bg-ink/45"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink p-1.5 ring-1 ring-accent/30 transition-transform duration-300 group-hover:scale-105">
                    <img
                      src="/assets/logos/thestudentspot.png"
                      alt="The Student Spot"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div>
                    <p className="font-semibold text-ink dark:text-paper">The Student Spot</p>
                    <p className="text-xs text-ink/60 dark:text-paper/60">Student-to-Founder Ecosystem</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Magnetic CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticWrap>
                <Link
                  to="/projects"
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-orange-500 px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_12px_28px_rgba(217,119,6,0.28)] transition hover:scale-[1.03]"
                >
                  Explore Works
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </MagneticWrap>
              <MagneticWrap>
                <Link
                  to="/about"
                  className="inline-flex items-center rounded-full border border-ink/25 bg-white/60 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink backdrop-blur-sm transition hover:border-accent hover:text-accent dark:border-paper/25 dark:bg-ink/40 dark:text-paper/85 dark:hover:text-accent"
                >
                  Know More
                </Link>
              </MagneticWrap>
              <MagneticWrap>
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/80 transition hover:border-mint hover:text-mint dark:border-paper/20 dark:text-paper/80"
                >
                  Get In Touch
                </Link>
              </MagneticWrap>
            </div>

            {/* Stats + Socials */}
            <div className="mt-9 flex flex-wrap gap-6">
              {highlightStats.map((item, idx) => (
                <motion.article
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.18 + idx * 0.06 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/15 bg-white/80 shadow-sm dark:border-paper/20 dark:bg-ink/45">
                    {item.label === 'Graphic Designs' && (
                      <svg className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="13.5" cy="6.5" r="2.5" />
                        <circle cx="19" cy="13" r="2" />
                        <circle cx="6" cy="12" r="2" />
                        <circle cx="10" cy="18" r="2" />
                        <path d="M16 21a7 7 0 1 0 0-14h-1" />
                      </svg>
                    )}
                    {item.label === 'Years Editing' && (
                      <svg className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L8 18l-4 1 1-4Z" />
                      </svg>
                    )}
                    {item.label === 'Photoshoots' && (
                      <svg className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                        <circle cx="12" cy="13" r="3" />
                      </svg>
                    )}
                    {item.label === 'Based In' && (
                      <svg className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-ink dark:text-paper">{item.value}</p>
                    <p className="text-xs text-ink/60 dark:text-paper/60">{item.label}</p>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60 dark:text-paper/65">
                Find Me
              </span>
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/15 bg-white/75 text-ink/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent dark:border-paper/20 dark:bg-ink/40 dark:text-paper/75 dark:hover:text-accent"
                  title={item.label}
                >
                  {item.label === 'LinkedIn' && (
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
                    </svg>
                  )}
                  {item.label === 'Instagram' && (
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </motion.div>

          {/* ORBITAL AVATAR STAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: MOTION_EASE }}
            className="relative flex justify-center md:justify-end"
          >
            <div className="relative flex h-80 w-80 items-center justify-center sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]">
              <div className="absolute inset-4 overflow-hidden rounded-full opacity-25 blur-sm dark:opacity-35">
                <img
                  src="/assets/images/showcase/hero-studio-backdrop.jpg"
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent/25 via-transparent to-mint/25 blur-3xl" />

              <motion.div
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-1 rounded-full border border-dashed border-accent/40"
              />
              <motion.div
                animate={prefersReduced ? undefined : { rotate: -360 }}
                transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-3 rounded-full border border-mint/25"
              />

              <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white/25 bg-ink shadow-[0_28px_70px_rgba(13,17,23,0.38)] ring-2 ring-accent/35 sm:h-72 sm:w-72 lg:h-[340px] lg:w-[340px]">
                <HeroAvatar
                  profile="/assets/images/designer-profile.jpg"
                  logo="/assets/logos/sandeshvisuals.png"
                />
              </div>

              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-2 top-8 rounded-2xl border border-ink/10 bg-white/90 px-3.5 py-2 shadow-card backdrop-blur-md dark:border-paper/15 dark:bg-ink/85"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">Studio Output</p>
                <p className="font-display text-sm font-bold text-ink dark:text-paper">1,000+ Deliverables</p>
              </motion.div>

              <motion.div
                animate={prefersReduced ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute -right-2 bottom-10 rounded-2xl border border-ink/10 bg-white/90 px-3.5 py-2 shadow-card backdrop-blur-md dark:border-paper/15 dark:bg-ink/85"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-mint">Hover / Tap Avatar</p>
                <p className="font-display text-sm font-bold text-ink dark:text-paper">Sandesh Visuals 3D</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* KINETIC DISCIPLINE MARQUEE STRIP */}
      <section className="border-y border-ink/10 bg-white/60 py-5 backdrop-blur-md dark:border-paper/10 dark:bg-ink/40">
        <VelocityMarquee
          items={disciplineTickerTop}
          direction="left"
          duration={26}
          itemClassName="font-display text-sm font-bold uppercase tracking-[0.22em] text-ink/80 dark:text-paper/85 md:text-base"
        />
        <VelocityMarquee
          items={disciplineTickerBottom}
          direction="right"
          duration={32}
          className="mt-2.5"
          itemClassName="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55 dark:text-paper/55"
        />
      </section>
    </>
  );
}
