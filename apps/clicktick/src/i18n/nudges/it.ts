import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Un colpetto ogni tanto?',
  offerBody: 'Solo sui tuoi conteggi, al massimo ogni pochi giorni. Si disattiva in Impostazioni.',
  offerYes: 'Avvisami',
  offerNo: 'Non ora',
  section: 'Promemoria',
  turnOn: 'Attiva',
  kind: { open: 'Conteggio aperto', close: 'Obiettivo vicino', rhythm: 'Giorno solito' },
  kindHint: {
    open: 'Un conteggio fermo da qualche giorno.',
    close: 'Un obiettivo quasi raggiunto.',
    rhythm: 'Il giorno della settimana in cui conti di solito.',
  },
  hour: 'Momento della giornata',
  hours: { 9: 'Mattina', 13: 'Mezzogiorno', 18: 'Sera' },
  lines: {
    open: [
      ['{name} è fermo a {count}', 'Ultimo tocco: {day}. Continua, oppure azzera per archiviarlo.'],
      ['Segna ancora {count}', '{name} aspetta da {day}. Tieni premuto Azzera e va nella cronologia.'],
      ['{count}, immobile', '{name}, intatto da {day}. Finito? Archivialo. Non ancora? Continua.'],
      ['Un numero sul contatore', '{name}: {count}, da {day}. Alle rotelle non importa. Alla cronologia forse sì.'],
      ['{name} è a metà', '{count} finora, ultimo tocco {day}. Riprendi da lì.'],
      ['Lasciato a {count}', 'Era {name}, {day}. Azzera lo archivia con gli orari; non si perde nulla.'],
    ],
    close: [
      ['Ne mancano {left}', '{name} è a {count} su {goal}.'],
      ['{name}: {count} su {goal}', 'Gli ultimi {left} sono i più brevi.'],
      ['Vicino a {goal}', 'A {name} ne mancano {left}.'],
      ['Barra quasi piena', '{name}, {count} su {goal}. Restano {left}.'],
      ['A {left} tocchi dalla fine', '{name} si è fermato a {count}. L’obiettivo è {goal}.'],
      ['A portata: {goal}', '{name} ha {count}. Restano {left}.'],
    ],
    rhythm: [
      ['Di nuovo {day}', 'L’ultimo {day}, {name} ha chiuso a {last}.'],
      ['Oggi è {day}', '{name} di solito si conta oggi. L’ultima volta: {last}.'],
      ['Abitudine: {day}', '{name} è arrivato a {last} l’ultima volta. Quando vuoi.'],
      ['{name}, in orario', 'Il giorno in cui lo conti di più: {day}. L’ultimo è finito a {last}.'],
      ['Stesso giorno, nuovo conto', 'Ultimo {day}: {name} è finito a {last}.'],
      ['Il tuo conteggio: {day}', '{name} è arrivato a {last} l’ultima volta.'],
    ],
  },
};

export default n;
