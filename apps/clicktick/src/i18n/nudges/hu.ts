import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Kér néha egy kis emlékeztetőt?',
  offerBody: 'Csak a saját számlálásairól, legfeljebb pár naponta. A Beállításokban kikapcsolható.',
  offerYes: 'Emlékeztessen',
  offerNo: 'Most nem',
  section: 'Emlékeztetők',
  turnOn: 'Bekapcsolás',
  kind: { open: 'Nyitott számlálás', close: 'Közel a cél', rhythm: 'Szokásos nap' },
  kindHint: {
    open: 'Pár napja érintetlen számlálás.',
    close: 'Majdnem elért cél.',
    rhythm: 'A hét napja, amikor számolni szokott.',
  },
  hour: 'Napszak',
  hours: { 9: 'Reggel', 13: 'Dél', 18: 'Este' },
  lines: {
    open: [
      ['{name}: itt állt meg: {count}', 'Utolsó koppintás: {day}. Folytassa, vagy nullázza és tegye el.'],
      ['Még mindig {count}', '{name} vár. Utolsó nap: {day}. Tartsa a Nullázást, és bekerül az előzményekbe.'],
      ['{count}, mozdulatlanul', '{name}, érintetlen. Utoljára: {day}. Kész? Tegye el. Még nem? Folytassa.'],
      ['Maradt egy szám', '{name}: {count}, utoljára {day}. A tárcsákat nem zavarja. Az előzményeket talán.'],
      ['{name} félbemaradt', 'Eddig {count}, utolsó koppintás: {day}. Vegye fel, ahol letette.'],
      ['Itt maradt: {count}', 'Ez volt: {name}, nap: {day}. A nullázás az időkkel együtt elteszi; semmi sem vész el.'],
    ],
    close: [
      ['Még {left}', '{name}: {count} / {goal}.'],
      ['{name}: {count} / {goal}', 'Az utolsó {left} a legrövidebb.'],
      ['Közel a cél: {goal}', '{name}: még {left} kell.'],
      ['Majdnem tele a sáv', '{name}, {count} / {goal}. Hátravan: {left}.'],
      ['{left} koppintás van hátra', '{name} itt állt meg: {count}. A cél: {goal}.'],
      ['Elérhető: {goal}', '{name}: most {count}. Marad {left}.'],
    ],
    rhythm: [
      ['Megint {day}', 'Múlt alkalommal ({day}) ez lett az eredmény: {name}, {last}.'],
      ['Ma {day} van', '{name}: ma szokott sorra kerülni. Legutóbb: {last}.'],
      ['Szokás: {day}', '{name} legutóbb eddig jutott: {last}. Amikor csak gondolja.'],
      ['{name}, menetrend szerint', 'Leggyakrabban ezen a napon számolja: {day}. A legutóbbi vége: {last}.'],
      ['Ugyanaz a nap, új számlálás', 'Előző alkalom, {day}: {name} vége {last}.'],
      ['Az ön napja: {day}', '{name} legutóbb ennyit ért el: {last}.'],
    ],
  },
};

export default n;
