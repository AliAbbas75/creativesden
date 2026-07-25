import Logo from './Logo';
import Nav from './Nav';
import SocialLinks from './SocialLinks';
import { footer, site } from '../../data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cream/8 px-page pt-20 pb-10">
      <div className="mb-14 flex flex-wrap justify-between gap-12">
        <Logo size="lg" />

        <nav aria-label="Footer">
          <Nav variant="footer" />
        </nav>

        <SocialLinks />
      </div>

      <div className="flex flex-wrap justify-between gap-3 border-t border-cream/8 pt-7 text-[13px] text-cream/40">
        <span>{footer.copyright(year)}</span>

        <a href={`mailto:${site.email}`} className="text-cream/40 no-underline hover:text-accent">
          {site.email}
        </a>
      </div>
    </footer>
  );
}
