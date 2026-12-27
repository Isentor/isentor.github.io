import type { Language } from './site';

/** Each project reads as problem, solution, role and result, then names possible business uses of the method. */
export interface ProjectStory {
  problem: string;
  solution: string;
  role: string;
  result?: string;
  transfer: string;
}

export type StoryId = 'tawerna' | 'grytycy' | 'orchestration' | 'publishing';

export const storyLabels = {
  en: { problem: 'Problem', solution: 'Solution', role: 'My role', result: 'Result', transfer: 'Business applications' },
  pl: { problem: 'Problem', solution: 'Rozwiązanie', role: 'Moja rola', result: 'Wynik', transfer: 'Zastosowania biznesowe' },
} as const;

export const projectStories: Record<Language, Record<StoryId, ProjectStory>> = {
  en: {
    tawerna: {
      problem: 'Online since 2005. The new platform had to keep the whole archive and make articles easier to find.',
      solution: 'A child theme built on ColorMag, content organized by topic and type, and a migration checked before and after. My Tawerna Gothic Bridge plugin confirms that approved changes were saved.',
      role: 'Founder, technical owner and product lead. I run hosting and releases and write part of the code.',
      transfer: 'The same method can support migrations of portals, company blogs and knowledge bases.',
    },
    grytycy: {
      problem: 'Hundreds of articles and addresses readers already used. Replacing everything at once would have been risky.',
      solution: 'Article model and redirects first, then the homepage, search, game hubs and templates. The rollout had a rollback plan.',
      role: 'Technical owner and product lead. I set the requirements, directed the work and accepted each release.',
      transfer: 'A staged approach can also suit trade portals and other large sites that need modernizing.',
    },
    orchestration: {
      problem: 'When several AI agents work on one project, sources, decisions and responsibility for the result are easy to lose.',
      solution: 'Dyrygent sends each task to the right specialist, passes on sources and decisions, checks the result and waits for a person to accept it.',
      role: 'Workflow architect and technical owner. I designed the routes, handoff rules and acceptance criteria.',
      transfer: 'Possible uses include AI orchestration, process automation, document flows and quality control.',
    },
    publishing: {
      problem: 'When an external service does not answer in time, nobody knows whether it accepted the post. Sending again could publish it twice.',
      solution: 'A Python application records what it is about to send. If no answer comes, it checks the service before trying again.',
      role: 'Technical owner and product lead. I designed the architecture, approval rules and recovery checks.',
      result: 'An approved live run scheduled a full week of posts, and a readback confirmed each one. Delivery was checked separately on one scheduled post.',
      transfer: 'The method can support integrations, notifications and operations whose result has to be confirmed.',
    },
  },
  pl: {
    tawerna: {
      problem: 'Serwis działa od 2005 roku. Nowa platforma miała zachować całe archiwum i ułatwić dotarcie do artykułów.',
      solution: 'Motyw potomny oparty na ColorMag, treści ułożone według tematu i rodzaju oraz migracja sprawdzona przed i po. Moja wtyczka Tawerna Gothic Bridge potwierdza zapis zatwierdzonych zmian.',
      role: 'Założyciel, właściciel techniczny i lider produktu. Prowadzę hosting i wdrożenia, a część kodu piszę sam.',
      transfer: 'Tę metodę można wykorzystać przy migracji portalu, firmowego bloga lub bazy wiedzy.',
    },
    grytycy: {
      problem: 'Setki artykułów i adresy, z których czytelnicy już korzystali. Wymiana wszystkiego naraz byłaby ryzykowna.',
      solution: 'Najpierw model artykułu i przekierowania, potem strona główna, wyszukiwarka, centra gier i szablony. Wdrożenie miało plan wycofania.',
      role: 'Właściciel techniczny i lider produktu. Określiłem wymagania, kierowałem pracami i odbierałem kolejne wydania.',
      transfer: 'Podobnie można etapami modernizować portal branżowy lub inny duży serwis.',
    },
    orchestration: {
      problem: 'Gdy nad jednym projektem pracuje kilku agentów AI, łatwo zgubić źródła, decyzje i odpowiedzialność za wynik.',
      solution: 'Dyrygent kieruje zadanie do właściwego specjalisty, przekazuje mu źródła i ustalenia, sprawdza wynik i czeka na odbiór przez człowieka.',
      role: 'Architekt procesów i właściciel techniczny. Zaprojektowałem ścieżki, zasady przekazywania pracy i kryteria odbioru.',
      transfer: 'Możliwe zastosowania to orkiestracja AI, automatyzacja procesów, obieg dokumentów i kontrola jakości.',
    },
    publishing: {
      problem: 'Gdy zewnętrzna usługa nie odpowie na czas, nie wiadomo, czy przyjęła wpis. Ponowna wysyłka grozi podwójną publikacją.',
      solution: 'Aplikacja w Pythonie zapisuje, co ma wysłać. Gdy nie dostanie odpowiedzi, przed kolejną próbą sprawdza stan usługi.',
      role: 'Właściciel techniczny i lider produktu. Zaprojektowałem architekturę, zasady zatwierdzania i kontrole przy wznawianiu.',
      result: 'Zatwierdzony przebieg na działającej usłudze zaplanował pełny tydzień postów, a odczyt potwierdził każdy z nich. Dostarczenie sprawdziłem osobno na jednym zaplanowanym wpisie.',
      transfer: 'Metodę można przenieść na integracje, powiadomienia i operacje, których wynik trzeba potwierdzić.',
    },
  },
};
