import InteractiveCard from './InteractiveCard';

export default function InProgressCard({ project, index = 0 }) {
  return (
    <InteractiveCard
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="group relative overflow-hidden rounded-3xl border border-ink/10 bg-white/85 shadow-card backdrop-blur-md transition dark:border-paper/15 dark:bg-ink/45"
    >
      <div className="relative h-56 overflow-hidden bg-ink">
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300 backdrop-blur-md">
          {project.category}
        </span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          Active Series
        </span>
      </div>

      <div className="p-6">
        <h3 className="mb-2 font-display text-xl font-bold leading-tight text-ink dark:text-paper">
          {project.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-ink/70 dark:text-paper/75">{project.description}</p>

        {project.technologies && (
          <div className="mb-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="inline-flex rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 border-t border-ink/10 pt-4 dark:border-paper/10">
          <div className="flex-1">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-ink/55 dark:text-paper/55">
              Completion
            </p>
            <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10 dark:bg-paper/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-700"
                style={{ width: `${project.progress || 75}%` }}
              />
            </div>
          </div>
          <p className="text-xs font-bold text-accent">{project.progress || 75}%</p>
        </div>
      </div>
    </InteractiveCard>
  );
}
