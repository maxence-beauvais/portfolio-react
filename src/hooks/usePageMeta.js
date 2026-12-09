import { useEffect } from 'react';

const SITE_URL = 'https://maxence-beauvais-portfolio.netlify.app';

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

// Met à jour le titre de l'onglet, la meta description et l'URL canonique
// de la page affichée (utile pour le référencement de chaque page).
export default function usePageMeta({ title, description, path }) {
  useEffect(() => {
    if (title) document.title = title;

    if (description) {
      setTag('meta[name="description"]', () => {
        const m = document.createElement('meta');
        m.setAttribute('name', 'description');
        return m;
      }, 'content', description);
    }

    if (path !== undefined) {
      setTag('link[rel="canonical"]', () => {
        const l = document.createElement('link');
        l.setAttribute('rel', 'canonical');
        return l;
      }, 'href', SITE_URL + path);
    }
  }, [title, description, path]);
}
