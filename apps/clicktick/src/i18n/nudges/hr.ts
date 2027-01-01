import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Želite povremeni podsjetnik?',
  offerBody: 'Samo o vašim brojanjima, najviše svakih nekoliko dana. Isključuje se u Postavkama.',
  offerYes: 'Podsjećaj me',
  offerNo: 'Ne sada',
  section: 'Podsjetnici',
  turnOn: 'Uključi',
  kind: { open: 'Otvoreno brojanje', close: 'Cilj na dohvat', rhythm: 'Uobičajeni dan' },
  kindHint: {
    open: 'Brojanje netaknuto nekoliko dana.',
    close: 'Cilj koji je skoro postignut.',
    rhythm: 'Dan u tjednu kad obično brojite.',
  },
  hour: 'Doba dana',
  hours: { 9: 'Jutro', 13: 'Podne', 18: 'Večer' },
  lines: {
    open: [
      ['{name}: stalo na {count}', 'Zadnji dodir: {day}. Nastavite ili poništite i spremite.'],
      ['Još pokazuje {count}', '{name} čeka. Zadnji dan: {day}. Držite Poništi i odlazi u povijest.'],
      ['{count} i miruje', '{name}, netaknuto. Zadnji put: {day}. Gotovo? Spremite. Nije? Nastavite.'],
      ['Broj je ostao na brojaču', '{name}: {count}, zadnji put {day}. Kotačićima je svejedno. Povijesti možda nije.'],
      ['{name} je na pola', 'Zasad {count}, zadnji dodir: {day}. Nastavite gdje ste stali.'],
      ['Ostavljeno na {count}', 'To je bilo {name}, dan: {day}. Poništavanje ga sprema s vremenima; ništa se ne gubi.'],
    ],
    close: [
      ['Još {left}', '{name}: {count} od {goal}.'],
      ['{name}: {count} od {goal}', 'Zadnjih {left} najbrže prođe.'],
      ['Blizu cilja {goal}', '{name}: nedostaje {left}.'],
      ['Traka je skoro puna', '{name}, {count} od {goal}. Ostaje {left}.'],
      ['Do kraja još {left}', '{name}: stalo na {count}. Cilj je {goal}.'],
      ['Na dohvat: {goal}', '{name} ima {count}. Ostaje {left}.'],
    ],
    rhythm: [
      ['Opet {day}', 'Zadnji put ({day}) {name} je završilo na {last}.'],
      ['Danas je {day}', '{name} se obično broji danas. Prošli put: {last}.'],
      ['Navika: {day}', '{name}: prošli put {last}. Kad god želite.'],
      ['{name}, po rasporedu', 'Najčešće ga brojite na ovaj dan: {day}. Zadnji je stao na {last}.'],
      ['Isti dan, novo brojanje', 'Prošli {day}: {name} je završilo na {last}.'],
      ['Vaše brojanje: {day}', '{name} je zadnji put doseglo {last}.'],
    ],
  },
};

export default n;
