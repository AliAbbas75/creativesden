import { useEffect } from 'react';
import Button from '../ui/Button';
import Nav from './Nav';
import { ctaLabel } from '../../data/site';

/**
 * Full-screen navigation overlay.
 * Closes on Escape and locks background scrolling while open.
 */
export default function MobileMenu({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-200 flex animate-fade-in flex-col items-center justify-center gap-8 bg-ink"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="absolute top-4 right-6 cursor-pointer border-none bg-transparent p-2 text-3xl leading-none text-cream"
      >
        <span aria-hidden="true">&times;</span>
      </button>

      <Nav variant="mobile" onNavigate={onClose} />

      <Button to="/contact" onClick={onClose} size="lg" className="mt-3">
        {ctaLabel}
      </Button>
    </div>
  );
}
