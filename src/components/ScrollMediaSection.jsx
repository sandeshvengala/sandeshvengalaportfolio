import { useMemo, useState } from 'react';
import { motionReels } from '../data/creativeMedia';
import { ScrollFocusFrame, ScrollReelFeed } from './ScrollSpotlight';

const showcaseThemes = {
  photography: [
    {
      title: 'Studio Director Portrait (85mm)',
      src: '/assets/images/photography/photo-portrait-studio.jpg',
    },
    {
      title: 'Heritage Alley — Golden Hour',
      src: '/assets/images/photography/photo-street-golden.jpg',
    },
    {
      title: 'Monsoon Mist & Sunbreak',
      src: '/assets/images/photography/photo-nature-monsoon.jpg',
    },
  ],
  poster: [
    {
      title: 'Prime Developer Centro Plaza',
      src: '/assets/media/graphic-design/prime-developer-centro-plaza.jpg',
    },
    {
      title: 'Hyderabad Student Workshop',
      src: '/assets/media/graphic-design/student-workshop-hyderabad.jpg',
    },
    {
      title: 'Ugadi Festival Visual',
      src: '/assets/media/graphic-design/ugadi.jpeg',
    },
  ],
};

export default function ScrollMediaSection() {
  const [theme, setTheme] = useState('photography');

  const sampleImages = useMemo(
    () => showcaseThemes[theme] ?? showcaseThemes.photography,
    [theme]
  );

  return (
    <section className="mx-auto w-[min(1120px,92vw)] py-14 md:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent">Media Showcase</p>
          <h2 className="font-display text-4xl leading-tight md:text-5xl">Featured Frames &amp; Motion Reels</h2>
        </div>

        <div className="inline-flex rounded-full border border-ink/15 bg-white/75 p-1 text-xs font-semibold uppercase tracking-[0.12em] shadow-sm dark:border-paper/15 dark:bg-ink/60">
          <button
            type="button"
            onClick={() => setTheme('photography')}
            className={`rounded-full px-3 py-2 transition ${
              theme === 'photography'
                ? 'bg-accent text-white'
                : 'text-ink/70 hover:text-accent dark:text-paper/70 dark:hover:text-accent'
            }`}
            aria-pressed={theme === 'photography'}
          >
            Photography
          </button>
          <button
            type="button"
            onClick={() => setTheme('poster')}
            className={`rounded-full px-3 py-2 transition ${
              theme === 'poster'
                ? 'bg-accent text-white'
                : 'text-ink/70 hover:text-accent dark:text-paper/70 dark:hover:text-accent'
            }`}
            aria-pressed={theme === 'poster'}
          >
            Graphic Posters
          </button>
        </div>
      </div>

      <div className="mx-auto mb-14 max-w-2xl space-y-6">
        {sampleImages.map((item) => (
          <ScrollFocusFrame
            key={item.title}
            className="overflow-hidden rounded-3xl border border-ink/10 bg-white dark:border-paper/15 dark:bg-ink/40"
          >
            <img src={item.src} alt={item.title} className="max-h-[70vh] w-full object-contain bg-ink/95" loading="lazy" />
            <p className="px-5 py-3.5 font-display text-base font-bold">{item.title}</p>
          </ScrollFocusFrame>
        ))}
      </div>

      <ScrollReelFeed reels={motionReels} />
    </section>
  );
}
