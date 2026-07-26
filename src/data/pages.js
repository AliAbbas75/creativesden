/**
 * Per-page copy and SEO metadata.
 * Every headline, eyebrow and paragraph on the site is defined here.
 */

export const homePage = {
  seo: {
    title: 'Creatives Den — SEO, Web Development & Digital Marketing Agency',
    description:
      'Local SEO, web development, social media, and content — we build brands that refuse to blend in. Strategy, design, and growth, all under one roof.',
  },
  hero: {
    // Rendered as separate lines in the oversized display heading.
    titleLines: ['CREATIVES', 'DEN'],
    intro: 'Plan. Launch. Scale',
  },
  clients: {
    // Not rendered — describes the client marquee for screen readers.
    label: 'Brands we have worked with',
  },
  work: {
    eyebrow: 'Latest Work',
    title: 'Real projects. Real results.',
    linkLabel: 'More projects',
    // How many projects from projects.js to feature on the home page.
    limit: 8,
  },
  team: {
    eyebrow: 'Team',
    title: 'Meet the team',
  },
  toolkit: {
    eyebrow: 'Our Toolkit',
    label: 'Tools we work with',
  },
};

export const servicesPage = {
  seo: {
    title: 'Services — Creatives Den',
    description:
      'Local SEO, SEO, web development, social media marketing, content, and call center outsourcing — six disciplines built to move a number that matters.',
  },
  hero: {
    eyebrow: 'Services',
    title: 'Six disciplines. One obsession: growth.',
    intro:
      "We help businesses build a digital presence that actually performs. As a full-service digital agency, we bring together SEO, web development, social media marketing, content, and dedicated call support, so every part of your growth strategy works as one, not in pieces.",
  },
  cta: {
    eyebrow: "Let's Talk",
    title: 'Ready to make some noise?',
  },
};

export const workPage = {
  seo: {
    title: 'Work — Creatives Den',
    description:
      "A running record of the brands we've helped get found, get seen, and get paid.",
  },
  hero: {
    eyebrow: 'Work',
    title: 'Every project, no filter.',
    intro: "A running record of the brands we've helped get found, get seen, and get paid.",
  },
};

export const contactPage = {
  seo: {
    title: 'Contact — Creatives Den',
    description:
      "Tell us about your brand and what's not working. We'll get back to you within one business day.",
  },
  hero: {
    eyebrow: 'Contact',
    title: "Let's build something loud.",
    intro:
      "Tell us about your brand and what's not working. We'll get back to you within one business day.",
  },
  form: {
    fields: {
      name: { label: 'Your name', placeholder: 'Your name' },
      email: { label: 'Your email', placeholder: 'Your email' },
      message: { label: 'About your project', placeholder: 'Tell us about your project' },
    },
    submitLabel: 'Send Message',
    submittingLabel: 'Sending…',
    success: {
      title: 'Message sent.',
      body: "Thanks for reaching out — we'll be in touch within one business day.",
    },
    error: {
      title: "That didn't go through.",
      body: 'Something went wrong sending your message. Please try again, or email us directly.',
    },
  },
  info: {
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    followLabel: 'Follow',
  },
};

export const notFoundPage = {
  seo: {
    title: 'Page not found — Creatives Den',
    description: 'The page you were looking for does not exist.',
  },
  hero: {
    eyebrow: 'Error 404',
    title: 'This page went dark.',
    intro: "The page you're after has moved or never existed. Let's get you back on track.",
    linkLabel: 'Back to home',
  },
};
