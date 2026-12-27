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

const expertise: Record<string, Omit<ExpertiseArea, 'id'>> = {
  'web-development': {
    title: 'Strony internetowe i produkty cyfrowe',
    need: 'Zaczynasz od zera albo masz stronę, na której trudno cokolwiek znaleźć.',
    summary: 'Planuję, jak odwiedzający dojdą do tego, po co przyszli, i buduję wokół tego stronę na telefon i komputer. Przy przebudowie przenoszę treści i przekierowuję stare adresy.',
    result: 'Strona, po której łatwo się poruszać, z przeniesionymi treściami i sprawdzonymi starymi linkami.',
    proof: [
      { label: 'Tawerna Gothic', href: '#tawerna', text: '1\u00a0017 wpisów przeniesionych do nowego serwisu i 9\u00a0299 sprawdzonych adresów.' },
    ],
    skills: ['Architektura serwisu i informacji', 'HTML, CSS i JavaScript', 'Responsywny interfejs', 'SEO techniczne', 'Testy dostępności', 'Weryfikacja i wycofywanie wdrożeń', 'Git i GitHub'],
  },
  'wordpress-engineering': {
    title: 'WordPress, motywy, wtyczki i integracje',
    need: 'WordPress nie robi tego, czego potrzebujesz, a kolejna gotowa wtyczka tego nie załatwi.',
    summary: 'Tworzę motywy i wtyczki dopasowane do Twojego sposobu pracy, łączę WordPressa z innymi systemami i przenoszę treści ze starszej strony.',
    result: 'Narzędzia dopasowane do pracy redakcji i zmiany, które można sprawdzić po zapisie.',
    proof: [
      { label: 'Grytycy.pl', href: '#grytycy', text: 'Grytycy Core łączy szkice, miniatury kart i centra gier w jednej wtyczce.' },
      { label: 'Tawerna Gothic', href: '#tawerna', text: 'Tawerna Gothic Bridge sprawdza, czy WordPress zapisał zatwierdzony szkic lub aktualizację.' },
    ],
    skills: ['WordPress, PHP i MySQL', 'Modelowanie treści i walidacja migracji', 'Własne wtyczki i motywy', 'WordPress REST API', 'WooCommerce'],
  },
  'automation-engineering': {
    title: 'Automatyzacja procesów i orkiestracja AI',
    need: 'Ktoś w zespole ciągle przepisuje te same dane, pilnuje terminów i sprawdza, czy wszystko się wysłało.',
    summary: 'Rozpisuję proces, automatyzuję powtarzalne kroki i zaznaczam miejsca, w których decyduje człowiek. Jeśli mają w nim pracować agenci AI, określam, co wolno im zrobić, a co muszą oddać do akceptacji.',
    result: 'Mniej ręcznej pracy oraz zapis tego, co zatwierdzono, co wykonano i skąd wznowić pracę po błędzie.',
    proof: [
      { label: 'Automatyzacja publikacji treści', href: '#publishing', text: 'Pełny tydzień postów zaplanowany i potwierdzony w usłudze pozycja po pozycji.' },
      { label: 'Dyrygent', href: '#orchestration', text: '12 ścieżek do specjalistów sprawdzonych w Codexie do pierwszego punktu odbioru. Decyzje zatwierdza człowiek.' },
    ],
    skills: ['Aplikacje w Pythonie', 'REST API', 'Transakcje SQLite', 'Harmonogramy i kolejki', 'Przetwarzanie i walidacja danych', 'Procesy zatwierdzania', 'Integralność danych i deduplikacja', 'Testy integracyjne i kontraktowe', 'Odzyskiwanie stanu'],
  },
  'interactive-applications': {
    title: 'Aplikacje interaktywne i inżynieria danych',
    need: 'Masz dane w plikach albo w innym systemie, ale ludzie nie mają jak z nich skorzystać.',
    summary: 'Wyodrębniam i porządkuję dane, a potem buduję na nich aplikację w przeglądarce: mapę, katalog, wyszukiwarkę albo kalkulator.',
    result: 'Użytkownik sam znajduje odpowiedź, filtruje wyniki i wysyła link. Kolejna aktualizacja danych przechodzi ten sam sprawdzony proces.',
    proof: [
      { label: 'Mapa Archolos', href: '#archolos-title', text: '16 arkuszy mapy i katalog z 2\u00a0371 stronami przedmiotów.' },
      { label: 'Mapa Gothic Remake', href: '#remake-title', text: 'Kolonia i pięć podmap w jednej wyszukiwarce.' },
    ],
    skills: ['Leaflet', 'Ekstrakcja i transformacja danych', 'Kafle i rendering map', 'Wyszukiwanie i filtrowanie', 'Wersjonowane dane i odtwarzalne wydania'],
  },
  'media-production': {
    title: 'Automatyzacja produkcji audiowizualnej',
    need: 'Przy każdym filmie wracają te same czynności: przegląd źródeł, napisy, eksport i kontrola plików.',
    summary: 'Automatyzuję te etapy i dostosowuję oprogramowanie, z którego już korzystasz. Także pod krótkie, pionowe formaty, z układem sprawdzanym na ekranach telefonów.',
    result: 'Napisy, kadr i długość dźwięku są sprawdzane, zanim plik wyjdzie dalej. Ostatni odsłuch należy do człowieka.',
    proof: [],
    skills: ['Automatyzacja obróbki mediów', 'Walidacja źródeł i transkrypcji', 'Synchronizacja napisów', 'Kontrola podglądu i renderu', 'Weryfikacja plików końcowych'],
  },
  'data-and-commerce': {
    title: 'E-commerce, analityka i rozwój biznesowy',
    need: 'Prowadzisz sklep lub serwis i nie wiesz, co poprawić najpierw.',
    summary: 'Porządkuję ofertę i karty produktów, uruchamiam GA4 i Google Search Console z obsługą zgody na pomiar, a na podstawie danych ustalam kolejność zmian.',
    result: 'Lista zmian ułożona według ważności i oparta na danych o ofercie, ruchu i wyszukiwaniu.',
    proof: [
      { label: 'Własny sklep Shopify', href: '#experience', text: 'Asortyment, karty produktów, ceny, promocje, SEO i realizacja zamówień.' },
      { label: 'Grytycy.pl', href: '#grytycy', text: 'SEO techniczne i GA4 uruchamiane za zgodą użytkownika w działającym serwisie.' },
    ],
    skills: ['Shopify i obsługa e-commerce', 'Architektura oferty i treści', 'SEO i pozyskiwanie ruchu', 'GA4 i Google Search Console', 'SQL, Excel, raportowanie i dashboardy', 'Kampanie cyfrowe i praca z mediami społecznościowymi'],
  },
};
export const expertiseAreas: ExpertiseArea[] = englishExpertise.map(area => {
  const translation = expertise[area.id];
  if (!translation) throw new Error('Missing Polish expertise area: ' + area.id);
  return { id: area.id, ...translation };
});

