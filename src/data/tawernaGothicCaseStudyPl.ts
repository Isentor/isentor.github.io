import * as en from './tawernaGothicCaseStudy';

export const caseStudySeo = {
  title: 'Tawerna Gothic: migracja na WordPress | Maurycy Pytel',
  description: 'Przebudowa wieloletniego portalu Tawerna Gothic na WordPressie: architektura informacji, weryfikacja migracji i rozwój wspierany przez AI.',
};

export const hero = {
  ...en.hero,
  label: 'SERWIS INTERNETOWY / STUDIUM PRZYPADKU',
  headline: 'Od ręcznie napisanej strony fanowskiej do nowoczesnego portalu.',
  lead: 'Tawerna Gothic to polski portal poświęcony serii Gothic. W 2005 roku zacząłem od strony fanowskiej napisanej ręcznie w HTML. Przez lata serwis działał na kolejnych systemach zarządzania treścią. W związku z premierą Gothic Remake przebudowałem go na WordPressie.',
  metadata: [
    { label: 'Rola', value: 'Założyciel, właściciel techniczny i lider produktu' },
    { label: 'Technologie', value: en.hero.metadata[1].value },
    { label: 'Status', value: 'Aktywny projekt' },
  ],
  image: { ...en.hero.image, alt: 'Strona główna Tawerny Gothic w ramce przeglądarki' },
};

export const overviewCopy = [
  'Celem przebudowy było zachowanie wieloletniego archiwum oraz usprawnienie serwisu i jego dalszego rozwoju.',
  'Tawerna Gothic gromadzi lata pracy redakcyjnej o różnych grach, tematach i w różnych formatach. Nowa platforma musiała zachować treści, przyspieszyć działanie i ułatwić nawigację oraz dalszą rozbudowę.',
  'Powstał WordPress z własnym motywem potomnym, dedykowanymi widokami, nową architekturą informacji, własnymi funkcjami SEO i integracjami obsługującymi publikację, analitykę oraz powiązane usługi.',
];
export const roleCopy = [
  'Założyłem Tawernę Gothic w 2005 roku i od tego czasu odpowiadam za jej rozwój.',
  'Ustalam kierunek produktu, architekturę informacji, wymagania funkcjonalne i wizualne, priorytety oraz kryteria odbioru.',
  'Zarządzam hostingiem, konfiguracją WordPressa, wdrożeniami i utrzymaniem. Część rozwiązań wdrażam samodzielnie.',
  'Przy bardziej złożonych pracach używam Codexa w uporządkowanym procesie wspieranym przez AI. Definiuję problem i oczekiwane zachowanie, przygotowuję specyfikację i plan, sprawdzam implementację i testy oraz podejmuję decyzję o odbiorze.',
  'Dzięki temu mogę skupić się na architekturze, decyzjach produktowych i pracy nad kilkoma obszarami, a AI przyspiesza implementację i weryfikację.',
];

export const timeline = en.timeline.map((entry, index) => ({ ...entry, ...[
  { title: 'Strona napisana w HTML', description: 'Tawerna Gothic powstaje jako autorska strona fanowska z wieloletniej fascynacji serią Gothic.' },
  { period: 'Kolejne lata', title: 'Kolejne generacje CMS', description: 'Serwis zmienia systemy zarządzania treścią, a archiwum redakcyjne i społeczność rosną.' },
  { title: 'Przebudowa na WordPressie', description: 'Powstaje własna architektura treści i dedykowana warstwa prezentacji. Archiwum przechodzi kontrolowaną migrację.' },
  { period: 'Obecnie', title: 'Aktywny portal', description: 'Tawerna Gothic rozwija się jako publiczny serwis o grach i miejsce, w którym sprawdzam rozwiązania techniczne przydatne w innych projektach.' },
][index] }));

