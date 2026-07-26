const ALL = 'All';

/** Filter pill row for the project grid. Clicking a tag narrows the list to matching projects. */
export default function WorkFilters({ tags, active, onChange, className = '' }) {
  const options = [ALL, ...tags];

  return (
    <ul className={`m-0 flex list-none flex-wrap gap-2.5 p-0 ${className}`}>
      {options.map((tag) => {
        const isActive = tag === active;

        return (
          <li key={tag}>
            <button
              type="button"
              onClick={() => onChange(tag)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-2 text-[13px] font-semibold tracking-[0.02em] transition-colors ${
                isActive
                  ? 'border-accent bg-accent text-ink'
                  : 'border-cream/15 text-cream/60 hover:border-accent/50 hover:text-cream'
              }`}
            >
              {tag}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export { ALL as ALL_FILTER };
