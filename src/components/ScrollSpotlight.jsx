import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';

const NAVBAR_OFFSET = 76;

/**
 * Scroll-linked center-focus wrapper:
 * - Scales down to resting size (0.86) when entering from bottom or exiting at top.
 * - Smoothly hovers & expands (1.04) when centered in the viewport.
 * - Works symmetrically when scrolling down or upwards.
 */
export function ScrollFocusFrame({
  children,
  className = '',
  minScale = 0.86,
  maxScale = 1.04,
  onClick,
  asButton = false,
  ariaLabel,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [centered, setCentered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    mass: 0.45,
  });

  const scale = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    prefersReduced ? [1, 1, 1, 1, 1] : [minScale, 0.94, maxScale, 0.94, minScale]
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.18, 0.5, 0.82, 1],
    prefersReduced ? [1, 1, 1, 1, 1] : [0.5, 0.88, 1, 0.88, 0.5]
  );

  const y = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    prefersReduced ? [0, 0, 0] : [18, -4, 18]
  );

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (val) => {
      setCentered(val > 0.34 && val < 0.66);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const sharedClass = `relative mx-auto w-full will-change-transform transition-shadow duration-300 ${
    centered
      ? 'shadow-[0_30px_80px_rgba(217,119,6,0.22)] ring-2 ring-accent/55'
      : 'shadow-card'
  } ${className}`;

  if (asButton) {
    return (
      <div ref={ref} className="py-3 md:py-5">
        <motion.button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          style={{ scale, opacity, y }}
          className={`block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${sharedClass}`}
        >
          {children}
        </motion.button>
      </div>
    );
  }

  return (
    <div ref={ref} className="py-3 md:py-5">
      <motion.div style={{ scale, opacity, y }} onClick={onClick} className={sharedClass}>
        {children}
      </motion.div>
    </div>
  );
}

