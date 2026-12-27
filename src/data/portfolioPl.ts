import { projects as englishProjects, expertiseAreas as englishExpertise, experienceItems as englishExperience } from './portfolio';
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

const expertise = [
  { title: 'Strony i produkty cyfrowe', summary: 'Projektuję sposób, w jaki użytkownicy docierają do treści, i buduję wokół niego responsywny serwis. Przy przebudowie planuję przekierowania, zachowuję archiwum i sprawdzam używane już adresy.', skills: ['Architektura serwisu i informacji', 'HTML, CSS i JavaScript', 'Responsywny interfejs', 'SEO techniczne', 'Testy dostępności', 'Weryfikacja i wycofywanie wdrożeń', 'Git i GitHub'] },
  { title: 'Automatyzacja i orkiestracja AI', summary: 'Tworzę integracje w Pythonie i definiuję, jak zadania przechodzą między agentami od zgłoszenia po odbiór. Każdy przebieg utrwala zakres zgody, wynik i punkt wznowienia.', skills: ['Aplikacje w Pythonie', 'REST API', 'Transakcje SQLite', 'Harmonogramy i kolejki', 'Przetwarzanie i walidacja danych', 'Procesy zatwierdzania', 'Integralność danych i deduplikacja', 'Testy integracyjne i kontraktowe', 'Odzyskiwanie stanu'] },
  { title: 'Rozwój WordPressa', summary: 'Tworzę motywy potomne, odrębne modele artykułów i wtyczki. Tawerna Gothic Bridge sprawdza, czy WordPress zapisał zatwierdzony szkic lub aktualizację. Grytycy Core porządkuje tworzenie szkiców, przypinanie artykułów do centrów gier i generowanie miniatur.', skills: ['WordPress, PHP i MySQL', 'Modelowanie treści i walidacja migracji', 'Własne wtyczki i motywy', 'WordPress REST API', 'WooCommerce'] },
  { title: 'Aplikacje interaktywne i dane', summary: 'Wyodrębniam rekordy z gier, przetwarzam je do wersjonowanych danych mapy, dopasowuję współrzędne do warstw graficznych i sprawdzam wynik. Publiczne aplikacje korzystają z Leaflet, wyszukiwarki i filtrów.', skills: ['Leaflet', 'Ekstrakcja i transformacja danych', 'Kafle i rendering map', 'Wyszukiwanie i filtrowanie', 'Wersjonowane dane i odtwarzalne wydania'] },
  { title: 'Narzędzia do produkcji audiowizualnej', summary: 'Tworzę narzędzia do montażu filmów i krótkich formatów oraz adaptuję istniejące oprogramowanie. Automatyzuję przegląd źródeł, obróbkę mediów, synchronizację dźwięku i napisów, renderowanie oraz weryfikację plików końcowych. Prototypuję też narzędzia do pionowego wideo i sprawdzam układ na ekranach telefonów.', skills: ['Automatyzacja obróbki mediów', 'Walidacja źródeł i transkrypcji', 'Synchronizacja napisów', 'Kontrola podglądu i renderu', 'Weryfikacja plików końcowych'] },
  { title: 'Dane, biznes i e-commerce', summary: 'Prowadziłem sklep Shopify i korzystałem z analityki przy podejmowaniu decyzji o ofercie i pozyskiwaniu klientów. W produktach cyfrowych dbam o raportowanie, wyniki wyszukiwania i zgodę na pomiar.', skills: ['Shopify i obsługa e-commerce', 'Architektura oferty i treści', 'SEO i pozyskiwanie ruchu', 'GA4 i Google Search Console', 'SQL, Excel, raportowanie i dashboardy', 'Kampanie cyfrowe i praca z mediami społecznościowymi'] },
];
export const expertiseAreas = englishExpertise.map((area, index) => ({ ...area, ...expertise[index] }));

const experience = [
  { context: 'Od 2002 roku', title: 'Strony, CMS i produkty cyfrowe', description: 'Od 2002 roku tworzę strony, prowadzę blogi i zarządzam treścią cyfrową. Z czasem doszły własne wdrożenia WordPressa, architektura treści, migracje, SEO i odpowiedzialność za produkt.' },
  { context: 'Własna działalność', title: 'Właściciel sklepu Shopify', description: 'Samodzielnie zbudowałem i prowadziłem sklep Shopify. Zarządzałem asortymentem, kartami produktów, cenami i promocjami. Korzystałem z SEO i analityki przy pozyskiwaniu ruchu, a realizację zamówień koordynowałem z zewnętrzną drukarnią.' },
  { context: 'Obecna praca', title: 'Oprogramowanie, aplikacje i automatyzacja', description: 'Rozwijam wtyczki, aplikacje przeglądarkowe i procesy przetwarzania danych. Projektuję też procesy publikacji i pracy agentów, testuję integracje oraz sprawdzam wydania przed oddaniem ich do użytku.' },
];
export const experienceItems = englishExperience.map((item, index) => ({ ...item, ...experience[index] }));
