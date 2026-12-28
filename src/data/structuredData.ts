import { externalLinks } from './portfolio';
import { homeCopy } from './homeCopy';
import { pagePath, type Language, type PageId } from './site';

/** JSON-LD built only from facts visible on the site. No ratings, clients, addresses or company data. */
export function structuredData(input: { site: URL; page: PageId; lang: Language; title: string; description: string; url: string }) {
  const { site, page, lang, title, description, url } = input;
  const personId = new URL('#person', site).href;
  const websiteId = new URL('#website', site).href;
  const focus = homeCopy[lang].focus;
  const person = {
    '@type': 'Person',
    '@id': personId,
    name: 'Maurycy Pytel',
    url: new URL(pagePath('home', lang), site).href,
    sameAs: [externalLinks.github, externalLinks.linkedin],
    knowsAbout: [focus.web.title, focus.automation.title, focus.apps.title],
  };
  const website = { '@type': 'WebSite', '@id': websiteId, name: 'Maurycy Pytel', url: new URL('/', site).href, inLanguage: ['en', 'pl'] };
  const home = page === 'home';
  const webPage = {
    '@type': home ? 'ProfilePage' : 'WebPage',
    '@id': url + '#webpage',
    url,
    name: title,
    description,
    inLanguage: lang,
    isPartOf: { '@id': websiteId },
    ...(home ? { mainEntity: { '@id': personId } } : { author: { '@id': personId } }),
  };
  // The short offer page also names the service it describes. Provider is the person; no prices or areas are claimed.
  const service = page === 'offer'
    ? [{ '@type': 'Service', '@id': url + '#service', name: title, description, url, provider: { '@id': personId }, serviceType: [focus.web.title, focus.automation.title, focus.apps.title], availableLanguage: ['en', 'pl'] }]
    : [];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [website, person, webPage, ...service] }).replaceAll('<', '\\u003c');
}
