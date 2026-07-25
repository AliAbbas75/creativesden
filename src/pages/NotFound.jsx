import Seo from '../components/layout/Seo';
import Button from '../components/ui/Button';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import { notFoundPage } from '../data/pages';

const { seo, hero } = notFoundPage;

export default function NotFound() {
  return (
    <>
      <Seo title={seo.title} description={seo.description} />

      <Section className="flex min-h-[60vh] flex-col justify-center py-30">
        <SectionHeading
          eyebrow={hero.eyebrow}
          title={hero.title}
          intro={hero.intro}
          as="h1"
          size="page"
        />

        <Button to="/" className="mt-8 self-start">
          {hero.linkLabel}
        </Button>
      </Section>
    </>
  );
}
