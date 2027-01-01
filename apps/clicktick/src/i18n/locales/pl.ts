import type { Strings } from '../types.ts';
import { pluralRules } from '../plural.ts';

const s: Strings = {
  color: { brass: 'Mosiężny', signal: 'Czerwony', teal: 'Morski', cobalt: 'Niebieski', moss: 'Zielony', plum: 'Śliwkowy' },

  countersTitle: 'Liczniki',
  addCounter: 'Dodaj licznik',
  defaultName: 'Licznik',
  emptyTitle: 'Licz, co chcesz',
  emptyHint: 'Osoby w drzwiach, okrążenia, powtórzenia, rzędy. Jedno stuknięcie na każde.',
  openSettings: 'Ustawienia',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} z ${goal}`),
  openHint: 'Otwiera licznik.',
  goalShort: (goal) => `Cel ${goal}`,

  back: 'Wstecz',
  plateHint: (step) => `Stuknij gdziekolwiek, aby dodać ${step}. Przesuń w górę lub w dół, aby zmienić wynik.`,
  minus: (step) => `Odejmij ${step}`,
  undo: 'Cofnij ostatnie stuknięcie',
  edit: 'Edytuj licznik',
  history: 'Historia',
  reset: 'Zeruj',
  resetHint: 'Przytrzymaj, aby wyzerować',
  savedToHistory: 'Zapisano w historii',
  undoReset: 'Cofnij',
  goalReached: 'Cel osiągnięty',
  pace: (perMinute) => `${perMinute} na min`,
  lastMinute: (n) => `${n} w ostatniej minucie`,
  sinceLast: (clock) => `Ostatnie stuknięcie ${clock} temu`,
  sessionTime: (clock) => `Sesja ${clock}`,
  notStarted: 'Stuknij, aby zacząć liczyć',
  atLimit: 'To najwyższy możliwy wynik.',

  editTitle: 'Edytuj licznik',
  name: 'Nazwa',
  step: 'Krok',
  stepSpoken: (n) => `Krok ${n}`,
  goal: 'Cel',
  noGoal: 'Bez celu',
  goalValue: (n) => `Cel ${n}`,
  lessGoal: 'Zmniejsz cel',
  moreGoal: 'Zwiększ cel',
  colorLabel: 'Kolor',
  save: 'Zachowaj',
  cancel: 'Anuluj',
  deleteCounter: 'Usuń',
  deleteTitle: (name) => `Usunąć ${name}?`,
  deleteMessage: (count, sessions) => {
    if (sessions === 0) return `Wynik ${count} zostanie usunięty na zawsze.`;
    const form = pluralRules('pl').select(sessions);
    const saved = form === 'one' ? 'zapisana sesja' : form === 'few' ? 'zapisane sesje' : 'zapisanych sesji';
    return `Wynik ${count} i ${sessions} ${saved} przepadną na zawsze.`;
  },

  historyEmptyTitle: 'Brak sesji',
  historyEmptyHint: 'Wyzeruj licznik, aby zapisać tu jego sesję.',
  sessionRow: (when, count, duration) => `${when} · ${count} w ${duration}`,
  shareCsv: 'Udostępnij CSV',
  runningNow: 'Trwa liczenie',

  settingsTitle: 'Ustawienia',
  counting: 'Liczenie',
  tapClick: 'Klik stuknięcia',
  tapClickHint: 'Lekka wibracja przy każdym liczeniu.',
  keepAwake: 'Nie wygaszaj ekranu',
  keepAwakeHint: 'Gdy licznik jest otwarty.',
  data: 'Twoje dane',
  exportAll: 'Eksportuj wszystko',
  exportHint: 'Wszystkie sesje jako plik CSV do arkusza kalkulacyjnego.',
  about: 'Informacje',
  privacy: 'Prywatność',
  support: 'Pomoc',
  terms: 'Warunki użytkowania',
  footer: 'Bez reklam i bez konta. Działa offline.',
  unreadable: 'Nie udało się odczytać zapisanych danych. Odłożono je na bok i niczym ich nie nadpisano.',
  shareFailed: 'Nie udało się udostępnić pliku.',

  csv: {
    counter: 'Licznik', started: 'Początek', ended: 'Koniec', count: 'Wynik', taps: 'Stuknięcia', perMinute: 'Na minutę',
    status: 'Status', running: 'trwa', filed: 'zapisana',
  },
};

export default s;
