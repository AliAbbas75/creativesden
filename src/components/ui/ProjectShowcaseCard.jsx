import Button from './Button';

/**
 * Large split-panel project card for the Home page's "Latest Work" section —
 * text panel + oversized image panel, one project per row. The compact grid
 * card (ProjectCard) is used on the /work archive instead.
 */
export default function ProjectShowcaseCard({ project }) {
  const { name, tags, loc, image, url } = project;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-cream/8 md:flex-row">
      <div className="relative flex flex-col justify-center gap-5 overflow-hidden bg-surface px-8 py-14 md:basis-[38%] md:px-12">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 -left-2 font-display text-[100px] leading-none font-black text-cream/5 select-none"
        >
          {name}
        </span>

        <div className="relative">
          <h3 className="m-0 mb-2 font-display text-2xl font-bold tracking-[-0.01em]">{name}</h3>
          <p className="m-0 text-cream/55">{tags.join(' / ')}</p>
        </div>

        {url && (
          <Button
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            className="relative w-fit"
          >
            Go to project <span aria-hidden="true">&rarr;</span>
          </Button>
        )}
      </div>

      <div className="texture-panel relative flex min-h-[280px] items-center justify-center md:min-h-[420px] md:basis-[62%]">
        {image ? (
          <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-cream/35">
            Project Image
          </span>
        )}

        {loc && (
          <span className="absolute top-4 right-4 rounded-[3px] border border-cream/15 bg-ink/75 px-2.5 py-1 text-[11px] font-semibold tracking-[0.05em]">
            {loc}
          </span>
        )}
      </div>
    </article>
  );
}
