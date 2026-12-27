import type { Language } from './site';

/** Diagrams describe the designed process. What has been verified is stated separately on each page. */
export const orchestrationProcess = {
  en: {
    title: 'How Dyrygent runs a task',
    description: 'A task is assigned to a specialist agent, carried out, verified and accepted by a person. Rejected work returns for correction. The saved handoff lets another session resume the work.',
    steps: [
      { name: 'Task', note: 'goal, sources and expected result' },
      { name: 'Assignment', note: 'the right specialist, required inputs checked' },
      { name: 'Execution', note: 'the agent works within the agreed scope' },
      { name: 'Verification', note: 'the result is checked against requirements' },
      { name: 'Acceptance', note: 'a person approves or returns the work' },
    ],
    focal: 4,
    back: { from: 4, to: 2, label: 'Needs correction' },
    record: { name: 'Saved handoff', note: 'sources, decisions, result; work can resume from here', from: 4, to: 1 },
  },
  pl: {
    title: 'Jak Dyrygent prowadzi zadanie',
    description: 'Zadanie trafia do agenta specjalisty, jest realizowane, weryfikowane i odbierane przez człowieka. Praca odrzucona wraca do poprawy. Zapisane przekazanie pozwala wznowić pracę w innej sesji.',
    steps: [
      { name: 'Zadanie', note: 'cel, źródła i oczekiwany wynik' },
      { name: 'Przydział', note: 'właściwy specjalista, sprawdzone wejścia' },
      { name: 'Realizacja', note: 'agent pracuje w ustalonym zakresie' },
      { name: 'Weryfikacja', note: 'wynik porównany z wymaganiami' },
      { name: 'Odbiór', note: 'człowiek zatwierdza lub zwraca pracę' },
    ],
    focal: 4,
    back: { from: 4, to: 2, label: 'Do poprawy' },
    record: { name: 'Zapisane przekazanie', note: 'źródła, decyzje, wynik; stąd można wznowić pracę', from: 4, to: 1 },
  },
} satisfies Record<Language, unknown>;

export const publishingProcess = {
  en: {
    title: 'How the publishing system avoids sending twice',
    description: 'An approved package is recorded as an intent, sent to the external service and read back. Another attempt happens only after the service state has been checked.',
    steps: [
      { name: 'Approval', note: 'one checked package for each time slot' },
      { name: 'Intent', note: 'saved before anything is sent' },
      { name: 'Request', note: 'one operation within the approved scope' },
      { name: 'Readback', note: 'what did the service actually store?' },
      { name: 'Record', note: 'the confirmed result is kept in the history' },
    ],
    focal: 3,
    back: { from: 3, to: 2, label: 'Only if safe' },
  },
  pl: {
    title: 'Jak system unika podwójnej wysyłki',
    description: 'Zatwierdzona paczka zostaje zapisana jako zamiar, wysłana do usługi zewnętrznej i odczytana z niej. Kolejna próba następuje dopiero po sprawdzeniu stanu usługi.',
    steps: [
      { name: 'Zgoda', note: 'jedna sprawdzona paczka na każdy termin' },
      { name: 'Zamiar', note: 'zapisany, zanim cokolwiek wyjdzie' },
      { name: 'Wysłanie', note: 'jedna operacja w zatwierdzonym zakresie' },
      { name: 'Odczyt', note: 'co usługa faktycznie zapisała?' },
      { name: 'Zapis', note: 'potwierdzony wynik trafia do historii' },
    ],
    focal: 3,
    back: { from: 3, to: 2, label: 'Gdy to bezpieczne' },
  },
} satisfies Record<Language, unknown>;
