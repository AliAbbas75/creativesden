import { Fragment } from 'react';

/**
 * Seamless infinite scrolling strip.
 *
 * The list is rendered twice inside a `w-max` track that animates to -50%.
 * Each copy carries a trailing gap equal to its internal gap, so the two
 * halves are exactly the same width and the loop has no visible seam.
 * The second copy is aria-hidden so screen readers only announce the set once.
 *
 * @param {Array} items            Rendered once in the data file, duplicated here.
 * @param {(item: any) => JSX.Element} renderItem
 * @param {number} gap             Gap between items, in pixels.
 * @param {number} duration        Seconds for one full loop.
 * @param {boolean} reverse        Scroll right-to-left instead.
 * @param {string} label           Accessible name for the strip.
 */
export default function Marquee({
  items,
  renderItem,
  gap = 64,
  duration = 24,
  reverse = false,
  label,
}) {
  return (
    <div className="overflow-hidden" role="group" aria-label={label}>
      <div
        className="flex w-max animate-marquee motion-reduce:animate-none"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 || undefined}
            className="m-0 flex list-none items-center p-0"
            style={{ gap: `${gap}px`, paddingRight: `${gap}px` }}
          >
            {items.map((item, index) => (
              <Fragment key={`${copy}-${index}`}>{renderItem(item)}</Fragment>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
