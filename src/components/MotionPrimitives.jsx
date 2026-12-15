import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

export const MOTION_EASE = [0.22, 1, 0.36, 1];

/**
 * Top viewport scroll-progress beam with spring smoothing.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-yellow-400 via-accent to-mint shadow-[0_0_12px_rgba(217,119,6,0.55)]"
    />
  );
}

/**
 * Ambient animated studio backdrop (aurora orbs, subtle architectural grid, film grain).
 */
export function MotionStage() {
  const prefersReduced = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="studio-grid absolute inset-0 opacity-60" />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 36, -18, 0],
                y: [0, -28, 18, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-accent/15 blur-3xl dark:bg-accent/20"
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -40, 22, 0],
                y: [0, 32, -24, 0],
                scale: [1, 0.94, 1.08, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-mint/15 blur-3xl dark:bg-mint/20"
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 24, -24, 0],
                y: [0, -20, 20, 0],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl"
      />
      <div className="film-grain absolute inset-0 opacity-60" />
    </div>
  );
}

/**
 * Masked upward kinetic reveal for headings and callouts.
 */
export function RevealMask({ children, delay = 0, className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, delay, ease: MOTION_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth continuous marquee ribbon for disciplines, tools, and visual badges.
 */
export function VelocityMarquee({
  items,
  direction = 'left',
  duration = 28,
  className = '',
  itemClassName = '',
}) {
  const prefersReduced = useReducedMotion();
  const track = [...items, ...items];

  return (
    <div className={`marquee-mask overflow-hidden select-none ${className}`}>
      <motion.div
        className="flex w-max items-center gap-6"
        animate={
          prefersReduced
            ? undefined
            : {
                x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
              }
        }
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className={`flex shrink-0 items-center gap-6 ${itemClassName}`}>
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked vertical parallax media container.
 */
export function ParallaxFrame({ children, className = '', offset = 36 }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Pointer-attracted magnetic wrapper for primary buttons and action pills.
 */
export function MagneticWrap({ children, className = '', strength = 0.24 }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setCoords({ x: dx * strength, y: dy * strength });
  };

  const reset = () => setCoords({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: coords.x, y: coords.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.5 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
