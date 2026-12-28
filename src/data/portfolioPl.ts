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

const expertise: Record<string, { title: string; need?: string; summary: string; proof: [label: string, text: string][]; skills: string[] }> = {
  'web-development': {
    title: 'Strony internetowe i produkty cyfrowe',
    need: 'Potrzebujesz strony firmowej lub portalu albo obecny serwis trudno rozwijać i przeszukiwać.',
    summary: 'Projektuję i wdrażam strony firmowe, portale i serwisy informacyjne. Przy modernizacji porządkuję strukturę, przenoszę treści oraz dbam o stare adresy, wersję na telefon i SEO techniczne.',
    proof: [
      ['Tawerna Gothic', 'Przebudowa na WordPressie bez utraty archiwum: 1\u00a0017 przeniesionych wpisów i 9\u00a0299 sprawdzonych adresów.'],
      ['Grytycy.pl', 'Portal z 451 przeniesionymi artykułami, modernizowany etapami.'],
    ],
    skills: ['Architektura serwisu i informacji', 'HTML, CSS i JavaScript', 'Responsywny interfejs', 'SEO techniczne', 'Testy dostępności', 'Weryfikacja i wycofywanie wdrożeń', 'Git i GitHub'],
  },
  'wordpress-engineering': {
    title: 'WordPress, motywy, wtyczki i integracje',
    need: 'Gotowa wtyczka nie pasuje do tego, jak pracuje Twój zespół.',
    summary: 'Tworzę motywy i wtyczki WordPressa oraz integracje REST API dopasowane do Twojego procesu.',
    proof: [
      ['Grytycy Core', 'Jedna wtyczka do szkiców, miniatur kart i centrów gier.'],
      ['Tawerna Gothic Bridge', 'Potwierdza, że WordPress zapisał zatwierdzoną zmianę.'],
    ],
    skills: ['WordPress, PHP i MySQL', 'Modelowanie treści i walidacja migracji', 'Własne wtyczki i motywy', 'WordPress REST API', 'WooCommerce'],
  },
  'automation-engineering': {
    title: 'Automatyzacja procesów i orkiestracja AI',
    need: 'Zespół ręcznie powtarza te same kroki i prędzej czy później któryś umyka.',
    summary: 'Rozpisuję proces i automatyzuję powtarzalne kroki: przepływ danych, integracje, harmonogramy i kontrolę jakości. Agenci AI dostają konkretne zadania i granice, a w ustalonych miejscach decyduje człowiek.',
    proof: [
      ['Dyrygent', 'Przydziela zadania agentom AI i czeka, aż człowiek zatwierdzi wynik.'],
      ['Automatyzacja publikacji treści', 'Sprawdza stan usługi, zanim ponowi próbę.'],
    ],
    skills: ['Aplikacje w Pythonie', 'REST API', 'Transakcje SQLite', 'Harmonogramy i kolejki', 'Przetwarzanie i walidacja danych', 'Procesy zatwierdzania', 'Integralność danych i deduplikacja', 'Testy integracyjne i kontraktowe', 'Odzyskiwanie stanu'],
  },
  'interactive-applications': {
    title: 'Aplikacje internetowe i przetwarzanie danych',
    need: 'Dane leżą w plikach i osobnych systemach, więc trudno coś w nich znaleźć i wykorzystać.',
    summary: 'Buduję z nich aplikacje działające w przeglądarce: katalogi, wyszukiwarki, kalkulatory, mapy i konfiguratory.',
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
