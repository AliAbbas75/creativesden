import Eyebrow from './Eyebrow';

const SIZE_CLASSES = {
  hero: 'text-hero',
  page: 'text-page-title',
  pageSm: 'text-page-title-sm',
  section: 'text-section',
};

/**
 * Eyebrow + heading + optional intro paragraph.
 * Used by every section on the site, so spacing stays consistent.
 *
 * @param {'h1'|'h2'|'h3'} as        Heading element to render.
 * @param {'hero'|'page'|'pageSm'|'section'} size  Fluid type scale step.
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Heading = 'h2',
  size = 'section',
  align = 'left',
  className = '',
}) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}

      <Heading className={`m-0 font-display font-extrabold ${SIZE_CLASSES[size]}`}>
        {title}
      </Heading>

      {intro && (
        <p
          className={`mt-5 mb-0 max-w-[600px] text-lg text-cream/60 ${centered ? 'mx-auto' : ''}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
