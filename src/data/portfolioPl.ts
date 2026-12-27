import { projects as englishProjects, expertiseAreas as englishExpertise, experienceItems as englishExperience } from './portfolio';
import type { ExpertiseArea } from './portfolio';
import { polishPaths, sitePaths, pageIds } from './site';

export { externalLinks } from './portfolio';

const descriptions = [
  ['Portal o grach, który założyłem w 2005 roku. Działa na autorskim wdrożeniu WordPressa z dwiema mapami interaktywnymi i przeglądarkowym narzędziem do rozwiązywania zamków.', 'Odpowiadam za produkt i architekturę informacji. Projektuję też narzędzia publikacyjne, które sprawdzają wynik zmian zapisanych w WordPressie.'],
  ['Kierowałem etapową przebudową portalu, zaczynając od modelu artykułu i adresów, z których czytelnicy już korzystali.', 'Motyw potomny i Grytycy Core obsługują nową stronę główną, wyszukiwarkę całego serwisu i centra gier grupujące powiązane teksty.'],
  ['Proces w Pythonie, który waliduje treści, planuje zatwierdzone publikacje i sprawdza, co zapisała usługa zewnętrzna.', 'Przed wysłaniem zapisuje zamiar, a po braku odpowiedzi odczytuje stan usługi, by bezpiecznie wznowić pracę.'],
];

export const projects = englishProjects.map((project, index) => {
  const page = pageIds.find(id => sitePaths[id] === project.caseStudyUrl);
  const [description, details] = descriptions[index];
  return { ...project, name: page === 'publishing' ? 'Automatyzacja publikacji treści' : project.name, description, details,
    caseStudyUrl: page ? polishPaths[page] : undefined, caseStudyLabel: 'Zobacz studium przypadku', liveLabel: 'Otwórz serwis' };
});

