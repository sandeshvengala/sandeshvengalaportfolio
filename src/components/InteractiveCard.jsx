import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useState } from 'react';

export default function InteractiveCard({
  children,
  className = '',
  glowColor = 'rgba(251,191,36,0.18)',
  glowSize = 240,
  tilt = true,
  ...motionProps
}) {
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: '50%', y: '50%', active: false });

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22 });

  const setPointerFromEvent = (clientX, clientY, target) => {
    const rect = target.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setPointer({ x: `${x}px`, y: `${y}px`, active: true });

    if (tilt && !prefersReduced && rect.width > 0 && rect.height > 0) {
      const normX = (x / rect.width - 0.5) * 2;
      const normY = (y / rect.height - 0.5) * 2;
      rawRotateY.set(normX * 4);
      rawRotateX.set(-normY * 4);
    }
  };

  const handleMouseMove = (event) => {
    setPointerFromEvent(event.clientX, event.clientY, event.currentTarget);
  };

  const handleTouchMove = (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    setPointerFromEvent(touch.clientX, touch.clientY, event.currentTarget);
  };

  const resetPointer = () => {
    setPointer((prev) => ({ ...prev, active: false }));
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPointer}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onTouchEnd={resetPointer}
      whileHover={prefersReduced ? undefined : { y: -5, scale: 1.012 }}
      whileTap={prefersReduced ? undefined : { scale: 0.992 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`group relative overflow-hidden will-change-transform ${className}`}
      style={{
        transformPerspective: 1000,
        rotateX: tilt && !prefersReduced ? rotateX : 0,
        rotateY: tilt && !prefersReduced ? rotateY : 0,
        backgroundImage: pointer.active
          ? `radial-gradient(${glowSize}px circle at ${pointer.x} ${pointer.y}, ${glowColor}, transparent 58%)`
          : undefined,
      }}
      {...motionProps}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100 bg-gradient-to-br from-white/25 via-transparent to-accent/10 dark:from-paper/10 dark:to-accent/10" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
