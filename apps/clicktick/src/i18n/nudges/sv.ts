import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Vill du ha en puff ibland?',
  offerBody: 'Bara om dina egna räkningar, högst med några dagars mellanrum. Stängs av i Inställningar.',
  offerYes: 'Puffa mig',
  offerNo: 'Inte nu',
  section: 'Puffar',
  turnOn: 'Slå på',
  kind: { open: 'Räkning står öppen', close: 'Målet inom räckhåll', rhythm: 'Vanlig dag' },
  kindHint: {
    open: 'En räkning som legat orörd i några dagar.',
    close: 'Ett mål som nästan är nått.',
    rhythm: 'Veckodagen du brukar räkna.',
  },
  hour: 'Tid på dagen',
  hours: { 9: 'Morgon', 13: 'Mitt på dagen', 18: 'Kväll' },
  lines: {
    open: [
      ['{name} stannade på {count}', 'Senaste trycket: {day}. Fortsätt, eller nollställ för att arkivera.'],
      ['Står kvar på {count}', '{name} har väntat sedan {day}. Håll in Nollställ så hamnar den i historiken.'],
      ['{count}, och där står det', '{name}, orörd sedan {day}. Klar? Arkivera. Inte än? Räkna vidare.'],
      ['En räkning ligger kvar', '{name}: {count}, sedan {day}. Sifferhjulen bryr sig inte. Din historik kanske gör det.'],
      ['{name} är halvvägs', '{count} hittills, senaste tryck {day}. Fortsätt där du slutade.'],
      ['Lämnad på {count}', 'Det var {name}, {day}. Nollställ arkiverar med tider; inget går förlorat.'],
    ],
    close: [
      ['{left} kvar', '{name} står på {count} av {goal}.'],
      ['{name}: {count} av {goal}', 'De sista {left} är de kortaste.'],
      ['Nära {goal}', '{name} behöver {left} till.'],
      ['Nästan full mätare', '{name}, {count} av {goal}. {left} kvar.'],
      ['{left} tryck från mål', '{name} stannade på {count}. Målet är {goal}.'],
      ['Inom räckhåll: {goal}', '{name} har {count}. Återstår {left}.'],
    ],
    rhythm: [
      ['Det är {day} igen', 'Förra räkningen av {name} en {day}: {last}.'],
      ['I dag är det {day}', '{name} brukar räknas i dag. Förra gången: {last}.'],
      ['En vana varje {day}', '{name} nådde {last} senast. Börja när du vill.'],
      ['{name}, enligt schemat', 'Du räknar den oftast på {day}ar. Den förra slutade på {last}.'],
      ['Samma dag, ny räkning', 'Förra gången ({day}) slutade {name} på {last}.'],
      ['Din räkning för {day}', '{name} nådde {last} förra gången.'],
    ],
  },
};

export default n;
