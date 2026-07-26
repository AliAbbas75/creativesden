/** Team member card — avatar photo (or initials fallback), name, role, optional LinkedIn badge. */
export default function TeamCard({ member }) {
  const { name, role, initials, image, imagePosition, linkedin } = member;

  return (
    <article className="flex flex-col gap-4 rounded border border-cream/8 bg-surface p-7">
      {image ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-22 w-22 rounded-full object-cover"
          style={{ objectPosition: imagePosition ?? 'center' }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="texture-avatar flex h-22 w-22 items-center justify-center rounded-full font-display text-[22px] font-extrabold text-accent"
        >
          {initials}
        </div>
      )}

      <div>
        <h3 className="m-0 mb-1 font-display text-lg font-bold">{name}</h3>
        <p className="m-0 text-sm text-cream/55">{role}</p>
      </div>

      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on LinkedIn`}
          className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-cream/20 font-display text-xs font-bold text-cream transition-colors hover:border-accent hover:text-accent"
        >
          <span aria-hidden="true">in</span>
        </a>
      )}
    </article>
  );
}
