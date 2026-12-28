import type { Language } from './site';

/** Each project reads as problem, solution, result and role, then names possible business uses of the method. */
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
      problem: 'A Polish portal about the Gothic games, online since 2005. Its new platform had to keep the whole archive, make articles easier to find and simplify publishing.',
      solution: 'The site runs on WordPress with a custom ColorMag child theme, and content is organized by topic and type. I compared the texts before and after the move. My Tawerna Gothic Bridge plugin connects the portal with external editorial tools, so content, media, sections and menus can be managed remotely.',
      role: 'Founder, technical owner and product lead. I run hosting and releases and write part of the code.',
      transfer: 'The same approach could move a portal, company blog, knowledge base or article archive to a new platform, with checks that texts and old addresses survive the move.',
    },
    grytycy: {
      problem: 'A gaming site with hundreds of articles and addresses readers already used. Replacing everything at once would have been risky.',
      solution: 'Readers got a new homepage, search and game hubs, and the editors got Grytycy Core, a plugin for article structure, SEO and remote editorial work. The article model and redirects came first, so old addresses kept working. The rollout had a rollback plan.',
      role: 'Technical owner and product lead. I set the requirements, directed the work and signed off on each release.',
      transfer: 'A large site or its editorial tools could be modernized the same way: step by step instead of all at once, with a way back if a release goes wrong.',
    },
    orchestration: {
      problem: 'When several AI agents work on one project, sources, decisions and responsibility for the result are easy to lose.',
      solution: 'Dyrygent recognizes the task, gives it to one responsible specialist and passes on the sources, decisions and criteria. It checks the result before the next stage. If work stops, another session picks it up from the saved handoff.',
      role: 'Workflow architect and technical owner. I designed the routes, handoff rules and acceptance criteria.',
      transfer: 'The same approach could handle document workflows, incoming requests or preparing quotes. AI carries out the stages and a person approves the outcome.',
    },
    publishing: {
      problem: 'Every week someone has to choose content, images and time slots, and remember what has already run. When something fails, a post can be missed or sent twice.',
      solution: 'The system prepares the plan and catches repeats. Once the owner approves it, the posts are scheduled in an external service and read back. If the service does not answer, the system first finds out what it already accepted.',
      role: 'Technical owner and product lead. I designed the architecture, approval rules and recovery checks.',
      result: 'It schedules successive weeks on the live service. After a connection failure it resumed without sending a post twice. I checked separately, on one scheduled post, that it was actually published.',
      transfer: 'Newsletters, quotes, invoices and notifications can work the same way: approved first, then checked against what the sending service accepted.',
    },
  },
  pl: {
    tawerna: {
      problem: 'Polski portal o serii gier Gothic, działa od 2005 roku. Nowa platforma miała zachować całe archiwum, ułatwić dotarcie do artykułów i uprościć publikowanie.',
      solution: 'Serwis działa na WordPressie z własnym motywem potomnym ColorMag, a treści są ułożone według tematu i rodzaju. Teksty porównałem przed przeniesieniem i po nim. Moja wtyczka Tawerna Gothic Bridge łączy portal z zewnętrznymi narzędziami redakcji i pozwala zdalnie zarządzać treściami, multimediami, działami i menu.',
      role: 'Założyciel, właściciel techniczny i lider produktu. Prowadzę hosting i wdrożenia, a część kodu piszę sam.',
      transfer: 'Tak samo można przenieść na nową platformę portal, firmowy blog, bazę wiedzy lub archiwum artykułów i sprawdzić, czy teksty i stare adresy przetrwały przeprowadzkę.',
    },
    grytycy: {
      problem: 'Portal o grach miał setki artykułów i adresy, z których czytelnicy już korzystali. Wymiana wszystkiego naraz byłaby ryzykowna.',
      solution: 'Czytelnicy dostali nową stronę główną, wyszukiwarkę i centra gier, a redakcja Grytycy Core, wtyczkę do struktury artykułów, SEO i zdalnej obsługi treści. Najpierw powstały model artykułu i przekierowania, więc stare adresy dalej działają. Wdrożenie miało plan wycofania.',
      role: 'Właściciel techniczny i lider produktu. Określiłem wymagania, kierowałem pracami i zatwierdzałem kolejne wydania.',
      transfer: 'Tak samo można modernizować duży serwis i narzędzia redakcji: etapami zamiast naraz, z możliwością wycofania wdrożenia.',
    },
    orchestration: {
      problem: 'Gdy nad jednym projektem pracuje kilku agentów AI, łatwo zgubić źródła, decyzje i odpowiedzialność za wynik.',
      solution: 'Dyrygent rozpoznaje zadanie, powierza je jednemu odpowiedzialnemu specjaliście i przekazuje mu źródła, decyzje i kryteria. Wynik sprawdza przed kolejnym etapem. Przerwaną pracę podejmuje następna sesja na podstawie zapisanych ustaleń.',
      role: 'Architekt procesów i właściciel techniczny. Zaprojektowałem ścieżki, zasady przekazywania pracy i kryteria odbioru.',
      transfer: 'Tak można prowadzić obieg dokumentów, obsługę zgłoszeń lub przygotowanie ofert: AI wykonuje kolejne etapy, a wynik zatwierdza człowiek.',
    },
    publishing: {
      problem: 'Co tydzień trzeba dobrać treści, grafiki i terminy oraz pamiętać, co już się ukazało. Przy awarii łatwo coś pominąć albo wysłać dwa razy.',
      solution: 'System układa plan i wyłapuje powtórzenia. Po zgodzie właściciela planuje wpisy w zewnętrznej usłudze i odczytuje je z powrotem. Gdy usługa nie odpowie, najpierw ustala, co już przyjęła.',
      role: 'Właściciel techniczny i lider produktu. Zaprojektowałem architekturę, zasady zatwierdzania i kontrole przy wznawianiu.',
      result: 'Planuje kolejne tygodnie w działającej usłudze. Po awarii połączenia wznowił pracę bez podwójnej wysyłki. To, że wpis faktycznie się ukazał, sprawdziłem osobno na jednym przykładzie.',
      transfer: 'Tak samo można wysyłać newslettery, oferty, faktury i powiadomienia: po zgodzie i ze sprawdzeniem, co przyjęła usługa wysyłkowa.',
    },
  },
};
