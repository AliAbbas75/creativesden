import Seo from '../components/layout/Seo';
import CTASection from '../components/ui/CTASection';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import ServiceCard from '../components/ui/ServiceCard';
import { servicesPage } from '../data/pages';
import { services } from '../data/services';

const { seo, hero, cta } = servicesPage;

export default function Services() {
  return (
    <>
      <Seo title={seo.title} description={seo.description} />

      <Section className="border-b border-cream/8 pt-30 pb-18">
        <SectionHeading
          eyebrow={hero.eyebrow}
          title={hero.title}
          intro={hero.intro}
          as="h1"
          size="page"
        />
      </Section>

      <Section className="py-23">
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-7 p-0">
          {services.map((service) => (
            <li key={service.code}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </Section>

      <CTASection eyebrow={cta.eyebrow} title={cta.title} />
    </>
  );
}
