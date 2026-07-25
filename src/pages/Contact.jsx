import Seo from '../components/layout/Seo';
import ContactForm from '../components/sections/ContactForm';
import ContactInfoCard from '../components/sections/ContactInfoCard';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import { contactPage } from '../data/pages';

const { seo, hero } = contactPage;

export default function Contact() {
  return (
    <>
      <Seo title={seo.title} description={seo.description} />

      <Section className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-16 pt-30 pb-35">
        <div>
          <SectionHeading
            eyebrow={hero.eyebrow}
            title={hero.title}
            intro={hero.intro}
            as="h1"
            size="pageSm"
            className="mb-10"
          />

          <ContactForm />
        </div>

        <ContactInfoCard />
      </Section>
    </>
  );
}