const experience = [
  { context: 'Od 2002 roku', title: 'Strony, CMS i produkty cyfrowe', description: 'Od 2002 roku tworzę strony, prowadzę blogi i zarządzam treścią cyfrową. Z czasem doszły własne wdrożenia WordPressa, architektura treści, migracje, SEO i odpowiedzialność za produkt. Dziś prowadzę wdrożenia od pomysłu po kontrolę po uruchomieniu: ustalam zakres, podejmuję decyzje i planuję, jak wycofać zmianę, gdy coś pójdzie nie tak.' },
  { context: 'Własna działalność', title: 'Właściciel sklepu Shopify', description: 'Samodzielnie zbudowałem i prowadziłem sklep Shopify. Zarządzałem asortymentem, kartami produktów, cenami i promocjami. Korzystałem z SEO i analityki przy pozyskiwaniu ruchu, a realizację zamówień koordynowałem z zewnętrzną drukarnią. Znam więc sklep także od strony właściciela.' },
  { context: 'Obecna praca', title: 'Oprogramowanie, aplikacje i automatyzacja', description: 'Rozwijam wtyczki, aplikacje przeglądarkowe i procesy przetwarzania danych. Projektuję też procesy publikacji i pracy agentów, testuję integracje oraz sprawdzam wydania przed oddaniem ich do użytku.' },
];
export const experienceItems = englishExperience.map((item, index) => ({ ...item, ...experience[index] }));
