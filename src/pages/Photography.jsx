import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import BackButton from '../components/BackButton';
import InProgressCard from '../components/InProgressCard';
import MediaGallery from '../components/MediaGallery';
import PhotoLightbox from '../components/PhotoLightbox';
import SectionTitle from '../components/SectionTitle';
import { photographyMedia } from '../data/creativeMedia';
import { inProgressPhotography } from '../data/photography';

export default function Photography() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('focus');
  const [activeIndex, setActiveIndex] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(photographyMedia.map((photo) => photo.category).filter(Boolean))],
    []
  );

  const filteredPhotos = useMemo(
    () =>
      activeCategory === 'All'
        ? photographyMedia
        : photographyMedia.filter((photo) => photo.category === activeCategory),
    [activeCategory]
  );

  return (
    <section className="mx-auto w-[min(1120px,92vw)] py-8 md:py-10">
      <div className="mb-4 flex items-center justify-between">
        <BackButton />
      </div>
      <p className="mb-4 inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
        Visual Stories
      </p>
      <SectionTitle title="Photography" subtitle="Portraits • Street • Nature • Product" />

      <div className="mb-8 rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-card backdrop-blur-sm dark:border-paper/10 dark:bg-ink/40">
        <p className="max-w-3xl text-lg leading-relaxed text-ink/80 dark:text-paper/80">
          Curated frames across portrait, street, landscape, studio, and commercial product work—shaped by hands-on
          lighting direction, retouching, skin-tone balancing, and filmic color grading. Scroll one by one to center-hover
          each frame, or click any shot for full lightbox view.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        {categories.length > 1 && (
          <div className="flex flex-wrap gap-2" aria-label="Photography categories">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? 'text-white dark:text-ink'
                      : 'border border-ink/15 bg-white/70 text-ink/70 hover:border-accent hover:text-accent dark:border-paper/15 dark:bg-ink/35 dark:text-paper/75'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="photo-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-orange-500"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="inline-flex rounded-full border border-ink/15 bg-white/75 p-1 text-[11px] font-semibold uppercase tracking-wider dark:border-paper/15 dark:bg-ink/45">
          <button
            type="button"
            onClick={() => setViewMode('focus')}
            className={`rounded-full px-3.5 py-1.5 transition ${
              viewMode === 'focus' ? 'bg-accent text-white' : 'text-ink/70 dark:text-paper/75'
            }`}
          >
            One-by-One
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`rounded-full px-3.5 py-1.5 transition ${
              viewMode === 'grid' ? 'bg-accent text-white' : 'text-ink/70 dark:text-paper/75'
            }`}
          >
            Grid
          </button>
        </div>
      </div>

      <MediaGallery items={filteredPhotos} viewMode={viewMode} onOpen={(index) => setActiveIndex(index)} />

      {/* Upcoming / Ongoing Photo Series */}
      {inProgressPhotography.length > 0 && (
        <div className="mt-14">
          <div className="mb-6">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Ongoing Collections
            </p>
            <h3 className="font-display text-3xl font-bold">
              Curated <span className="text-accent">Photography Series</span>
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {inProgressPhotography.map((series, index) => (
              <InProgressCard key={series.id} project={series} index={index} />
            ))}
          </div>
        </div>
      )}

      {activeIndex !== null && (
        <PhotoLightbox
          photos={filteredPhotos}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={setActiveIndex}
        />
      )}
    </section>
  );
}
