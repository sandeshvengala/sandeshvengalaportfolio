import { motion } from 'framer-motion';
import { ScrollFocusFrame } from './ScrollSpotlight';

export default function MediaGallery({ items, onOpen, viewMode = 'focus' }) {
  if (!items.length) {
    return (
      <div className="rounded-3xl border border-dashed border-ink/20 bg-white/60 px-6 py-16 text-center dark:border-paper/20 dark:bg-ink/25">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Gallery awaiting media</p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/65 dark:text-paper/70">
          Add verified photographs to the media manifest to publish them here.
        </p>
      </div>
    );
  }

  if (viewMode === 'focus') {
    return (
      <div className="mx-auto max-w-2xl space-y-6 md:space-y-10">
        {items.map((item, index) => (
          <ScrollFocusFrame
            key={item.id}
            asButton
            onClick={() => onOpen(index)}
            ariaLabel={`Open ${item.title}`}
            className="overflow-hidden rounded-3xl border border-ink/10 bg-ink dark:border-paper/15"
          >
            <div className="relative overflow-hidden bg-black">
              <img
                src={item.image}
                alt={item.alt || item.title}
                loading={index < 2 ? 'eager' : 'lazy'}
                className="max-h-[75vh] w-full object-contain"
              />
              {item.lens && (
                <span className="absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
                  {item.lens}
                </span>
              )}
              <div className="bg-gradient-to-t from-black/90 via-black/55 to-transparent px-6 pb-5 pt-10 text-white">
                <span className="block font-display text-xl font-bold md:text-2xl">{item.title}</span>
                <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-amber-300/90">
                  {item.category}
                </span>
                {item.description && (
                  <span className="mt-2 block text-xs leading-relaxed text-white/75 md:text-sm">
                    {item.description}
                  </span>
                )}
              </div>
            </div>
          </ScrollFocusFrame>
        ))}
      </div>
    );
  }

  return (
    <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <motion.button
          layout
          key={item.id}
          type="button"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: index * 0.05 }}
          whileHover={{ y: -5 }}
          onClick={() => onOpen(index)}
          className="group relative overflow-hidden rounded-3xl border border-ink/10 bg-ink text-left shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 dark:border-paper/15 dark:focus-visible:ring-offset-ink"
          style={{ aspectRatio: item.aspectRatio || '4 / 3' }}
          aria-label={`Open ${item.title}`}
        >
          <img
            src={item.image}
            alt={item.alt || item.title}
            loading={index < 3 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          {item.lens && (
            <span className="absolute left-3.5 top-3.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
              {item.lens}
            </span>
          )}
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pb-4 pt-14 text-white transition duration-300">
            <span className="block font-display text-base font-bold">{item.title}</span>
            <span className="mt-0.5 block text-xs uppercase tracking-[0.14em] text-amber-300/90">{item.category}</span>
          </span>
        </motion.button>
      ))}
    </motion.div>
  );
}
