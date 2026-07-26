import Button from './Button';

/**
 * Portfolio card. Falls back to the wireframe's hatched placeholder when the
 * project has no `image` — see src/data/projects.js.
 */
export default function ProjectCard({ project }) {
  const { name, tags, loc, image, url } = project;

  return (
    <article className="overflow-hidden rounded border border-cream/8 bg-surface transition duration-200 hover:-translate-y-1.5 hover:border-accent/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="texture-panel relative flex h-50 items-center justify-center">
        {image ? (
          <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-cream/35">
            Project Image
          </span>
        )}

        {loc && (
          <span className="absolute top-3 right-3 rounded-[3px] border border-cream/15 bg-ink/75 px-2 py-1 text-[11px] font-semibold tracking-[0.05em]">
            {loc}
          </span>
        )}
      </div>

      <div className="px-5.5 pt-5 pb-6">
        <h3 className="m-0 mb-3 font-display text-[19px] font-bold tracking-[-0.01em]">{name}</h3>

        <ul className="m-0 mb-5 flex list-none flex-wrap gap-2 p-0">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-accent uppercase"
            >
              {tag}
            </li>
          ))}
        </ul>

        {url && (
          <Button href={url} target="_blank" rel="noopener noreferrer" variant="primary" size="sm">
            Go to project <span aria-hidden="true">&rarr;</span>
          </Button>
        )}
      </div>
    </article>
  );
}
