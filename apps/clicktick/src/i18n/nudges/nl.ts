import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Af en toe een seintje?',
  offerBody: 'Alleen over je eigen tellingen, hooguit eens in de paar dagen. Uit te zetten bij Instellingen.',
  offerYes: 'Geef een seintje',
  offerNo: 'Niet nu',
  section: 'Seintjes',
  turnOn: 'Zet aan',
  kind: { open: 'Telling staat open', close: 'Doel in zicht', rhythm: 'Vaste dag' },
  kindHint: {
    open: 'Een telling die een paar dagen niet is aangeraakt.',
    close: 'Een doel dat bijna gehaald is.',
    rhythm: 'De weekdag waarop je meestal telt.',
  },
  hour: 'Tijdstip',
  hours: { 9: 'Ochtend', 13: 'Middag', 18: 'Avond' },
  lines: {
    open: [
      ['{name} bleef staan op {count}', 'Laatste tik: {day}. Tel door, of zet op nul om te bewaren.'],
      ['Nog steeds op {count}', '{name} wacht sinds {day}. Eén keer Reset vasthouden en het staat in de geschiedenis.'],
      ['{count}, en dat blijft zo', '{name}, onaangeroerd sinds {day}. Klaar? Opbergen. Nog niet? Doortellen.'],
      ['Er staat nog een telling', '{name}: {count}, sinds {day}. De wieltjes vinden het prima. Je geschiedenis misschien niet.'],
      ['{name} is halverwege', '{count} tot nu toe, laatste tik {day}. Ga verder waar je was.'],
      ['Achtergelaten op {count}', 'Dat was {name}, {day}. Reset bewaart het met tijden; er gaat niets verloren.'],
    ],
    close: [
      ['Nog {left}', '{name} staat op {count} van {goal}.'],
      ['{name}: {count} van {goal}', 'De laatste {left} zijn de kortste.'],
      ['Dicht bij {goal}', '{name} heeft er nog {left} nodig.'],
      ['De balk is bijna vol', '{name}, {count} van {goal}. Nog {left}.'],
      ['{left} tikken van klaar', '{name} stopte op {count}. Het doel is {goal}.'],
      ['Binnen bereik: {goal}', '{name} heeft {count}. Blijft over: {left}.'],
    ],
    rhythm: [
      ['Weer {day}', 'Je vorige telling van {name} op {day}: {last}.'],
      ['Het is {day}', '{name} wordt meestal vandaag geteld. Vorige keer: {last}.'],
      ['Gewoonte op {day}', '{name} kwam de vorige keer tot {last}. Begin wanneer je wilt.'],
      ['{name}, volgens rooster', 'Je telt dit meestal op {day}. De laatste keer eindigde op {last}.'],
      ['Zelfde dag, nieuwe stand', 'Vorige {day} eindigde {name} op {last}.'],
      ['Je telling op {day}', '{name} kwam de vorige keer tot {last}.'],
    ],
  },
};

export default n;
