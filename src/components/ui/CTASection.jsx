import Button from './Button';
import Section from './Section';
import SectionHeading from './SectionHeading';
import { ctaLabel } from '../../data/site';

/** Centred call-to-action band. */
export default function CTASection({ eyebrow, title, buttonLabel = ctaLabel, to = '/contact' }) {
  return (
    <Section className="border-t border-cream/8 py-25 pb-32 text-center">
      <SectionHeading eyebrow={eyebrow} title={title} align="center" />

      <Button to={to} size="lg" className="mt-8">
        {buttonLabel}
      </Button>
    </Section>
  );
}
