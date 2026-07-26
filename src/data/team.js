/**
 * Team members shown on the home page.
 * `initials` fills the avatar circle when a member has no `image`.
 * `imagePosition` (CSS object-position) recenters off-center source photos —
 * most of these are candid shots, not studio headshots.
 * `linkedin` is optional (badge is hidden without it).
 */

import meerKaleem from '../assets/team/meer-kaleem.jpg';
import aliAbbas from '../assets/team/ali-abbas.jpg';
import hamza from '../assets/team/hamza.jpg';
import saleem from '../assets/team/saleem.jpg';
import abdurRehmanKhalid from '../assets/team/abdur-rehman-khalid.jpg';

export const team = [
  {
    name: 'Meer Kaleem',
    role: 'Founder',
    initials: 'MK',
    image: meerKaleem,
    imagePosition: '50% 30%',
  },
  {
    name: 'Ali Abbas',
    role: 'Co-Founder',
    initials: 'AA',
    image: aliAbbas,
    imagePosition: '50% 25%',
  },
  {
    name: 'Hamza',
    role: 'Business Development Manager',
    initials: 'H',
    image: hamza,
    imagePosition: '50% 35%',
  },
  {
    name: 'Saleem',
    role: 'SEO Manager',
    initials: 'S',
    image: saleem,
    imagePosition: '38% 30%',
  },
  {
    name: 'Abdur Rehman Khalid',
    role: 'Full Stack Engineer',
    initials: 'AK',
    image: abdurRehmanKhalid,
    imagePosition: '50% 38%',
  },
];
