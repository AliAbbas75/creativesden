/** Portfolio projects — one entry per case study shown on the Home and Work pages. */

import manchesterTaxi from '../assets/projects/manchester-taxi.jpg';
import allMetalsScrap from '../assets/projects/all-metals-scrap.jpg';
import omegaLongevity from '../assets/projects/omega-longevity.jpg';
import remindoo from '../assets/projects/remindoo.jpg';
import eagle from '../assets/projects/eagle.jpg';
import bedQuarter from '../assets/projects/bed-quarter.jpg';
import accotax from '../assets/projects/accotax.jpg';
import manchesterAirportTrips from '../assets/projects/manchester-airport-trips.jpg';

export const projects = [
  {
    name: 'Manchester Taxi',
    url: 'https://www.manchestertaxi.com/',
    tags: ['Web Development', 'SEO', 'Local SEO'],
    loc: 'UK',
    image: manchesterTaxi,
  },
  {
    name: 'All Metals Scrap',
    url: 'https://www.allmetalsscrap.com.au/',
    tags: ['Local SEO', 'Web Development'],
    loc: 'AU',
    image: allMetalsScrap,
  },
  {
    name: 'Omega Longevity',
    url: 'https://omegalongevity.com/',
    tags: ['Software Development', 'Web Design'],
    loc: 'US',
    image: omegaLongevity,
  },
  {
    name: 'Remindoo',
    url: 'https://remindoo.co/',
    tags: ['Software Development', 'Web Design'],
    loc: 'UK',
    image: remindoo,
  },
  {
    name: 'Eagle.cool',
    url: 'https://eagle.cool/',
    tags: ['Content Marketing', 'SEO'],
    loc: 'TW',
    image: eagle,
  },
  {
    name: 'Bed Quarter',
    url: 'https://bedquarter.com/',
    tags: ['Web Design', 'UI/UX'],
    loc: 'SA',
    image: bedQuarter,
  },
  {
    name: 'Accotax',
    url: 'https://accotax.co.uk/',
    tags: ['Web Development', 'Software Development'],
    loc: 'UK',
    image: accotax,
  },
  {
    name: 'Manchester Airport Trips',
    url: 'https://www.manchesterairporttrips.com/',
    tags: ['Web Design', 'SEO', 'Content Marketing'],
    loc: 'UK',
    image: manchesterAirportTrips,
  },
];

/** Unique tag list, in first-seen order — powers the work-grid filter pills. */
export const projectTags = [...new Set(projects.flatMap((project) => project.tags))];