function formatSec(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Single reel cinema-stage card:
 * - Left: Unobstructed exact-ratio video frame sized below fixed navbar.
 * - Right (on md+): Full details, timecode progress, audio & prev/next reel step controls.
 */
function ScrollReelItem({
  reel,
  index,
  totalCount,
  isActive,
  isNearActive,
  soundEnabled,
  autoplayBlocked,
  onToggleSound,
  onClearBlocked,
  onNavigate,
  registerRef,
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [manualPaused, setManualPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    mass: 0.45,
  });

  const scale = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    prefersReduced ? [1, 1, 1, 1, 1] : [0.87, 0.95, 1.02, 0.95, 0.87]
  );
  const opacity = useTransform(
    smoothProgress,
    [0, 0.2, 0.5, 0.8, 1],
    prefersReduced ? [1, 1, 1, 1, 1] : [0.46, 0.85, 1, 0.85, 0.46]
  );

  useEffect(() => {
    registerRef(reel.id, containerRef.current);
    return () => registerRef(reel.id, null);
  }, [reel.id, registerRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!isActive) {
      video.muted = true;
      video.pause();
      setManualPaused(false);
      return;
    }

    if (manualPaused) {
      video.muted = true;
      video.pause();
      return;
    }

    video.muted = !soundEnabled;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        video.muted = true;
        video.play().catch(() => {});
        onClearBlocked(true);
      });
    }
  }, [isActive, soundEnabled, manualPaused, onClearBlocked]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setCurrentTime(video.currentTime);
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (autoplayBlocked) {
      onClearBlocked(false);
      video.muted = false;
      video.play().catch(() => {});
      setManualPaused(false);
      return;
    }
    if (video.paused) {
      setManualPaused(false);
      video.muted = !soundEnabled;
      video.play().catch(() => {});
    } else {
      setManualPaused(true);
      video.muted = true;
      video.pause();
    }
  };

  const isPortrait = !reel.aspectRatio || reel.aspectRatio === '9 / 16' || reel.aspectRatio === '4 / 5';
  const ratioValue = reel.aspectRatio === '4 / 5' ? 0.8 : reel.aspectRatio === '16 / 9' ? 16 / 9 : 9 / 16;

  // Height-locked exact ratio so 100% of frame sits cleanly below fixed navbar on any viewport
  const videoWidthStyle = isPortrait
    ? `min(78vw, calc(70vh * ${ratioValue}), 380px)`
    : `min(88vw, calc(56vh * ${ratioValue}), 680px)`;

  return (
    <div ref={containerRef} className="scroll-mt-24 py-4 md:py-6">
      <motion.article
        style={{ scale, opacity }}
        className={`mx-auto w-full max-w-[780px] overflow-hidden rounded-3xl border bg-ink/95 text-paper backdrop-blur-xl will-change-transform transition-shadow duration-300 ${
          isActive
            ? 'border-accent/75 shadow-[0_30px_90px_rgba(217,119,6,0.28)] ring-2 ring-accent/55'
            : 'border-ink/20 shadow-card dark:border-paper/15'
        }`}
      >
        <div className="flex flex-col md:flex-row">
          {/* Exact-Ratio Full-Frame Video */}
          <div
            className="relative mx-auto shrink-0 cursor-pointer overflow-hidden bg-black md:mx-0"
            style={{
              width: videoWidthStyle,
              aspectRatio: reel.aspectRatio || '9 / 16',
            }}
            onClick={handleTogglePlay}
          >
            <video
              ref={videoRef}
              src={reel.media}
              poster={reel.thumbnail}
              loop
              playsInline
              preload={isActive ? 'auto' : isNearActive ? 'metadata' : 'none'}
              onTimeUpdate={handleTimeUpdate}
              className="h-full w-full object-contain"
            />

            {/* Minimal Center Play Overlay only when paused */}
            {isActive && manualPaused && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/30">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/75 text-white ring-2 ring-accent/75 backdrop-blur-md">
                  <svg className="ml-1 h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </span>
              </div>
            )}

            {/* Slim Bottom Progress Bar */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/15">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Editorial Inspector & Controls Panel */}
          <div className="flex flex-1 flex-col justify-between gap-5 p-5 md:p-7">
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/85">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive && !manualPaused ? 'animate-pulse bg-emerald-400' : 'bg-white/35'
                    }`}
                  />
                  {isActive && !manualPaused ? 'Playing Now' : manualPaused ? 'Paused' : 'Queued'}
                </span>
                <span className="font-display text-xs font-bold tracking-[0.16em] text-amber-300">
                  {String(index + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
                </span>
              </div>

              <span className="inline-block rounded-full bg-accent/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                {reel.category}
              </span>

              <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-paper md:text-[1.7rem]">
                {reel.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-paper/75">
                {reel.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-paper/75">
                  9:16 Vertical
                </span>
                {reel.duration && (
                  <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-paper/75">
                    {formatSec(currentTime)} / {reel.duration}
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-orange-500 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow transition hover:brightness-110"
                >
                  {isActive && !manualPaused ? 'Pause' : 'Play Reel'}
                </button>

                <button
                  type="button"
                  onClick={onToggleSound}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    soundEnabled && !autoplayBlocked && isActive
                      ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                      : 'border-white/20 bg-white/5 text-paper/80 hover:border-accent'
                  }`}
                  aria-label={soundEnabled && !autoplayBlocked ? 'Mute reel audio' : 'Unmute reel audio'}
                >
                  {soundEnabled && !autoplayBlocked && isActive ? 'Sound On' : autoplayBlocked ? 'Tap Audio' : 'Muted'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => onNavigate(index - 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-paper/80 transition hover:border-accent hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  &uarr; Prev Reel
                </button>
                <button
                  type="button"
                  disabled={index === totalCount - 1}
                  onClick={() => onNavigate(index + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-paper/80 transition hover:border-accent hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  Next Reel &darr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * One-by-one scroll-controlled Reel Feed:
 * - Accounts for fixed top navbar height so centered reels are never clipped at the top.
 * - Only the reel closest to usable viewport center plays.
 * - Moving to the next reel cuts audio & pauses the previous one immediately.
 */
export function ScrollReelFeed({ reels }) {
  const itemRefs = useRef(new Map());
  const [activeId, setActiveId] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const registerRef = useCallback((id, node) => {
    if (node) {
      itemRefs.current.set(id, node);
    } else {
      itemRefs.current.delete(id);
    }
  }, []);

  const scrollToIndex = useCallback(
    (targetIdx) => {
      const targetReel = reels[targetIdx];
      if (!targetReel) return;
      const node = itemRefs.current.get(targetReel.id);
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const usableCenter = NAVBAR_OFFSET + (window.innerHeight - NAVBAR_OFFSET) / 2;
      const nodeCenter = rect.top + rect.height / 2;
      window.scrollBy({ top: nodeCenter - usableCenter, behavior: 'smooth' });
    },
    [reels]
  );

  const updateActiveReel = useCallback(() => {
    const vh = window.innerHeight || 800;
    const usableCenter = NAVBAR_OFFSET + (vh - NAVBAR_OFFSET) / 2;
    let bestId = null;
    let bestDist = Infinity;

    itemRefs.current.forEach((node, id) => {
      const rect = node.getBoundingClientRect();
      const visibleTop = Math.max(NAVBAR_OFFSET * 0.5, rect.top);
      const visibleBottom = Math.min(vh, rect.bottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      const minRequired = Math.min(rect.height * 0.38, vh * 0.38);

      if (visibleHeight < minRequired) return;

      const itemCenter = rect.top + rect.height / 2;
      const dist = Math.abs(itemCenter - usableCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = id;
      }
    });

    setActiveId((prev) => (prev === bestId ? prev : bestId));
  }, []);

  useEffect(() => {
    let rafId = null;
    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateActiveReel();
      });
    };

    const t = window.setTimeout(updateActiveReel, 60);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.clearTimeout(t);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [updateActiveReel, reels]);

  useEffect(() => {
    if (!autoplayBlocked) return;
    const unlock = () => {
      setAutoplayBlocked(false);
      setSoundEnabled(true);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [autoplayBlocked]);

  const handleToggleSound = useCallback(() => {
    if (autoplayBlocked) {
      setAutoplayBlocked(false);
      setSoundEnabled(true);
      return;
    }
    setSoundEnabled((prev) => !prev);
  }, [autoplayBlocked]);

  const handleBlocked = useCallback((blocked) => {
    setAutoplayBlocked(blocked);
  }, []);

  const activeIndex = reels.findIndex((r) => r.id === activeId);

  return (
    <div className="space-y-4 md:space-y-6">
      {reels.map((reel, index) => {
        const isActive = activeId === reel.id;
        const isNearActive =
          activeIndex === -1
            ? index < 2
            : Math.abs(index - activeIndex) <= 1;

        return (
          <ScrollReelItem
            key={reel.id}
            reel={reel}
            index={index}
            totalCount={reels.length}
            isActive={isActive}
            isNearActive={isNearActive}
            soundEnabled={soundEnabled}
            autoplayBlocked={autoplayBlocked}
            onToggleSound={handleToggleSound}
            onClearBlocked={handleBlocked}
            onNavigate={scrollToIndex}
            registerRef={registerRef}
          />
        );
      })}
    </div>
  );
}
