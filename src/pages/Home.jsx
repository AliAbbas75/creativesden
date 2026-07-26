import { useState } from 'react';
import Seo from '../components/layout/Seo';
import Button from '../components/ui/Button';
import Eyebrow from '../components/ui/Eyebrow';
import Marquee from '../components/ui/Marquee';
import ProjectCard from '../components/ui/ProjectCard';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import TeamCard from '../components/ui/TeamCard';
import WorkFilters, { ALL_FILTER } from '../components/ui/WorkFilters';
import { homePage } from '../data/pages';
import { clients, tools } from '../data/marquees';
import { projects, projectTags } from '../data/projects';
import { team } from '../data/team';

const { seo, hero, clients: clientsCopy, work, team: teamCopy, toolkit } = homePage;

export default function Home() {
  const [activeTag, setActiveTag] = useState(ALL_FILTER);

  const featuredProjects = (
    activeTag === ALL_FILTER ? projects : projects.filter((project) => project.tags.includes(activeTag))
  ).slice(0, work.limit);

  return (
    <>
      <Seo title={seo.title} description={seo.description} />

      <Section className="flex min-h-[82vh] flex-col justify-center border-b border-cream/8 py-15">
        <h1 className="m-0 mb-7 font-display text-hero font-black">
          {hero.titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="m-0 max-w-[560px] text-xl text-cream/65">{hero.intro}</p>
      </Section>

      <section className="border-b border-cream/8 py-9">
        <Marquee
          items={clients}
          label={clientsCopy.label}
          duration={24}
          gap={64}
          renderItem={(client) => (
            <li className="font-display text-[22px] font-extrabold tracking-[0.02em] whitespace-nowrap text-cream/30">
              {client}
            </li>
          )}
        />
      </section>

      <Section className="py-27">
        <SectionHeading eyebrow={work.eyebrow} title={work.title} className="mb-10 max-w-[640px]" />

        <WorkFilters tags={projectTags} active={activeTag} onChange={setActiveTag} className="mb-10" />

        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-7 p-0">
          {featuredProjects.map((project) => (
            <li key={project.name}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <div className="mt-14 text-center">
          <Button to="/work" variant="link">
            {work.linkLabel} <span aria-hidden="true">&rarr;</span>
          </Button>
        </div>
      </Section>

      <Section className="pb-30">
        <SectionHeading eyebrow={teamCopy.eyebrow} title={teamCopy.title} className="mb-12" />

        <ul className="m-0 grid max-w-[600px] list-none grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))] gap-7 p-0">
          {team.map((member) => (
            <li key={member.name}>
              <TeamCard member={member} />
            </li>
          ))}
        </ul>
      </Section>

      <section className="border-t border-cream/8 pt-15 pb-27">
        <Eyebrow className="mb-7 px-page">{toolkit.eyebrow}</Eyebrow>

        <Marquee
          items={tools}
          label={toolkit.label}
          duration={20}
          gap={56}
          reverse
          renderItem={(tool) => (
            <li className="rounded-full border border-cream/12 px-5 py-2.5 text-[15px] font-semibold tracking-[0.02em] whitespace-nowrap text-cream/45">
              {tool}
            </li>
          )}
        />
      </section>
    </>
  );
}
