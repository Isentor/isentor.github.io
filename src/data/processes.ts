import type { Language } from './site';

/** Diagrams show how the process runs. What has been verified is stated separately on each page. */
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
    description: 'Zadanie trafia do agenta specjalisty, jest realizowane, weryfikowane i odbierane przez człowieka. Praca odrzucona wraca do poprawy. Zapisany stan pozwala wznowić pracę w innej sesji.',
    steps: [
      { name: 'Zadanie', note: 'cel, źródła i oczekiwany wynik' },
      { name: 'Przydział', note: 'właściwy specjalista, sprawdzone materiały' },
      { name: 'Realizacja', note: 'agent pracuje w ustalonym zakresie' },
      { name: 'Weryfikacja', note: 'wynik porównany z wymaganiami' },
      { name: 'Odbiór', note: 'człowiek zatwierdza lub zwraca pracę' },
    ],
    focal: 4,
    back: { from: 4, to: 2, label: 'Do poprawy' },
    record: { name: 'Zapisany stan pracy', note: 'źródła, decyzje, wynik; stąd można wznowić pracę', from: 4, to: 1 },
  },
} satisfies Record<Language, unknown>;

export const publishingProcess = {
  en: {
    title: 'How the publishing system runs a weekly schedule',
    description: 'The system prepares content and checks for repeats, the owner approves the plan, the posts are scheduled in the external service and then read back. Another attempt happens only after the service state has been checked.',
    steps: [
      { name: 'Preparation', note: 'content, images and a check for repeats' },
      { name: 'Approval', note: 'the owner accepts a specific plan' },
      { name: 'Scheduling', note: 'approved posts go to the service' },
      { name: 'Check', note: 'the service state is compared with the plan' },
      { name: 'History', note: 'confirmed items are kept on record' },
    ],
    focal: 3,
    back: { from: 3, to: 2, label: 'Only if safe' },
  },
  pl: {
    title: 'Jak system prowadzi tygodniowy plan wpisów',
    description: 'System przygotowuje treści i sprawdza powtórzenia, właściciel zatwierdza plan, a wpisy trafiają do harmonogramu usługi i są z niej odczytywane. Kolejna próba następuje dopiero po sprawdzeniu stanu usługi.',
    steps: [
      { name: 'Przygotowanie', note: 'treści, grafiki i kontrola powtórzeń' },
      { name: 'Zgoda', note: 'właściciel zatwierdza konkretny plan' },
      { name: 'Planowanie', note: 'zatwierdzone wpisy trafiają do usługi' },
      { name: 'Kontrola', note: 'stan usługi porównany z planem' },
      { name: 'Historia', note: 'potwierdzone pozycje zostają w rejestrze' },
    ],
    focal: 3,
    back: { from: 3, to: 2, label: 'Gdy to bezpieczne' },
  },
} satisfies Record<Language, unknown>;