function metrics(items: en.CaseStudyMetric[], labels: string[]) {
  return items.map(({ value }, index) => ({ value: value.replace(/,(?=\d{3}\b)/g, ' ').replace('.', ','), label: labels[index] }));
}
export const migrationMetrics = metrics(en.migrationMetrics, ['Przeniesione i zweryfikowane wpisy', 'Pliki multimedialne objęte migracją', 'Sprawdzone adresy URL', 'Brakujące wpisy lub wykryte różnice treści']);
export const performanceMetrics = metrics(en.performanceMetrics, ['LCP na komputerze', 'LCP na telefonie', 'CLS na komputerze', 'CLS na telefonie']);
export const validationMetrics = metrics(en.validationMetrics, ['Sprawdzone widoki desktopowe i mobilne', 'Przypadki przewijania w poziomie w sprawdzonym zestawie', 'Automatyczne testy działania prywatności i zgód']);
export const informationArchitecture = {
  dimensions: [
    { label: 'TEMAT', title: 'Czego dotyczy treść', examples: ['Gra', 'Seria', 'Zagadnienie'] },
    { label: 'FUNKCJA TREŚCI', title: 'Czego szuka czytelnik', examples: ['Aktualności', 'Poradniki', 'Informacje o grze', 'Bestiariusz', 'Przedmioty', 'Solucje'] },
  ],
  discoveryPaths: ['Strona główna', 'Centrum gry', 'Dział funkcjonalny', 'Archiwum', 'Wyszukiwarka'],
};
export const platformFeatures = ['strona główna projektowana pod potrzeby redakcji', 'dedykowane szablony artykułów', 'własny widok wyników wyszukiwania', 'archiwa gier i centrów tematycznych', 'wspólne karty treści', 'responsywna nawigacja', 'własne funkcje SEO', 'moduły popularnych treści', 'integracja YouTube z pamięcią podręczną i trybem awaryjnym', 'narzędzia operacyjne i migracyjne'];
export const platformArchitecture = {
  user: 'Użytkownicy',
  platform: en.platformArchitecture.platform,
  branches: [
    { title: 'Rdzeń WordPressa' },
    { title: 'Motyw nadrzędny ColorMag', child: { title: 'Motyw potomny Tawerny Gothic', items: ['Strona główna', 'Widoki artykułów', 'Wyszukiwarka', 'Centra treści', 'Warstwa SEO'] } },
    { title: 'Warstwa integracji operacyjnej', items: ['Taksonomia treści', 'Wsparcie migracji', 'Kontrolowane operacje administracyjne'] },
    { title: 'Treści i dane', items: ['Wpisy', 'Multimedia', 'Kategorie', 'Działy treści'] },
    { title: 'Integracje zewnętrzne', items: ['YouTube', 'Analityka', 'Reklamy', 'Zgody'] },
  ],
};
export const challenges = [
  { title: 'Migracja wieloletniego archiwum', problem: 'Trzeba było przenieść lata pracy redakcji z zachowaniem wpisów, multimediów i integralności treści.', approach: 'Wykonałem migawki, sprawdzałem kolejne etapy i porównałem treści po migracji.', result: 'Sprawdziłem wszystkie 1 017 przeniesionych wpisów. Nie wykryłem brakujących wpisów ani różnic w porównanej treści.' },
  { title: 'Architektura dopasowana do potrzeb czytelnika', problem: 'Zwykłe kategorie opisują temat tekstu, ale nie zawsze wskazują, jakiego rodzaju informacji potrzebuje czytelnik.', approach: 'Oddzieliłem temat od funkcji treści za pomocą własnej taksonomii hierarchicznej.', result: 'Ten sam tekst może pojawić się w centrum gry, dziale tematycznym, archiwum i wynikach wyszukiwania bez tworzenia kopii.' },
  { title: 'Rozbudowa bez obciążania serwisu', problem: 'Bogatsza struktura treści wymagała rozwiązań odpowiednich dla prostego w obsłudze portalu informacyjnego.', approach: 'Zastosowałem dedykowane szablony, ograniczone zapytania, buforowane integracje i lekką warstwę prezentacji.', result: 'W 28 sprawdzonych widokach desktopowych i mobilnych nie wykryłem przewijania w poziomie.' },
];
export const performanceFeatures = ['ograniczone zapytania WordPressa', 'pomijanie zbędnych obliczeń paginacji', 'buforowanie danych YouTube', 'limity czasu oczekiwania i tryby awaryjne', 'kontrolowane ładowanie zasobów', 'asynchroniczne dekodowanie obrazów', 'dedykowane lekkie szablony'];
export const seoFeatures = ['tytuły i opisy', 'adresy kanoniczne', 'Open Graph', 'Twitter Cards', 'JSON-LD', 'dyrektywy dla robotów', 'integracja mapy witryny', 'centra tematyczne'];
export const workflowStages = ['Wymagania', 'Specyfikacja', 'Plan wdrożenia', 'Test nie przechodzi (RED)', 'Implementacja z Codexem', 'Testy przechodzą (GREEN)', 'Walidacja', 'Kontrola przed wdrożeniem', 'Weryfikacja na produkcji'];
export const workflowRoles = {
  human: ['kierunek produktu', 'wymagania', 'architektura', 'priorytety', 'kryteria odbioru', 'przegląd', 'decyzje końcowe'],
  ai: ['wsparcie analizy', 'implementacja', 'tworzenie i uruchamianie testów', 'dokumentacja', 'powtarzalne prace techniczne'],
};
export const validationAreas = ['zachowanie strony głównej', 'nawigacja', 'SEO', 'integralność migracji', 'integracja reklam', 'obsługa zgód', 'sprawdzenie adresów produkcyjnych'];
const galleryCopy = [
  ['Redakcyjna strona główna Tawerny Gothic na komputerze', 'Strona główna z ustaloną hierarchią treści redakcyjnych.'],
  ['Centrum Gothic Remake w serwisie na komputerze', 'Centrum Gothic Remake łączy nawigację tematyczną z działami według rodzaju treści.'],
  ['Centrum Gothic Remake w serwisie na telefonie', 'Responsywne centrum treści na telefonie.'],
  ['Wyniki wyszukiwania hasła Gothic Remake na komputerze', 'Dedykowany widok wyników wyszukiwania korzysta ze wspólnych kart treści.'],
];
export const galleryItems = en.galleryItems.map((item, index) => ({ ...item, alt: galleryCopy[index][0], caption: galleryCopy[index][1] }));
export const reusableFoundation = ['oddzielenie tematu od funkcji treści', 'redakcyjna kompozycja strony głównej', 'karty treści do wielokrotnego użycia', 'własne szablony archiwum i wyszukiwarki', 'buforowanie i tryby awaryjne integracji zewnętrznych', 'implementacja na podstawie specyfikacji', 'kontrole przed wdrożeniem i po publikacji'];
export const lessons = [
  'Architektura zyskuje na znaczeniu wraz ze wzrostem archiwum.',
  'Migracja wymaga kontroli integralności danych.',
  'Wydajność warto uwzględnić już na etapie projektowania.',
  'Sprawdzanie działania trwa także po wdrożeniu.',
  'Praca z AI wymaga jasnych specyfikacji i odpowiedzialności człowieka za decyzje.',
  'Największą wartość mają sprawdzone rozwiązania, które da się dostosować do kolejnego projektu.',
];
