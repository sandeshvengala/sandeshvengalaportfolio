import BackButton from '../components/BackButton';
import InProgressCard from '../components/InProgressCard';
import InteractiveCard from '../components/InteractiveCard';
import SectionTitle from '../components/SectionTitle';
import { inProgressWebProjects, webProjects } from '../data/webProjects';

export default function WebProjects() {
  return (
    <section className="mx-auto w-[min(1120px,92vw)] py-8 md:py-10">
      <div className="mb-4 flex items-center justify-between">
        <BackButton />
      </div>
      <p className="mb-4 inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
        Development Portfolio
      </p>
      <SectionTitle title="Web Projects" subtitle="Full Stack & UI/UX Builds" />

      <InteractiveCard className="mb-10 rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-card backdrop-blur-sm dark:border-paper/10 dark:bg-ink/40">
        <div className="grid items-center gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <p className="text-lg leading-relaxed text-ink/80 dark:text-paper/80">
            Full-stack web applications and brand platforms crafted with React, Tailwind CSS, Node.js, and MongoDB—combining
            kinetic visual polish with clean responsive engineering.
          </p>
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-ink">
            <img
              src="/assets/images/showcase/editorial-uiux-showcase.svg"
              alt="Web UI/UX showcase mockup"
              className="h-36 w-full object-cover"
            />
          </div>
        </div>
      </InteractiveCard>

      <div className="grid gap-8 md:grid-cols-2">
        {webProjects.map((project, index) => (
          <InteractiveCard
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="relative rounded-3xl border border-ink/10 bg-white/85 p-7 shadow-card backdrop-blur-sm dark:border-paper/10 dark:bg-ink/45"
          >
            <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow">
              Live Build
            </span>
            <p className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent">
              0{index + 1}
            </p>
            <h3 className="mb-2 font-display text-2xl font-bold text-ink dark:text-paper">{project.title}</h3>
            <p className="mb-4 text-sm leading-relaxed text-ink/75 dark:text-paper/80">{project.description}</p>
            <div className="mb-5 flex flex-wrap gap-2">
              {project.technologies?.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
            {project.image && (
              <div className="mb-5 flex h-48 items-center justify-center overflow-hidden rounded-2xl border border-ink/10 bg-white p-4 dark:border-paper/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
            )}
            {(project.link || project.note) && (
              <div className="mt-3 flex flex-col items-start gap-3">
                {project.note && (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
                    <span>{project.note}</span>
                  </div>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-orange-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow transition hover:scale-105"
                  >
                    Visit Website &rarr;
                  </a>
                )}
              </div>
            )}
          </InteractiveCard>
        ))}

        {inProgressWebProjects.map((project, index) => (
          <InProgressCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
