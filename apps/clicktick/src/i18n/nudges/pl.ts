import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Czasem przypomnieć?',
  offerBody: 'Tylko o twoich licznikach, najwyżej co kilka dni. Wyłączysz w Ustawieniach.',
  offerYes: 'Przypominaj',
  offerNo: 'Nie teraz',
  section: 'Przypomnienia',
  turnOn: 'Włącz',
  kind: { open: 'Otwarte liczenie', close: 'Cel blisko', rhythm: 'Stały dzień' },
  kindHint: {
    open: 'Licznik nietknięty od kilku dni.',
    close: 'Cel, do którego brakuje niewiele.',
    rhythm: 'Dzień tygodnia, w którym zwykle liczysz.',
  },
  hour: 'Pora dnia',
  hours: { 9: 'Rano', 13: 'Południe', 18: 'Wieczór' },
  lines: {
    open: [
      ['{name}: stanęło na {count}', 'Ostatnie stuknięcie: {day}. Licz dalej albo wyzeruj, żeby zapisać.'],
      ['Nadal {count}', '{name} czeka. Ostatni ruch: {day}. Przytrzymaj Zeruj, a trafi do historii.'],
      ['{count} i ani drgnie', '{name}, ostatnie stuknięcie: {day}. Koniec? Zapisz. Jeszcze nie? Licz dalej.'],
      ['Coś zostało na liczniku', '{name}: {count}, ostatnio: {day}. Bębenkom to obojętne. Historii może nie.'],
      ['{name}: liczenie w toku', 'Na razie {count}, ostatnie stuknięcie: {day}. Licz dalej od tego miejsca.'],
      ['Zostawione na {count}', 'To {name}, ostatni ruch: {day}. Zeruj zapisze wynik z godzinami; nic nie zginie.'],
    ],
    close: [
      ['Do celu: {left}', '{name}: {count} z {goal}.'],
      ['{name}: {count} z {goal}', 'Brakuje: {left}. Końcówka jest najkrótsza.'],
      ['Blisko {goal}', '{name}: jeszcze {left}.'],
      ['Pasek prawie pełny', '{name}, {count} z {goal}. Zostało: {left}.'],
      ['Stuknięcia do końca: {left}', '{name} stoi na {count}. Cel to {goal}.'],
      ['W zasięgu: {goal}', '{name}: jest {count}. Zostaje {left}.'],
    ],
    rhythm: [
      ['Znowu {day}', 'Dziś {day}. Poprzedni wynik dla „{name}”: {last}.'],
      ['Dziś {day}', '{name} to zwykle dzisiejsze liczenie. Ostatnio: {last}.'],
      ['Nawyk na dziś: {day}', '{name}: ostatnio {last}. Zacznij, kiedy chcesz.'],
      ['{name}, zgodnie z planem', 'Najczęściej liczysz to w dniu: {day}. Poprzednio skończyło się na {last}.'],
      ['Ten sam dzień, nowy wynik', 'Poprzednio ({day}) „{name}”: {last}.'],
      ['Liczenie: {day}', '{name}: ostatni wynik to {last}.'],
    ],
  },
};

export default n;
