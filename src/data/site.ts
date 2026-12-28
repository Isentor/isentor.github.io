export const sitePaths = {
  home: '/',
  tawerna: '/projects/tawerna-gothic/',
  grytycy: '/projects/grytycy/',
  publishing: '/projects/content-publishing-automation/',
  orchestration: '/projects/ai-workflow-orchestration/',
  offer: '/services/',
} as const;

export const applicationLinks = {
  remake: 'https://interactivemap.tawerna-gothic.pl/',
  archolos: 'https://interactivemap-archolos.tawerna-gothic.pl/',
  archolosCatalogue: 'https://interactivemap-archolos.tawerna-gothic.pl/przedmioty.html',
  lockpicker: 'https://lockpicker.tawerna-gothic.pl/',
} as const;

export const grytycyHubUrl = 'https://grytycy.pl/gry/gta-vi/';

export const grytycyHomeCapture = {
  desktop: '/projects/portfolio-v2/grytycy-home-current-desktop.webp',
  mobile: '/projects/portfolio-v2/grytycy-home-current-mobile.webp',
  alt: 'Current Grytycy.pl homepage showing its navigation, lead story and earlier articles',
  caption: 'Current Grytycy.pl homepage. Article artwork was replaced with Grytycy branding for this capture.',
  pl: { alt: 'Aktualna strona główna Grytycy.pl z nawigacją, głównym materiałem i wcześniejszymi artykułami', caption: 'Aktualna strona główna Grytycy.pl. Na potrzeby zrzutu ilustracje artykułów zastąpiono grafiką Grytycy.pl.' },
} as const;

export const grytycyNotFoundCapture = {
  desktop: '/projects/portfolio-v2/grytycy-404-desktop.webp',
  mobile: '/projects/portfolio-v2/grytycy-404-mobile.webp',
  alt: 'Grytycy.pl custom 404 page with site search and links to the main sections',
  caption: 'Live Grytycy.pl capture. The custom 404 template gives readers a way back through search and topic links.',
  pl: { alt: 'Własna strona 404 Grytycy.pl z wyszukiwarką i linkami do głównych działów', caption: 'Zrzut działającego Grytycy.pl. Strona 404 pomaga wrócić do treści przez wyszukiwarkę i linki do działów.' },
} as const;

export const archolosCapture = {
  src: '/projects/portfolio-v3/archolos-1280.webp',
  srcset: '/projects/portfolio-v3/archolos-720.webp 720w, /projects/portfolio-v3/archolos-1280.webp 1280w',
  alt: 'Archolos interactive map with item categories, search and numbered marker groups',
  caption: 'Live application, December 2026. Map artwork from The Chronicles of Myrtana: Archolos.',
  pl: { alt: 'Interaktywna mapa Archolos z kategoriami, wyszukiwarką i grupami znaczników', caption: 'Działająca aplikacja, grudzień 2026. Podkład mapy pochodzi z modyfikacji Kroniki Myrtany: Archolos.' },
} as const;

export const archolosRelease = {
  version: '0.6.9',
  mapSheets: 16,
  itemPages: 2371,
} as const;

export const lockpickerSolver = {
  author: 'Kamil Cieślik',
  license: 'MIT',
  source: 'https://github.com/kamilcieslik/gothic-remake-lockbreaker',
} as const;

export type Language = 'en' | 'pl';
export type PageId = keyof typeof sitePaths;

export const polishPaths: Record<PageId, string> = {
  home: '/pl/',
  tawerna: '/pl/projekty/tawerna-gothic/',
  grytycy: '/pl/projekty/grytycy/',
  publishing: '/pl/projekty/automatyzacja-publikacji/',
  orchestration: '/pl/projekty/orkiestracja-ai/',
  offer: '/pl/oferta/',
};

export const pageIds = Object.keys(sitePaths) as PageId[];

export function pagePath(page: PageId, language: Language) {
  return language === 'pl' ? polishPaths[page] : sitePaths[page];
}

export function pageId(pathname: string): PageId {
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  const page = pageIds.find(id => sitePaths[id] === path || polishPaths[id] === path);
  if (!page) throw new Error('Unmapped portfolio page: ' + pathname);
  return page;
}
