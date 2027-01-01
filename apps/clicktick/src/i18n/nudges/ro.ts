import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Un semn din când în când?',
  offerBody: 'Doar despre numărătorile tale, cel mult o dată la câteva zile. Se oprește din Setări.',
  offerYes: 'Dă-mi de știre',
  offerNo: 'Nu acum',
  section: 'Mementouri',
  turnOn: 'Activează',
  kind: { open: 'Numărătoare deschisă', close: 'Ținta aproape', rhythm: 'Ziua obișnuită' },
  kindHint: {
    open: 'O numărătoare neatinsă de câteva zile.',
    close: 'O țintă aproape atinsă.',
    rhythm: 'Ziua în care numeri de obicei.',
  },
  hour: 'Momentul zilei',
  hours: { 9: 'Dimineața', 13: 'La prânz', 18: 'Seara' },
  lines: {
    open: [
      ['{name} s-a oprit la {count}', 'Ultima atingere: {day}. Continuă sau resetează ca să o salvezi.'],
      ['Tot la {count}', '{name} așteaptă. Ultima mișcare: {day}. Ții apăsat Resetare și intră în istoric.'],
      ['{count} și nu se clintește', '{name}, neatins din ziua: {day}. Gata? Salveaz-o. Încă nu? Continuă.'],
      ['A rămas ceva pe contor', '{name}: {count}, ultima dată: {day}. Rotițele nu se supără. Istoricul poate.'],
      ['{name} e la jumătatea drumului', '{count} până acum, ultima atingere: {day}. Reia de unde ai rămas.'],
      ['Lăsat la {count}', 'Era {name}, {day}. Resetarea îl salvează cu orele; nimic nu se pierde.'],
    ],
    close: [
      ['Mai sunt {left}', '{name} e la {count} din {goal}.'],
      ['{name}: {count} din {goal}', 'Ultimele {left} sunt cele mai scurte.'],
      ['Aproape de {goal}', '{name} mai are nevoie de {left}.'],
      ['Bara e aproape plină', '{name}, {count} din {goal}. Rămân {left}.'],
      ['Atingeri rămase: {left}', '{name} s-a oprit la {count}. Ținta e {goal}.'],
      ['La îndemână: {goal}', '{name} are {count}. Rest: {left}.'],
    ],
    rhythm: [
      ['Iar e {day}', 'Ultima numărătoare pentru {name} în ziua asta ({day}): {last}.'],
      ['Azi e {day}', '{name} se numără de obicei azi. Data trecută: {last}.'],
      ['Obicei de {day}', '{name} a ajuns la {last} data trecută. Când vrei tu.'],
      ['{name}, conform programului', 'Îl numeri cel mai des în ziua: {day}. Ultima s-a încheiat la {last}.'],
      ['Aceeași zi, alt total', 'Data trecută ({day}), {name} s-a încheiat la {last}.'],
      ['Numărătoarea de {day}', '{name} a ajuns la {last} ultima oară.'],
    ],
  },
};

export default n;
