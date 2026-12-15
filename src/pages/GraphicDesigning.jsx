import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import BackButton from '../components/BackButton';
import InProgressCard from '../components/InProgressCard';
import InteractiveCard from '../components/InteractiveCard';
import PhotoLightbox from '../components/PhotoLightbox';
import { ScrollFocusFrame } from '../components/ScrollSpotlight';
import SectionTitle from '../components/SectionTitle';
import { creativeMediaProjects } from '../data/creativeMedia';
import { inProgressProjects } from '../data/projects';

export default function GraphicDesigning() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('focus');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(creativeMediaProjects.map((item) => item.category))],
    []
  );

  const filteredDesigns = useMemo(
    () =>
      activeCategory === 'All'
        ? creativeMediaProjects
        : creativeMediaProjects.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const lightboxItems = useMemo(
    () =>
      filteredDesigns.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        description: item.description,
        image: item.thumbnail,
      })),
    [filteredDesigns]
  );

  return (
    <section className="mx-auto w-[min(1120px,92vw)] py-8 md:py-10">
      <div className="mb-4 flex items-center justify-between">
        <BackButton />
      </div>
      <p className="mb-4 inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
        Design Portfolio
      </p>
      <SectionTitle title="Graphic Designing" subtitle="Brand • Posters • Social Campaigns" />

      <InteractiveCard className="mb-8 rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-card backdrop-blur-sm dark:border-paper/10 dark:bg-ink/40">
        <p className="max-w-3xl text-lg leading-relaxed text-ink/80 dark:text-paper/80">
          2+ years of hands-on graphic design across brand identities, real-estate creatives, community workshops,
          cultural campaigns, event posters, and high-retention social media assets. Scroll through designs one by one
          to expand them in center focus.
        </p>
      </InteractiveCard>

      {/* Filter & View Mode Row */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" aria-label="Design categories">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  isActive
                    ? 'text-white dark:text-ink'
                    : 'border border-ink/15 bg-white/70 text-ink/70 hover:border-accent hover:text-accent dark:border-paper/15 dark:bg-ink/35 dark:text-paper/75'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="design-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-orange-500"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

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

      {/* Published Graphic Design Artworks */}
      {viewMode === 'focus' ? (
        <div className="mx-auto mb-16 max-w-xl space-y-6 md:space-y-10">
          {filteredDesigns.map((item, index) => (
            <ScrollFocusFrame
              key={item.id}
              asButton
              onClick={() => setLightboxIndex(index)}
              ariaLabel={`Open ${item.title}`}
              className="overflow-hidden rounded-3xl border border-ink/10 bg-white/90 dark:border-paper/15 dark:bg-ink/50"
            >
              <div className="relative overflow-hidden bg-ink">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  className="max-h-[72vh] w-full object-contain"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-ink dark:text-paper">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70 dark:text-paper/75">
                  {item.description}
                </p>
              </div>
            </ScrollFocusFrame>
          ))}
        </div>
      ) : (
        <motion.div layout className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDesigns.map((item, index) => (
            <InteractiveCard
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
              className="overflow-hidden rounded-3xl border border-ink/10 bg-white/85 shadow-card dark:border-paper/10 dark:bg-ink/45"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="block w-full text-left focus:outline-none"
              >
                <div className="relative h-64 overflow-hidden bg-ink/10">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-ink dark:text-paper">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/70 dark:text-paper/75">
                    {item.description}
                  </p>
                </div>
              </button>
            </InteractiveCard>
          ))}
        </motion.div>
      )}

      {/* Studio Mockup & Design Systems */}
      <div className="mb-6">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          Mockup &amp; Identity Suites
        </p>
        <h3 className="font-display text-3xl font-bold">
          Design <span className="text-accent">Systems &amp; Series</span>
        </h3>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {inProgressProjects.map((project, index) => (
          <InProgressCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={lightboxItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      )}
    </section>
  );
}
