import { socialLinks } from '../../data/site';

const SIZES = {
  sm: 'h-8.5 w-8.5',
  md: 'h-9.5 w-9.5',
};

/** Circular social icon links. Shared by the footer and the contact panel. */
export default function SocialLinks({ size = 'md', className = '' }) {
  return (
    <ul className={`m-0 flex list-none gap-3 p-0 ${className}`}>
      {socialLinks.map(({ label, short, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`flex ${SIZES[size]} items-center justify-center rounded-full border border-cream/20 font-display text-xs font-bold text-cream no-underline transition-colors hover:border-accent hover:text-accent`}
          >
            <span aria-hidden="true">{short}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
