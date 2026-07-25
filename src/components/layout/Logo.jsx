import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { site } from '../../data/site';

const SIZES = {
  sm: { mark: 'h-9 w-9', gap: 'gap-2.5', text: 'text-lg', weight: 'font-extrabold' },
  lg: { mark: 'h-13 w-13', gap: 'gap-3.5', text: 'text-[28px]', weight: 'font-black' },
};

/** Logo mark + wordmark, always linking home. */
export default function Logo({ size = 'sm', onClick }) {
  const styles = SIZES[size];

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${site.fullName} — home`}
      className={`flex items-center ${styles.gap} text-cream no-underline`}
    >
      <img src={logo} alt="" width="52" height="52" className={`${styles.mark} object-contain`} />

      <span
        className={`font-display ${styles.weight} ${styles.text} tracking-[-0.02em] whitespace-nowrap`}
      >
        {site.brandLead}
        <span className="text-accent"> {site.brandAccent}</span>
      </span>
    </Link>
  );
}
