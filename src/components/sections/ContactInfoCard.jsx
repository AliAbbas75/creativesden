import SocialLinks from '../layout/SocialLinks';
import { contactPage } from '../../data/pages';
import { site } from '../../data/site';

const { emailLabel, phoneLabel, followLabel } = contactPage.info;

function InfoLabel({ children }) {
  return (
    <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-cream/40">
      {children}
    </div>
  );
}

/** Email / phone / social panel beside the contact form. */
export default function ContactInfoCard() {
  return (
    <div className="flex flex-col gap-7 self-start rounded border border-cream/8 bg-surface p-11">
      <div>
        <InfoLabel>{emailLabel}</InfoLabel>
        <a
          href={`mailto:${site.email}`}
          className="text-base font-semibold text-accent no-underline hover:text-accent-hover"
        >
          {site.email}
        </a>
      </div>

      <div>
        <InfoLabel>{phoneLabel}</InfoLabel>
        <a
          href={site.phoneHref}
          className="text-base font-semibold text-accent no-underline hover:text-accent-hover"
        >
          {site.phone}
        </a>
      </div>

      <div>
        <InfoLabel>{followLabel}</InfoLabel>
        <SocialLinks className="mt-1.5" />
      </div>
    </div>
  );
}
