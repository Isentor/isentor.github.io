import { projects as englishProjects, expertiseAreas as englishExpertise, experienceItems as englishExperience } from './portfolio';
import type { ExpertiseArea } from './portfolio';
import { polishPaths, sitePaths, pageIds } from './site';

export { externalLinks } from './portfolio';

const descriptions = [
  ['Portal o grach, który założyłem w 2005 roku. Działa na autorskim wdrożeniu WordPressa z dwiema mapami interaktywnymi i przeglądarkowym narzędziem do rozwiązywania zamków.', 'Odpowiadam za produkt i architekturę informacji. Zaprojektowałem też wtyczkę, która łączy portal z zewnętrznymi narzędziami redakcji i pozwala zdalnie zarządzać treścią.'],
  ['Kierowałem etapową przebudową portalu, zaczynając od modelu artykułu i adresów, z których czytelnicy już korzystali.', 'Motyw potomny i Grytycy Core obsługują nową stronę główną, wyszukiwarkę całego serwisu, centra gier i pracę redakcji.'],
  ['System, który przygotowuje tygodniowy plan wpisów, wyłapuje powtórzenia i planuje tylko to, co zatwierdził właściciel.', 'Po awarii najpierw sprawdza, co przyjęła zewnętrzna usługa, więc wznawia pracę bez podwójnej wysyłki.'],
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
    need: 'Potrzebujesz nowej strony albo obecny serwis trudno rozwijać, a przebudowa grozi utratą treści i adresów.',
    summary: 'Projektuję i wdrażam strony, portale i serwisy informacyjne. Istniejące modernizuję etapami: przenoszę treści, ustawiam przekierowania, dbam o wersję na telefon i SEO techniczne.',
    proof: [
      ['Tawerna Gothic', 'Portal na nowej platformie z całym archiwum: 1\u00a0017 przeniesionych wpisów i 9\u00a0299 sprawdzonych adresów.'],
      ['Grytycy.pl', 'Etapowa przebudowa: nowy model 451 artykułów, wyszukiwarka i centra gier.'],
    ],
    skills: ['Architektura serwisu i informacji', 'HTML, CSS i JavaScript', 'Responsywny interfejs', 'SEO techniczne', 'Testy dostępności', 'Weryfikacja i wycofywanie wdrożeń', 'Git i GitHub'],
  },
  'wordpress-engineering': {
    title: 'WordPress, motywy, wtyczki i integracje',
    need: 'Masz WordPressa, ale zespół dopasowuje się do wtyczek i ręcznie przekleja treści.',
    summary: 'Rozwijam istniejące strony na WordPressie, prowadzę migracje i buduję to, czego nie dają gotowe rozwiązania: motywy, wtyczki, narzędzia dla redakcji i połączenia z innymi systemami.',
    proof: [
      ['Grytycy Core', 'Zaplecze portalu Grytycy.pl: zarządza strukturą artykułów, zasila stronę główną i centra gier, obsługuje SEO oraz zdalną pracę redakcji.'],
      ['Tawerna Gothic Bridge', 'Integruje WordPress z zewnętrznymi narzędziami redakcyjnymi, umożliwiając zdalne zarządzanie treściami, multimediami, działami i menu oraz kontrolowane migracje.'],
    ],
    skills: ['WordPress, PHP i MySQL', 'Modelowanie treści i walidacja migracji', 'Własne wtyczki i motywy', 'WordPress REST API', 'WooCommerce'],
  },
  'automation-engineering': {
    title: 'Automatyzacja procesów i orkiestracja AI',
    need: 'Zespół ręcznie powtarza te same kroki i prędzej czy później któryś umyka.',
    summary: 'Rozpisuję proces i automatyzuję to, co się w nim powtarza: przygotowanie materiałów, przepływ danych, terminy i kontrolę jakości. Agenci AI mają konkretne zadania i granice, a w ustalonych miejscach decyduje człowiek.',
    proof: [
      ['Dyrygent', 'Prowadzi z agentami AI wieloetapową pracę redakcji, od researchu po materiały do publikacji: rozdziela zadania, kontroluje jakość i wznawia przerwaną pracę. Wynik zatwierdza człowiek.'],
      ['Automatyzacja publikacji treści', 'Układa tygodniowy plan wpisów w mediach społecznościowych i po zgodzie właściciela wprowadza go do usługi, która je publikuje.'],
    ],
    skills: ['Aplikacje w Pythonie', 'REST API', 'Transakcje SQLite', 'Harmonogramy i kolejki', 'Przetwarzanie i walidacja danych', 'Procesy zatwierdzania', 'Integralność danych i deduplikacja', 'Testy integracyjne i kontraktowe', 'Odzyskiwanie stanu'],
  },
  'interactive-applications': {
    title: 'Aplikacje internetowe i przetwarzanie danych',
    need: 'Dane leżą w plikach i osobnych systemach, więc trudno coś w nich znaleźć i wykorzystać.',
    summary: 'Projektuję dedykowane aplikacje internetowe, które porządkują dane z różnych źródeł i pozwalają klientom lub pracownikom korzystać z nich w jednym miejscu.',
    proof: [
      ['Mapa Archolos', 'Pliki gry zamienione w atlas z wyszukiwarką: 16 arkuszy i 2\u00a0371 stron przedmiotów.'],
      ['Lockpicker', 'Gracz podaje wskazówki i dostaje ruchy, które otwierają zamek. Zaprojektowałem interfejs przeglądarkowy wykorzystujący algorytm Kamila Cieślika (licencja MIT).'],
    ],
    skills: ['Leaflet', 'Ekstrakcja i transformacja danych', 'Kafle i rendering map', 'Wyszukiwanie i filtrowanie', 'Wersjonowane dane i odtwarzalne wydania'],
  },
  'media-production': {
    title: 'Automatyzacja produkcji audiowizualnej',
    summary: 'Regularne filmy to dużo powtarzalnej kontroli: źródła, napisy, dźwięk, wersje językowe. Układam proces, w którym narzędzia wyłapują błędy, a człowiek ocenia obraz i dźwięk.',
    proof: [],
    skills: ['Automatyzacja obróbki mediów', 'Walidacja źródeł i transkrypcji', 'Synchronizacja napisów i dubbingu', 'Kontrola podglądu i renderu', 'Weryfikacja plików końcowych'],
  },
  'data-and-commerce': {
    title: 'E-commerce, SEO i analityka biznesowa',
    summary: 'Prowadziłem własny sklep, więc znam ofertę, karty produktów, ceny i realizację zamówień od strony właściciela. Uporządkuję karty i SEO oraz ustawię pomiar w GA4, żeby było widać, co sprawdzić najpierw.',
    proof: [
      ['Własny sklep Shopify', 'Asortyment, karty produktów, promocje i realizacja zamówień.'],
      ['Grytycy.pl', 'SEO techniczne i GA4 włączane po zgodzie użytkownika.'],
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
  { context: 'Od 2002 roku', title: 'Strony, CMS i produkty cyfrowe', description: 'Zaczynałem od stron i blogów. Dziś odpowiadam za całe portale: kierunek produktu, architekturę treści, wdrożenia WordPressa, migracje, SEO i utrzymanie.' },
  { context: 'Własna działalność', title: 'Właściciel sklepu Shopify', description: 'Zbudowałem i prowadziłem własny sklep. Zajmowałem się asortymentem, kartami produktów, cenami, promocjami, SEO i analityką, a realizację zamówień koordynowałem z zewnętrzną drukarnią.' },
  { context: 'Aktualne projekty', title: 'Oprogramowanie, aplikacje i automatyzacja', description: 'Projektuję wtyczki, aplikacje przeglądarkowe i procesy z agentami AI. Ustalam wymagania, kieruję realizacją, testuję integracje i zatwierdzam wydania.' },
];
export const experienceItems = englishExperience.map((item, index) => ({ ...item, ...experience[index] }));
