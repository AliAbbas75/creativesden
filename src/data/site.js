/**
 * Global site details: brand, navigation, contact info, social profiles.
 * Edit here — nothing in this file is duplicated inside components.
 */

export const site = {
  // The wordmark renders as "Creatives Den" with the second word in brand yellow.
  brandLead: 'Creatives',
  brandAccent: 'Den',
  fullName: 'Creatives Den',
  email: 'contact@creativesden.com',
  phone: '(555) 019-2044',
  phoneHref: 'tel:+15550192044',
  // Used to build canonical URLs. Set this to your live domain before deploying.
  url: 'https://creativesden.com',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Contact', to: '/contact' },
];

/** Primary call-to-action label, reused by the header, mobile menu and CTA band. */
export const ctaLabel = 'Get In Touch';

/** `short` is the two-character label drawn inside the circular icon buttons. */
export const socialLinks = [
  { label: 'Instagram', short: 'IG', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/' },
  { label: 'X', short: 'X', href: 'https://x.com/' },
];

export const footer = {
  copyright: (year) => `© ${year} ${site.fullName}. All rights reserved.`,
};
