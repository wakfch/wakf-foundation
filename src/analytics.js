// Google Analytics 4, chargé uniquement avec le consentement du visiteur (bannière de cookies).
// Aucun script Google n'est chargé tant que le visiteur n'a pas cliqué sur « Accepter ».
export const GA_ID = 'G-RD5D79WFEC';
const CONSENT_KEY = 'wakef_cookies';
// Événement émis par le lien « Gérer les cookies » pour rouvrir la bannière
export const OPEN_COOKIE_SETTINGS = 'wakef:open-cookie-settings';

let loaded = false;

export const getConsent = () => {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
};

export const setConsent = (value) => {
  try { localStorage.setItem(CONSENT_KEY, value); } catch { /* stockage indisponible : le choix vaut pour cette visite */ }
};

// Charge gtag.js une seule fois. La page vue initiale et les changements de page de l'application
// sont comptés par la mesure améliorée de GA4 (événements d'historique du navigateur) :
// le site n'envoie donc aucun page_view lui-même, pour éviter tout doublon.
export function loadAnalytics() {
  window[`ga-disable-${GA_ID}`] = false;
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

// Retrait du consentement : arrête immédiatement l'envoi de données et supprime les cookies de Google Analytics
export function disableAnalytics() {
  window[`ga-disable-${GA_ID}`] = true;
  const names = ['_ga', `_ga_${GA_ID.replace(/^G-/, '')}`];
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}
