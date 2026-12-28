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
      transfer: 'The same approach could move a portal, company blog, knowledge base or article archive to a new platform, with checks that texts and old addresses survive the move.',
    },
    grytycy: {
      problem: 'Hundreds of articles and addresses readers already used. Replacing everything at once would have been risky.',
      solution: 'Article model and redirects first, then the homepage, search, game hubs and templates. The rollout had a rollback plan.',
      role: 'Technical owner and product lead. I set the requirements, directed the work and accepted each release.',
      transfer: 'A large site or its editorial tools could be modernized the same way: step by step instead of all at once, with a way back if a release goes wrong.',
    },
    orchestration: {
      problem: 'When several AI agents work on one project, sources, decisions and responsibility for the result are easy to lose.',
      solution: 'Each task goes to a suitable specialist agent with its inputs. A saved handoff records the sources, decisions and result, so another session can pick the work up.',
      role: 'Workflow architect and technical owner. I designed the routes, handoff rules and acceptance criteria.',
      transfer: 'It could support document flow, processes with several stages, or tasks carried out by AI where a person approves the outcome.',
    },
    publishing: {
      problem: 'When an external service does not answer in time, nobody knows whether it accepted the post. Sending again could publish it twice.',
      solution: 'A Python application records what it is about to send. If no answer comes, it checks the service before trying again.',
      role: 'Technical owner and product lead. I designed the architecture, approval rules and recovery checks.',
      result: 'After approval, a live run scheduled a full week of posts, and reading them back from the service confirmed each one. Delivery was checked separately on one scheduled post.',
      transfer: 'The method suits integrations where you need to confirm an operation and avoid sending it twice, such as orders, invoices or notifications.',
    },
  },
  pl: {
    tawerna: {
      problem: 'Serwis działa od 2005 roku. Nowa platforma miała zachować całe archiwum i ułatwić dotarcie do artykułów.',
      solution: 'Motyw potomny oparty na ColorMag, treści ułożone według tematu i rodzaju oraz migracja sprawdzona przed i po. Moja wtyczka Tawerna Gothic Bridge potwierdza zapis zatwierdzonych zmian.',
      role: 'Założyciel, właściciel techniczny i lider produktu. Prowadzę hosting i wdrożenia, a część kodu piszę sam.',
      transfer: 'Tak samo można przenieść na nową platformę portal, firmowy blog, bazę wiedzy lub archiwum artykułów i sprawdzić, czy teksty i stare adresy przetrwały przeprowadzkę.',
    },
    grytycy: {
      problem: 'Setki artykułów i adresy, z których czytelnicy już korzystali. Wymiana wszystkiego naraz byłaby ryzykowna.',
      solution: 'Najpierw model artykułu i przekierowania, potem strona główna, wyszukiwarka, centra gier i szablony. Wdrożenie miało plan wycofania.',
      role: 'Właściciel techniczny i lider produktu. Określiłem wymagania, kierowałem pracami i odbierałem kolejne wydania.',
      transfer: 'Tak samo można modernizować duży serwis i narzędzia redakcji: etapami zamiast naraz, z możliwością wycofania wdrożenia.',
    },
    orchestration: {
      problem: 'Gdy nad jednym projektem pracuje kilku agentów AI, łatwo zgubić źródła, decyzje i odpowiedzialność za wynik.',
      solution: 'Każde zadanie trafia do właściwego agenta razem z potrzebnymi danymi. Zapisane przekazanie obejmuje źródła, decyzje i wynik, więc inna sesja może podjąć pracę.',
      role: 'Architekt procesów i właściciel techniczny. Zaprojektowałem ścieżki, zasady przekazywania pracy i kryteria odbioru.',
      transfer: 'Może to być obieg dokumentów, proces z wieloma etapami albo zadania wykonywane przez AI, których wynik zatwierdza człowiek.',
    },
    publishing: {
      problem: 'Gdy zewnętrzna usługa nie odpowie na czas, nie wiadomo, czy przyjęła wpis. Ponowna wysyłka grozi podwójną publikacją.',
      solution: 'Aplikacja w Pythonie zapisuje, co ma wysłać. Gdy nie dostanie odpowiedzi, przed kolejną próbą sprawdza stan usługi.',
      role: 'Właściciel techniczny i lider produktu. Zaprojektowałem architekturę, zasady zatwierdzania i kontrole przy wznawianiu.',
      result: 'Po zatwierdzeniu system zaplanował w działającej usłudze pełny tydzień postów, a odczyt potwierdził każdy z nich. Dostarczenie sprawdziłem osobno na jednym zaplanowanym wpisie.',
      transfer: 'Przyda się w integracjach, w których trzeba potwierdzić operację i nie wysłać jej dwa razy, na przykład przy zamówieniach, fakturach czy powiadomieniach.',
    },
  },
};
