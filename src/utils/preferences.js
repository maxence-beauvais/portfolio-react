// Langue et thème par défaut, d'après les réglages de l'appareil.
// Seul un choix fait par le visiteur est enregistré : tant qu'il ne choisit rien, le site suit l'appareil.

export const CLE_LANGUE = 'langue-choisie';
export const CLE_THEME = 'theme-choisi'; // aussi utilisée dans index.html

// Français si le navigateur le demande, anglais sinon.
// Les robots des moteurs de recherche se présentent souvent en anglais :
// ils gardent le français, pour que le site reste référencé en français.
export function langueParDefaut() {
  if (/bot|crawl|spider/i.test(navigator.userAgent)) return 'fr';
  const langues = navigator.languages?.length ? navigator.languages : [navigator.language || 'fr'];
  return langues.some((l) => l.toLowerCase().startsWith('fr')) ? 'fr' : 'en';
}

export const themeSombreAppareil = () => window.matchMedia('(prefers-color-scheme: dark)');
