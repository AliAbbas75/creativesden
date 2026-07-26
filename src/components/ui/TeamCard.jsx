/** Team member card — full-bleed photo with name/role/LinkedIn overlaid at the bottom. */
export default function TeamCard({ member }) {
  const { name, role, initials, image, imagePosition, linkedin } = member;

  return (
    <article className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-cream/8 bg-surface">
      {image ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: imagePosition ?? 'center' }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="texture-avatar absolute inset-0 flex items-center justify-center font-display text-5xl font-extrabold text-accent"
        >
          {initials}
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/75 to-transparent p-6 pt-20">
        <h3 className="m-0 mb-1 font-display text-xl font-bold">{name}</h3>
        <p className="m-0 mb-4 text-sm text-cream/60">{role}</p>

        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on LinkedIn`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 font-display text-xs font-bold text-cream transition-colors hover:border-accent hover:text-accent"
          >
            <span aria-hidden="true">in</span>
          </a>
        )}
      </div>
    </article>
  );
}
