import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Chcete občas připomenout?',
  offerBody: 'Jen o vašich počtech, nanejvýš jednou za pár dní. Vypnete v Nastavení.',
  offerYes: 'Připomínat',
  offerNo: 'Teď ne',
  section: 'Připomínky',
  turnOn: 'Zapnout',
  kind: { open: 'Neuzavřený počet', close: 'Cíl na dosah', rhythm: 'Obvyklý den' },
  kindHint: {
    open: 'Počet, na který se pár dní nesáhlo.',
    close: 'Cíl, který je skoro splněný.',
    rhythm: 'Den v týdnu, kdy obvykle počítáte.',
  },
  hour: 'Denní doba',
  hours: { 9: 'Ráno', 13: 'Poledne', 18: 'Večer' },
  lines: {
    open: [
      ['{name}: stojí na {count}', 'Poslední klik: {day}. Pokračujte, nebo vynulujte a uložte.'],
      ['Pořád ukazuje {count}', '{name} čeká. Poslední den: {day}. Podržením Vynulovat přejde do historie.'],
      ['{count} a ani hnout', '{name}, beze změny. Naposledy: {day}. Hotovo? Uložte. Ne? Klikejte dál.'],
      ['Na počítadle něco zbylo', '{name}: {count}. Naposledy: {day}. Kolečkům to nevadí. Historii možná ano.'],
      ['{name} je rozpočítáno', 'Zatím {count}, poslední klik: {day}. Navažte, kde jste skončili.'],
      ['Zůstalo na {count}', 'To bylo {name}, den: {day}. Vynulování ho uloží i s časy, nic se neztratí.'],
    ],
    close: [
      ['Zbývá {left}', '{name}: {count} z {goal}.'],
      ['{name}: {count} z {goal}', 'Posledních {left} uteče nejrychleji.'],
      ['Blízko cíli {goal}', '{name}: chybí už jen {left}.'],
      ['Ukazatel skoro plný', '{name}, {count} z {goal}. Zbývá {left}.'],
      ['Do konce zbývá {left}', '{name}: stojí na {count}. Cíl je {goal}.'],
      ['Na dosah: {goal}', '{name} má {count}. Zbývá {left}.'],
    ],
    rhythm: [
      ['Zase je {day}', 'Minulý počet pro {name} v tento den ({day}) byl {last}.'],
      ['Dnes je {day}', '{name} se obvykle počítá dnes. Minule: {last}.'],
      ['Zvyk na den {day}', '{name}: minule to bylo {last}. Až budete chtít.'],
      ['{name} podle rozvrhu', 'Počítáte ho nejčastěji v tento den: {day}. Minule skončil na {last}.'],
      ['Stejný den, nový počet', 'Minule ({day}) skončil {name} na {last}.'],
      ['Váš počet: {day}', '{name}: naposledy {last}.'],
    ],
  },
};

export default n;
