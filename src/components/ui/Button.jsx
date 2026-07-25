import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-accent text-ink rounded-[3px] font-semibold hover:bg-accent-hover disabled:opacity-60 disabled:pointer-events-none',
  link: 'text-accent font-semibold hover:text-accent-hover',
};

const SIZE_CLASSES = {
  sm: 'px-5 py-2.5 text-[13px]',
  md: 'px-8 py-3.5 text-[15px]',
  lg: 'px-9 py-4 text-[15px]',
};

/**
 * Single button/link primitive.
 * Renders a router <Link> when `to` is set, an <a> when `href` is set,
 * and a <button> otherwise — so the same styling covers navigation and submits.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const sizing = variant === 'link' ? '' : SIZE_CLASSES[size];
  const classes = `inline-flex cursor-pointer items-center justify-center gap-2 border-none text-center tracking-[0.02em] transition-colors ${VARIANT_CLASSES[variant]} ${sizing} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
