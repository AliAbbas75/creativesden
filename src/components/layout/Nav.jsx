import { NavLink } from 'react-router-dom';
import { navLinks } from '../../data/site';

const VARIANTS = {
  header: {
    list: 'flex items-center gap-9',
    link: 'text-sm font-semibold tracking-[0.02em] transition-colors',
    active: 'text-accent',
    idle: 'text-cream hover:text-accent',
  },
  mobile: {
    list: 'flex flex-col items-center gap-8',
    link: 'font-display text-[32px] font-bold transition-colors',
    active: 'text-accent',
    idle: 'text-cream hover:text-accent',
  },
  footer: {
    list: 'flex flex-wrap items-center gap-8',
    link: 'text-sm font-semibold transition-colors',
    active: 'text-accent',
    idle: 'text-cream hover:text-accent',
  },
};

/**
 * The one navigation list, shared by the header, mobile overlay and footer.
 * Uses NavLink so the active route is marked with aria-current for free.
 */
export default function Nav({ variant = 'header', onNavigate, className = '' }) {
  const styles = VARIANTS[variant];

  return (
    <ul className={`m-0 list-none p-0 ${styles.list} ${className}`}>
      {navLinks.map(({ label, to }) => (
        <li key={to}>
          <NavLink
            to={to}
            end={to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `no-underline ${styles.link} ${isActive ? styles.active : styles.idle}`
            }
          >
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
