/** Service card — badge initials, name, goal statement, and feature list. */
export default function ServiceCard({ service }) {
  const { code, name, goal, features = [] } = service;

  return (
    <article className="flex h-full flex-col gap-5 rounded border border-cream/8 bg-surface p-10">
      <div
        aria-hidden="true"
        className="flex h-14 w-14 items-center justify-center rounded-lg bg-accent/12 font-display text-sm font-extrabold text-accent"
      >
        {code}
      </div>

      <div>
        <h3 className="m-0 mb-3 font-display text-2xl font-bold">{name}</h3>
        <p className="m-0 text-[15px] leading-relaxed text-cream/60">{goal}</p>
      </div>

      {features.length > 0 && (
        <ul className="m-0 flex list-none flex-col divide-y divide-cream/8 border-t border-cream/8 p-0">
          {features.map(({ title, copy }) => (
            <li key={title} className="py-4 last:pb-0">
              <h4 className="m-0 mb-1 text-sm font-semibold text-cream">{title}</h4>
              <p className="m-0 text-[13px] leading-relaxed text-cream/55">{copy}</p>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
