import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import ScrollToTop from './ScrollToTop';

/** Shared page chrome for every route. */
export default function Layout() {
  return (
    <>
      <ScrollToTop />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-300 focus:rounded-[3px] focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <Header />

      <main id="main" className="pt-[70px]">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
