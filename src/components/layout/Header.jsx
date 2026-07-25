import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Button from '../ui/Button';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import Nav from './Nav';
import { ctaLabel } from '../../data/site';

/**
 * Fixed translucent header.
 *
 * The wireframe swapped nav and hamburger with a JS `isMobile` flag driven by a
 * resize listener; this uses the `menu` breakpoint (860px) instead, so there is
 * no re-render on resize and no wrong-nav flash on first paint.
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-100 flex items-center justify-between border-b border-cream/8 bg-ink/85 px-page py-4 backdrop-blur-[10px]">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-9 menu:flex">
          <Nav variant="header" />

          <Button to="/contact" size="sm">
            {ctaLabel}
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex cursor-pointer flex-col gap-1.5 border-none bg-transparent p-2 menu:hidden"
        >
          <span aria-hidden="true" className="block h-0.5 w-6 bg-cream" />
          <span aria-hidden="true" className="block h-0.5 w-6 bg-cream" />
          <span aria-hidden="true" className="block h-0.5 w-6 bg-cream" />
        </button>
      </header>

      {/* Remount per route so a stale overlay can never survive navigation. */}
      {menuOpen && <MobileMenu key={pathname} onClose={closeMenu} />}
    </>
  );
}
