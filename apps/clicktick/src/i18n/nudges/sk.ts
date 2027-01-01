import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Občas pripomenúť?',
  offerBody: 'Len o vašich počítadlách, najviac raz za pár dní. Vypnete v Nastaveniach.',
  offerYes: 'Pripomínať',
  offerNo: 'Teraz nie',
  section: 'Pripomienky',
  turnOn: 'Zapnúť',
  kind: { open: 'Otvorené počítanie', close: 'Cieľ na dosah', rhythm: 'Zvyčajný deň' },
  kindHint: {
    open: 'Počet, ktorého ste sa pár dní nedotkli.',
    close: 'Cieľ, ku ktorému chýba málo.',
    rhythm: 'Deň v týždni, keď zvyčajne počítate.',
  },
  hour: 'Čas dňa',
  hours: { 9: 'Ráno', 13: 'Poludnie', 18: 'Večer' },
  lines: {
    open: [
      ['{name}: zastalo na {count}', 'Posledné ťuknutie: {day}. Počítajte ďalej alebo vynulujte a uložte.'],
      ['Stále {count}', '{name} čaká. Posledný pohyb: {day}. Podržte Vynulovať a pôjde do histórie.'],
      ['{count} a ani sa nehne', '{name}, posledné ťuknutie: {day}. Hotovo? Uložte. Ešte nie? Pokračujte.'],
      ['Na počítadle niečo ostalo', '{name}: {count}, naposledy: {day}. Kolieskam je to jedno. Histórii možno nie.'],
      ['{name}: počítanie beží', 'Zatiaľ {count}, posledné ťuknutie: {day}. Pokračujte tam, kde ste skončili.'],
      ['Ostalo na {count}', 'To je {name}, naposledy: {day}. Vynulovanie uloží počet aj s časmi; nič sa nestratí.'],
    ],
    close: [
      ['Do cieľa: {left}', '{name}: {count} z {goal}.'],
      ['{name}: {count} z {goal}', 'Chýba: {left}. Záver býva najkratší.'],
      ['Blízko {goal}', '{name}: ešte {left}.'],
      ['Pruh je takmer plný', '{name}, {count} z {goal}. Zostáva: {left}.'],
      ['Ťuknutia do konca: {left}', '{name} stojí na {count}. Cieľ je {goal}.'],
      ['Na dosah: {goal}', '{name}: je tu {count}. Zostáva {left}.'],
    ],
    rhythm: [
      ['Opäť {day}', 'Dnes je {day}. Minulý výsledok pre „{name}“: {last}.'],
      ['Dnes je {day}', '{name} sa zvyčajne počíta dnes. Naposledy: {last}.'],
      ['Zvyk na {day}', '{name}: naposledy {last}. Začnite, keď chcete.'],
      ['{name}, podľa plánu', 'Najčastejšie to počítate v deň: {day}. Minule sa skončilo na {last}.'],
      ['Rovnaký deň, nový počet', 'Minule ({day}) „{name}“: {last}.'],
      ['Počítanie: {day}', '{name}: posledný výsledok je {last}.'],
    ],
  },
};

export default n;
