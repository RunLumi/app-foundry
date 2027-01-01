import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Vols un avís de tant en tant?',
  offerBody: 'Només sobre els teus recomptes, com a molt cada pocs dies. Es desactiva a Configuració.',
  offerYes: 'Avisa’m',
  offerNo: 'Ara no',
  section: 'Avisos',
  turnOn: 'Activa',
  kind: { open: 'Recompte obert', close: 'Objectiu a prop', rhythm: 'Dia habitual' },
  kindHint: {
    open: 'Un recompte sense tocar fa dies.',
    close: 'Un objectiu gairebé assolit.',
    rhythm: 'El dia de la setmana que sols comptar.',
  },
  hour: 'Moment del dia',
  hours: { 9: 'Matí', 13: 'Migdia', 18: 'Vespre' },
  lines: {
    open: [
      ['{name} s’ha quedat a {count}', 'Últim toc: {day}. Continua, o reinicia per arxivar-lo.'],
      ['Encara marca {count}', '{name} espera des d’aquell dia: {day}. Mantén Reinicia i passa a l’historial.'],
      ['{count} i aguantant', '{name}, sense tocar. Últim dia: {day}. Acabat? Arxiva’l. Si no, endavant.'],
      ['Un número al comptador', '{name}: {count}. Últim toc: {day}. A les rodes tant els és. A l’historial potser no.'],
      ['{name} va a mitges', '{count} de moment, últim toc: {day}. Reprèn-lo on el vas deixar.'],
      ['Deixat a {count}', 'Era {name}, i el dia, {day}. Reinicia l’arxiva amb les hores; no es perd res.'],
    ],
    close: [
      ['En falten {left}', '{name} és a {count} de {goal}.'],
      ['{name}: {count} de {goal}', 'Els últims {left} són els més curts.'],
      ['A tocar de {goal}', 'A {name} li’n falten {left}.'],
      ['La barra gairebé plena', '{name}, {count} de {goal}. En queden {left}.'],
      ['A {left} tocs del final', '{name} s’ha quedat a {count}. L’objectiu és {goal}.'],
      ['A l’abast: {goal}', '{name} en té {count}. En queden {left}.'],
    ],
    rhythm: [
      ['Torna a ser {day}', 'L’últim {day} vas tancar {name} amb {last}.'],
      ['Avui és {day}', '{name} se sol comptar avui. L’última vegada: {last}.'],
      ['Costum: {day}', '{name} va arribar a {last} l’última vegada. Quan vulguis.'],
      ['{name}, segons l’horari', 'El comptes sobretot aquest dia: {day}. L’últim va acabar en {last}.'],
      ['Mateix dia, compte nou', 'L’últim {day}, {name} va acabar en {last}.'],
      ['El teu recompte: {day}', '{name} va arribar a {last} l’última vegada.'],
    ],
  },
};

export default n;
