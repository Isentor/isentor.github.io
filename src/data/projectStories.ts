import type { Language } from './site';

/** Each project reads as problem, solution, role and result, then names where else the approach fits. */
export interface ProjectStory {
  problem: string;
  solution: string;
  role: string;
  result?: string;
  transfer: string;
}

export type StoryId = 'tawerna' | 'grytycy' | 'orchestration' | 'publishing';

export const storyLabels = {
  en: { problem: 'Problem', solution: 'Solution', role: 'My role', result: 'Result', transfer: 'Where else it applies' },
  pl: { problem: 'Problem', solution: 'Rozwiązanie', role: 'Moja rola', result: 'Wynik', transfer: 'Gdzie jeszcze się przyda' },
} as const;

export const projectStories: Record<Language, Record<StoryId, ProjectStory>> = {
  en: {
    tawerna: {
      problem: 'The site has been online since 2005. A move to a new WordPress platform had to keep the whole archive and make it easier to find the right article.',
      solution: 'A child theme built on ColorMag, content organised by topic and type, and a migration checked before and after. My Tawerna Gothic Bridge plugin confirms that WordPress saved each approved change.',
      role: 'Founder, technical owner and product lead. I set the requirements, run hosting and releases, and do part of the development.',
      transfer: 'Rebuilding a news site, company blog or knowledge base with years of content.',
    },
    grytycy: {
      problem: 'The publication had hundreds of articles and addresses readers already used. Replacing everything at once would have been risky.',
      solution: 'A rebuild in stages: article model and redirects first, then the homepage, search, game hubs and templates. The rollout had a rollback plan.',
      role: 'Technical owner and product lead. I set the requirements, directed the work and accepted each release.',
      transfer: 'Step-by-step modernisation of a company site, a trade publication or a shop with a large content section.',
    },
    orchestration: {
      problem: 'When several AI agents work on one project, it is easy to lose track of sources, decisions and who answers for the result.',
      solution: 'The system sends each task to the right specialist, passes on the sources and decisions, and stops where a person has to decide.',
      role: 'Workflow architect and technical owner. I designed the routes, handoff rules and acceptance criteria.',
      transfer: 'Any flow of documents, content or requests where AI prepares the work and a person signs it off.',
    },
    publishing: {
      problem: 'When an external service does not answer in time, nobody knows whether the post was accepted. Sending it again could publish it twice.',
      solution: 'A Python application records what it is about to send. If no answer comes, it checks the state of the service before trying again.',
      role: 'Technical owner and product lead. I designed the architecture, approval rules and recovery checks.',
      result: 'An approved live run scheduled a full week of posts and a readback confirmed each one. Delivery of a scheduled post was confirmed in a separate check.',
      transfer: 'Orders, invoices, notifications and other operations that must not go out twice.',
    },
  },
  pl: {
    tawerna: {
      problem: 'Serwis działa od 2005 roku. Przejście na nowego WordPressa miało zachować całe archiwum i ułatwić dotarcie do właściwego artykułu.',
      solution: 'Motyw potomny oparty na ColorMag, treści ułożone według tematu i rodzaju oraz migracja sprawdzona przed i po. Moja wtyczka Tawerna Gothic Bridge potwierdza, że WordPress zapisał zatwierdzoną zmianę.',
      role: 'Założyciel, właściciel techniczny i lider produktu. Ustalam wymagania, prowadzę hosting i wdrożenia, wykonuję część prac programistycznych.',
      transfer: 'Przebudowa portalu, firmowego bloga lub bazy wiedzy z wieloletnim archiwum.',
    },
    grytycy: {
      problem: 'Portal miał setki artykułów i adresy, z których czytelnicy już korzystali. Wymiana wszystkiego naraz byłaby ryzykowna.',
      solution: 'Przebudowa etapami: najpierw model artykułu i przekierowania, potem strona główna, wyszukiwarka, centra gier i szablony. Wdrożenie miało plan wycofania.',
      role: 'Właściciel techniczny i lider produktu. Określiłem wymagania, kierowałem pracami i odbierałem kolejne wydania.',
      transfer: 'Stopniowa modernizacja strony firmowej, portalu branżowego lub sklepu z dużym działem treści.',
    },
    orchestration: {
      problem: 'Gdy nad jednym projektem pracuje kilku agentów AI, łatwo zgubić źródła, decyzje i odpowiedzialność za wynik.',
      solution: 'System kieruje zadanie do właściwego specjalisty, przekazuje mu źródła i ustalenia, a tam, gdzie decyduje człowiek, zatrzymuje się.',
      role: 'Architekt procesów i właściciel techniczny. Zaprojektowałem ścieżki, zasady przekazywania pracy i kryteria odbioru.',
      transfer: 'Obieg dokumentów, treści lub zgłoszeń, w którym AI przygotowuje pracę, a człowiek ją zatwierdza.',
    },
    publishing: {
      problem: 'Gdy zewnętrzna usługa nie odpowie na czas, nie wiadomo, czy przyjęła wpis. Ponowna wysyłka grozi podwójną publikacją.',
      solution: 'Aplikacja w Pythonie zapisuje, co ma wysłać. Gdy nie dostanie odpowiedzi, przed kolejną próbą sprawdza stan usługi.',
      role: 'Właściciel techniczny i lider produktu. Zaprojektowałem architekturę, zasady zatwierdzania i kontrole przy wznawianiu.',
      result: 'Zatwierdzony przebieg na działającej usłudze zaplanował pełny tydzień postów, a odczyt potwierdził każdy z nich. Dostarczenie zaplanowanego wpisu potwierdziła osobna próba.',
      transfer: 'Zamówienia, faktury, powiadomienia i inne operacje, których nie wolno wysłać dwa razy.',
    },
  },
};
