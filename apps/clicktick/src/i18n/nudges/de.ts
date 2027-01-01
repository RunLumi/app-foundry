import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Ab und zu ein Anstupser?',
  offerBody: 'Nur zu deinen eigenen Zählungen, höchstens alle paar Tage. Abschaltbar in den Einstellungen.',
  offerYes: 'Anstupsen',
  offerNo: 'Jetzt nicht',
  section: 'Anstupser',
  turnOn: 'Einschalten',
  kind: { open: 'Offene Zählung', close: 'Ziel in Reichweite', rhythm: 'Üblicher Tag' },
  kindHint: {
    open: 'Eine seit Tagen unberührte Zählung.',
    close: 'Ein fast erreichtes Ziel.',
    rhythm: 'Der Wochentag, an dem du meist zählst.',
  },
  hour: 'Tageszeit',
  hours: { 9: 'Morgens', 13: 'Mittags', 18: 'Abends' },
  lines: {
    open: [
      ['{name} steht bei {count}', 'Letzter Tipp: {day}. Weiterzählen oder zurücksetzen und ablegen.'],
      ['Noch immer auf {count}', '{name} wartet. Zuletzt: {day}. Zurücksetzen halten, und es liegt im Verlauf.'],
      ['{count} und unbewegt', '{name}, zuletzt angefasst: {day}. Fertig? Ablegen. Noch nicht? Weiter.'],
      ['Da steht noch eine Zahl', '{name}: {count}, Stand {day}. Den Rädchen ist das egal. Dem Verlauf vielleicht nicht.'],
      ['{name} ist mittendrin', 'Bisher {count}, letzter Tipp: {day}. Mach dort weiter.'],
      ['Liegen geblieben: {count}', 'Das war {name}, letzter Tag: {day}. Zurücksetzen legt es mit Zeiten ab; nichts geht verloren.'],
    ],
    close: [
      ['Noch {left}', '{name} steht bei {count} von {goal}.'],
      ['{name}: {count} von {goal}', 'Die letzten {left} sind die kürzesten.'],
      ['Kurz vor {goal}', '{name} braucht noch {left}.'],
      ['Balken fast voll', '{name}, {count} von {goal}. {left} übrig.'],
      ['{left} Tipps bis fertig', '{name} steht bei {count}. Das Ziel ist {goal}.'],
      ['In Reichweite: {goal}', '{name} hat {count}. Bleiben {left}.'],
    ],
    rhythm: [
      ['Wieder {day}', 'Letzter {day}: {name} endete bei {last}.'],
      ['Heute ist {day}', '{name} wird sonst heute gezählt. Letztes Mal: {last}.'],
      ['Gewohnheit: {day}', '{name} kam zuletzt auf {last}. Bereit, wenn du es bist.'],
      ['{name}, nach Plan', 'Dein häufigster Tag dafür: {day}. Zuletzt endete es bei {last}.'],
      ['Gleicher Tag, neue Zählung', 'Letzter {day}: {name} endete bei {last}.'],
      ['Deine Zählung: {day}', '{name} kam letztes Mal auf {last}.'],
    ],
  },
};

export default n;
