import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AmbientVideoWall from '../components/AmbientVideoWall';
import BackButton from '../components/BackButton';
import InteractiveCard from '../components/InteractiveCard';
import { RevealMask } from '../components/MotionPrimitives';
import ProjectCard from '../components/ProjectCard';
import { ScrollReelFeed } from '../components/ScrollSpotlight';
import { creativeMediaProjects, editedVideos } from '../data/creativeMedia';
import { projects } from '../data/projects';
import { webProjects } from '../data/webProjects';

function VideoSpotlightModal({ video, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  if (!video) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4 backdrop-blur-xl md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="flex w-full max-w-3xl flex-col items-center"
      >
        <div className="mb-3 flex w-full items-center justify-between gap-4 text-paper">
          <div>
            <p className="font-display text-lg font-bold">{video.title}</p>
            <p className="text-xs text-amber-300">
              {video.category} • {video.duration}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-paper/25 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition hover:border-accent hover:bg-accent"
          >
            Close
          </button>
        </div>

        <div className="flex w-full items-center justify-center gap-3">
          <button
            type="button"
            onClick={onPrev}
            className="rounded-full border border-paper/25 px-3.5 py-2 text-xl text-paper transition hover:border-accent hover:bg-accent/20"
            aria-label="Previous video"
          >
            &larr;
          </button>
          <div
            className="overflow-hidden rounded-3xl border border-accent/40 bg-black shadow-2xl"
            style={{
              width: 'min(82vw, calc(76vh * 9 / 16), 430px)',
              aspectRatio: video.aspectRatio || '9 / 16',
            }}
          >
            <video
              key={video.id}
              src={video.media}
              poster={video.thumbnail}
              autoPlay
              controls
              playsInline
              className="h-full w-full object-contain"
            />
          </div>
          <button
            type="button"
            onClick={onNext}
            className="rounded-full border border-paper/25 px-3.5 py-2 text-xl text-paper transition hover:border-accent hover:bg-accent/20"
            aria-label="Next video"
          >
            &rarr;
          </button>
        </div>

        {video.description && (
          <p className="mt-3 max-w-lg text-center text-xs text-paper/75 md:text-sm">{video.description}</p>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('focus');
  const [modalIndex, setModalIndex] = useState(null);

  const videoCategories = useMemo(
    () => ['All', ...new Set(editedVideos.map((v) => v.category))],
    []
  );

  const filteredVideos = useMemo(
    () =>
      activeCategory === 'All'
        ? editedVideos
        : editedVideos.filter((v) => v.category === activeCategory),
    [activeCategory]
  );

  return (
    <div className="relative min-h-screen">
      {/* Live ambient video mosaic playing muted in the background */}
      <AmbientVideoWall videos={editedVideos} />

      <section className="relative z-10 mx-auto w-[min(1120px,92vw)] py-5 md:py-7">
        {/* Compact Above-the-Fold Studio Header & Controls */}
        <div className="mb-4 rounded-3xl border border-ink/10 bg-white/80 p-4 shadow-card backdrop-blur-xl dark:border-paper/15 dark:bg-ink/75 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <BackButton />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                  Edited Video Reels • {editedVideos.length} Productions
                </p>
                <h1 className="font-display text-2xl font-bold leading-tight md:text-3xl">
                  Video Works
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/projects/graphic-designing"
                className="rounded-full border border-ink/15 bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition hover:border-accent hover:text-accent dark:border-paper/15 dark:bg-ink/65"
              >
                Graphic Designing ({creativeMediaProjects.length})
              </Link>
              <Link
                to="/projects/web-projects"
                className="rounded-full border border-ink/15 bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition hover:border-accent hover:text-accent dark:border-paper/15 dark:bg-ink/65"
              >
                Web Projects ({webProjects.length})
              </Link>

              <div className="inline-flex rounded-full border border-ink/15 bg-white/85 p-1 text-[11px] font-semibold uppercase tracking-wider dark:border-paper/15 dark:bg-ink/65">
                <button
                  type="button"
                  onClick={() => setViewMode('focus')}
                  className={`rounded-full px-3 py-1 transition ${
                    viewMode === 'focus' ? 'bg-accent text-white' : 'text-ink/75 dark:text-paper/80'
                  }`}
                >
                  One-by-One
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`rounded-full px-3 py-1 transition ${
                    viewMode === 'grid' ? 'bg-accent text-white' : 'text-ink/75 dark:text-paper/80'
                  }`}
                >
                  Grid View
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Row */}
          <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-ink/10 pt-3 dark:border-paper/10" aria-label="Video categories">
            {videoCategories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? editedVideos.length
                  : editedVideos.filter((v) => v.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition ${
                    isActive
                      ? 'text-white dark:text-ink'
                      : 'border border-ink/15 bg-white/75 text-ink/75 hover:border-accent hover:text-accent dark:border-paper/15 dark:bg-ink/55 dark:text-paper/80'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="works-video-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-orange-500"
                    />
                  )}
                  <span className="relative z-10">
                    {category} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Video Showcase */}
        {viewMode === 'focus' ? (
          <div className="mb-14">
            <ScrollReelFeed reels={filteredVideos} />
          </div>
        ) : (
          <div className="mb-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredVideos.map((video, index) => (
              <InteractiveCard
                key={video.id}
                className="overflow-hidden rounded-3xl border border-ink/10 bg-ink text-paper shadow-card dark:border-paper/15"
              >
                <button
                  type="button"
                  onClick={() => setModalIndex(index)}
                  className="block w-full text-left focus:outline-none"
                  aria-label={`Play ${video.title}`}
                >
                  <div className="relative overflow-hidden bg-black" style={{ aspectRatio: '9 / 16' }}>
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading={index < 8 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                      {video.duration}
                    </span>

                    {/* Centered Hover Play Icon (never overlaps top-right watermarks) */}
                    <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent/90 text-white opacity-85 shadow-xl backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:opacity-100">
                      <svg className="ml-0.5 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </span>

                    <div className="absolute bottom-3.5 left-3.5 right-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                        {video.category}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold leading-snug text-white">
                        {video.title}
                      </h3>
                    </div>
                  </div>
                </button>
              </InteractiveCard>
            ))}
          </div>
        )}

        {/* Supporting Case Studies & Web Platforms */}
        {projects.length > 0 && (
          <div className="mb-14 border-t border-ink/15 pt-12 dark:border-paper/15">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <RevealMask>
                <h3 className="font-display text-2xl font-bold md:text-3xl">
                  Featured <span className="text-accent">Case Studies</span>
                </h3>
              </RevealMask>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        )}

        {webProjects.length > 0 && (
          <div className="border-t border-ink/15 pt-12 dark:border-paper/15">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <RevealMask>
                <h3 className="font-display text-2xl font-bold md:text-3xl">
                  Web <span className="text-accent">Platforms</span>
                </h3>
              </RevealMask>
              <Link
                to="/projects/web-projects"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-accent hover:underline"
              >
                View Web Portfolio &rarr;
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {webProjects.map((project) => (
                <InteractiveCard
                  key={project.id}
                  className="overflow-hidden rounded-3xl border border-ink/10 bg-white/90 shadow-card backdrop-blur-md dark:border-paper/10 dark:bg-ink/70"
                >
                  <div className="flex h-44 items-center justify-center bg-white p-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="max-h-full w-auto object-contain"
                    />
                  </div>
                  <div className="p-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {project.category}
                    </p>
                    <h4 className="mb-2 font-display text-2xl font-bold">{project.title}</h4>
                    <p className="mb-4 text-sm leading-relaxed text-ink/70 dark:text-paper/80">
                      {project.description}
                    </p>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-semibold text-accent hover:underline"
                      >
                        Visit Live Project &rarr;
                      </a>
                    )}
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence>
          {modalIndex !== null && (
            <VideoSpotlightModal
              video={filteredVideos[modalIndex]}
              onClose={() => setModalIndex(null)}
              onPrev={() =>
                setModalIndex((modalIndex - 1 + filteredVideos.length) % filteredVideos.length)
              }
              onNext={() => setModalIndex((modalIndex + 1) % filteredVideos.length)}
            />
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
