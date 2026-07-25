import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { site } from '../../data/site';

function setMeta(selector, attribute, name, content) {
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, name);
    document.head.appendChild(tag);
  }

  tag.setAttribute('content', content);
}

function setCanonical(href) {
  let tag = document.head.querySelector('link[rel="canonical"]');

  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', 'canonical');
    document.head.appendChild(tag);
  }

  tag.setAttribute('href', href);
}

/**
 * Per-page document metadata. Render once at the top of every page component
 * with the `seo` object from src/data/pages.js.
 */
export default function Seo({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:url"]', 'property', 'og:url', `${site.url}${pathname}`);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setCanonical(`${site.url}${pathname}`);
  }, [title, description, pathname]);

  return null;
}
