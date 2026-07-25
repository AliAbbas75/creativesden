# Creatives Den

Marketing site for Creatives Den - a four-page React SPA (Home, Services, Work, Contact) built from a Claude Design wireframe export.

**Stack:** React 19 - Vite - React Router 7 - Tailwind CSS 4

---

## Getting started

```bash
npm install     # once
npm run dev     # http://localhost:5173
```

| Script            | What it does                                    |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Dev server with hot reload                      |
| `npm run build`   | Production build into `dist/`                   |
| `npm run preview` | Serve the built `dist/` locally to sanity-check |
| `npm run lint`    | ESLint over the whole project                   |

---

## Editing content

**All copy and data live in [`src/data/`](src/data/) - you should not need to touch JSX to change text.**

| File                                  | Contains                                                                          |
| ------------------------------------- | --------------------------------------------------------------------------------- |
| [`site.js`](src/data/site.js)         | Brand name, email, phone, nav links, social URLs, canonical domain                 |
| [`pages.js`](src/data/pages.js)       | Every headline, eyebrow, paragraph, form label, and per-page SEO title/description |
| [`services.js`](src/data/services.js) | The six service cards, each with a goal line and feature list                      |
| [`projects.js`](src/data/projects.js) | Portfolio projects (name, tags, location, optional image)                          |
| [`team.js`](src/data/team.js)         | Team members                                                                       |
| [`marquees.js`](src/data/marquees.js) | Client names and tool names in the scrolling strips                                |

### Adding project images

Projects render a hatched placeholder until you give them an `image`. Drop the file in `src/assets/projects/`, then:

```js
// src/data/projects.js
import novaFitness from '../assets/projects/nova-fitness.jpg';

export const projects = [
  { name: 'Nova Fitness', tags: ['Local SEO', 'Web Development'], loc: 'US', image: novaFitness },
  // ...
];
```

### Changing the look

Colours, fonts, and the fluid type scale are CSS custom properties in the `@theme` block of [`src/styles/global.css`](src/styles/global.css). Change a value there and it propagates everywhere.

```css
--color-accent: #ffb400;   /* brand yellow */
--color-ink: #141414;      /* page background */
--breakpoint-menu: 860px;  /* hamburger <-> full nav */
```

---

## Project structure

```
src/
  assets/                 logo.png (resized from the 1.9 MB export original)
  components/
    layout/               Layout, Header, Nav, MobileMenu, Footer, Logo,
                          SocialLinks, Seo, ScrollToTop
    sections/             ContactForm, ContactInfoCard
    ui/                   Button, Section, SectionHeading, Eyebrow, Marquee,
                          ProjectCard, ServiceCard, TeamCard, CTASection
  data/                   All editable content (see above)
  lib/contact.js          Contact form submission
  pages/                  Home, Services, Work, Contact, NotFound
  styles/global.css       Tailwind import, design tokens, custom utilities
  App.jsx                 Routes
  main.jsx                Entry point
```

`Nav` is shared by the header, mobile overlay and footer via a `variant` prop, so navigation is defined in exactly one place ([`src/data/site.js`](src/data/site.js)).

---

## Contact form

**The form does not send anything yet.** [`src/lib/contact.js`](src/lib/contact.js) is a stub that logs the values and resolves successfully.

Validation, pending state, and the success/error panels are already wired - replace the body of `submitContactForm()` with a real request and the rest keeps working. The file contains a Formspree example.

---

## SEO

Each page renders `<Seo title description />` with values from [`src/data/pages.js`](src/data/pages.js), which sets `document.title`, the meta description, Open Graph tags, and a canonical URL.

Set `site.url` in [`src/data/site.js`](src/data/site.js) to your real domain before launch - canonical and `og:url` are built from it.

Because this is a client-rendered SPA, metadata is set after hydration. Google executes JS and will index it, but if you need per-page metadata in the raw HTML for other crawlers or link previews, add a prerender step (`vite-plugin-prerender`) or move to a framework with static generation.

---

## Deployment

`npm run build` outputs a fully static `dist/` - any static host works. Both config files below are already in the repo, so the project deploys to either platform with no changes.

### Vercel (recommended)

Zero config - it detects Vite automatically.

- Build command: `npm run build`
- Output directory: `dist`

[`vercel.json`](vercel.json) rewrites all paths to `index.html`. **This is required**: without it, loading `/work` directly (or refreshing on it) returns a 404, because the server looks for a file at that path while React Router expects to handle it client-side.

### Netlify / Cloudflare Pages

- Build command: `npm run build`
- Publish directory: `dist`

[`public/_redirects`](public/_redirects) provides the same SPA fallback. Vite copies `public/` into `dist/` verbatim, so it lands at `dist/_redirects` where Netlify expects it.

### GitHub Pages

Works, but needs extra setup: set `base: '/<repo-name>/'` in [`vite.config.js`](vite.config.js), and either copy `dist/index.html` to `dist/404.html` or switch `BrowserRouter` to `HashRouter` in [`src/main.jsx`](src/main.jsx) - GitHub Pages has no rewrite support.

---

## Notes on the wireframe conversion

The original Claude Design export is not tracked in this repo. Behaviour that was wireframe-only has been replaced:

- **Hash routing** (`#work`) is now real paths via React Router.
- **`<button onClick>` navigation** is now `<Link>` / `<NavLink>`, so links are real anchors and the active route gets `aria-current` automatically.
- **The JS `isMobile` resize listener** is now the `menu` (860px) CSS breakpoint. No re-render on resize, no wrong-nav flash on first paint.
- **Non-interactive `<div>` social icons** are now real `<a>` elements with `aria-label` and `rel="noopener noreferrer"`.
- **Marquees** respect `prefers-reduced-motion`, and the duplicated half is `aria-hidden` so screen readers do not hear every client name twice.
- **The logo** was 4250x4250 / 1.9 MB in the export, for a 36px render; `src/assets/logo.png` is a 24 KB resized copy.
- Added a **404 page**, a **skip-to-content link**, and visible focus states.
