import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

function StaggeredBgVideo({ video, index }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    const timer = window.setTimeout(() => {
      el.play().catch(() => {});
    }, index * 90);
    return () => window.clearTimeout(timer);
  }, [index]);

  return (
    <video
      ref={ref}
      src={video.media}
      poster={video.thumbnail}
      loop
      muted
      playsInline
      preload="metadata"
      className="h-full w-full object-cover"
    />
  );
}

/**
 * Full-viewport muted ambient mosaic showing all edited videos playing softly in the background.
 * Staggers playback start to keep browser decoding smooth while foreground reel takes audio focus.
 */
export default function AmbientVideoWall({ videos }) {
  const prefersReduced = useReducedMotion();

  if (!videos?.length) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <div className="grid h-full w-full grid-cols-3 gap-2 p-2 opacity-55 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
        {videos.map((video, index) => (
          <div
            key={`bg-${video.id}`}
            className="relative overflow-hidden rounded-xl bg-black"
            style={{ aspectRatio: video.aspectRatio || '9 / 16' }}
          >
            {prefersReduced ? (
              <img
                src={video.thumbnail}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <StaggeredBgVideo video={video} index={index} />
            )}
          </div>
        ))}
      </div>

      {/* Balanced radial vignette: lets background videos shine while keeping foreground crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-paper/75 via-paper/55 to-paper/80 backdrop-blur-[1px] dark:from-ink/75 dark:via-ink/52 dark:to-ink/82" />
    </div>
  );
}