const expertise: Record<string, { title: string; summary: string; proof: [label: string, text: string][]; skills: string[] }> = {
  'web-development': {
    title: 'Strony internetowe i produkty cyfrowe',
    summary: 'Projektuję i wdrażam strony firmowe, portale i serwisy informacyjne. Przy modernizacji porządkuję strukturę, przenoszę treści, dbam o stare adresy, wersję na telefon i SEO techniczne.',
    proof: [
      ['Tawerna Gothic', 'Portal przebudowany razem z archiwum: 1\u00a0017 wpisów i 9\u00a0299 sprawdzonych adresów.'],
      ['Grytycy.pl', 'Portal z 451 przeniesionymi artykułami, modernizowany etapami.'],
    ],
    skills: ['Architektura serwisu i informacji', 'HTML, CSS i JavaScript', 'Responsywny interfejs', 'SEO techniczne', 'Testy dostępności', 'Weryfikacja i wycofywanie wdrożeń', 'Git i GitHub'],
  },
  'wordpress-engineering': {
    title: 'WordPress, motywy, wtyczki i integracje',
    summary: 'Gdy gotowa wtyczka nie wystarcza, tworzę motywy, wtyczki i integracje REST API dopasowane do pracy Twojego zespołu.',
    proof: [
      ['Grytycy Core', 'Jedna wtyczka do szkiców, miniatur kart i centrów gier.'],
      ['Tawerna Gothic Bridge', 'Potwierdza, że WordPress zapisał zatwierdzoną zmianę.'],
    ],
    skills: ['WordPress, PHP i MySQL', 'Modelowanie treści i walidacja migracji', 'Własne wtyczki i motywy', 'WordPress REST API', 'WooCommerce'],
  },
  'automation-engineering': {
    title: 'Automatyzacja procesów i orkiestracja AI',
    summary: 'Rozpisuję proces i automatyzuję powtarzalne kroki: przepływ danych, integracje, harmonogramy i kontrolę jakości. Agenci AI dostają konkretne zadania i granice, a w ustalonych miejscach decyduje człowiek.',
    proof: [
      ['Dyrygent', 'Przydziela zadania agentom AI i zatrzymuje się do odbioru przez człowieka.'],
      ['Automatyzacja publikacji treści', 'Sprawdza stan usługi, zanim ponowi próbę.'],
    ],
    skills: ['Aplikacje w Pythonie', 'REST API', 'Transakcje SQLite', 'Harmonogramy i kolejki', 'Przetwarzanie i walidacja danych', 'Procesy zatwierdzania', 'Integralność danych i deduplikacja', 'Testy integracyjne i kontraktowe', 'Odzyskiwanie stanu'],
  },
  'interactive-applications': {
    title: 'Aplikacje internetowe i przetwarzanie danych',
    summary: 'Z danych w plikach i innych systemach buduję aplikacje działające w przeglądarce: katalogi, wyszukiwarki, kalkulatory, mapy i konfiguratory.',
    proof: [
      ['Mapa Archolos', '16 arkuszy mapy i katalog z 2\u00a0371 stronami przedmiotów.'],
      ['Lockpicker', 'Kalkulator w przeglądarce, który wyznacza kolejność ruchów.'],
    ],
    skills: ['Leaflet', 'Ekstrakcja i transformacja danych', 'Kafle i rendering map', 'Wyszukiwanie i filtrowanie', 'Wersjonowane dane i odtwarzalne wydania'],
  },
  'media-production': {
    title: 'Automatyzacja produkcji audiowizualnej',
    summary: 'Tworzę narzędzia, które przygotowują materiały, synchronizują dźwięk i napisy, renderują wideo i sprawdzają gotowe pliki.',
    proof: [],
    skills: ['Automatyzacja obróbki mediów', 'Walidacja źródeł i transkrypcji', 'Synchronizacja napisów', 'Kontrola podglądu i renderu', 'Weryfikacja plików końcowych'],
  },
  'data-and-commerce': {
    title: 'E-commerce, SEO i analityka biznesowa',
    summary: 'Znam sklep od strony właściciela: ofertę, karty produktów i ceny. Pomagam w SEO, arkuszach i GA4, żeby było widać, co poprawić najpierw.',
    proof: [
      ['Własny sklep Shopify', 'Asortyment, karty produktów, promocje i realizacja zamówień.'],
      ['Grytycy.pl', 'SEO techniczne i GA4 uruchamiane za zgodą w działającym serwisie.'],
    ],
    skills: ['Shopify i obsługa e-commerce', 'Architektura oferty i treści', 'SEO i pozyskiwanie ruchu', 'GA4 i Google Search Console', 'SQL, Excel, raportowanie i dashboardy', 'Kampanie cyfrowe i praca z mediami społecznościowymi'],
  },
};
export const expertiseAreas: ExpertiseArea[] = englishExpertise.map(area => {
  const translation = expertise[area.id];
  if (!translation || translation.proof.length !== area.proof.length) throw new Error('Incomplete Polish expertise area: ' + area.id);
  return { ...area, ...translation, proof: area.proof.map((item, index) => ({ ...item, label: translation.proof[index][0], text: translation.proof[index][1] })) };
});

const experience = [
  { context: 'Od 2002 roku', title: 'Strony, CMS i produkty cyfrowe', description: 'Zaczynałem od stron i blogów. Z czasem doszły własne wdrożenia WordPressa, architektura treści, migracje, SEO i odpowiedzialność za produkt.' },
  { context: 'Własna działalność', title: 'Właściciel sklepu Shopify', description: 'Zbudowałem i prowadziłem własny sklep. Zajmowałem się asortymentem, kartami produktów, cenami, promocjami, SEO i analityką, a realizację zamówień koordynowałem z zewnętrzną drukarnią.' },
  { context: 'Aktualne projekty', title: 'Oprogramowanie, aplikacje i automatyzacja', description: 'Rozwijam wtyczki, aplikacje przeglądarkowe i procesy przetwarzania danych. Projektuję obieg publikacji i pracy agentów AI oraz testuję integracje.' },
];
export const experienceItems = englishExperience.map((item, index) => ({ ...item, ...experience[index] }));
