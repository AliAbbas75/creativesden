import Seo from '../components/layout/Seo';
import ProjectCard from '../components/ui/ProjectCard';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import { workPage } from '../data/pages';
import { projects } from '../data/projects';

const { seo, hero } = workPage;

export default function Work() {
  return (
    <>
      <Seo title={seo.title} description={seo.description} />

      <Section className="border-b border-cream/8 pt-30 pb-15">
        <SectionHeading
          eyebrow={hero.eyebrow}
          title={hero.title}
          intro={hero.intro}
          as="h1"
          size="page"
        />
      </Section>

      <Section className="pt-23 pb-35">
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-7 p-0">
          {projects.map((project) => (
            <li key={project.name}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
