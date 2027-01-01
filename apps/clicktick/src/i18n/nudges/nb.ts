import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Vil du ha et lite dytt av og til?',
  offerBody: 'Bare om dine egne tellinger, høyst med noen dagers mellomrom. Kan slås av i Innstillinger.',
  offerYes: 'Gi meg dytt',
  offerNo: 'Ikke nå',
  section: 'Dytt',
  turnOn: 'Slå på',
  kind: { open: 'Telling står åpen', close: 'Målet i sikte', rhythm: 'Fast dag' },
  kindHint: {
    open: 'En telling som har ligget urørt noen dager.',
    close: 'Et mål som nesten er nådd.',
    rhythm: 'Ukedagen du pleier å telle.',
  },
  hour: 'Tidspunkt',
  hours: { 9: 'Morgen', 13: 'Midt på dagen', 18: 'Kveld' },
  lines: {
    open: [
      ['{name} stanset på {count}', 'Siste trykk: {day}. Fortsett, eller nullstill for å arkivere.'],
      ['Står fortsatt på {count}', '{name} har ventet siden {day}. Ett langt trykk på Nullstill legger den i historikken.'],
      ['{count}, og der står det', '{name}, urørt siden {day}. Ferdig? Arkiver. Ikke ferdig? Tell videre.'],
      ['En telling ligger igjen', '{name}: {count}, siden {day}. Tallhjulene bryr seg ikke. Historikken din gjør kanskje det.'],
      ['{name} er midt i tellingen', '{count} så langt, siste trykk {day}. Ta den opp der du slapp.'],
      ['Forlatt på {count}', 'Det var {name}, {day}. Nullstill arkiverer med klokkeslett; ingenting går tapt.'],
    ],
    close: [
      ['{left} igjen', '{name} står på {count} av {goal}.'],
      ['{name}: {count} av {goal}', 'De siste {left} er de korteste.'],
      ['Nær {goal}', '{name} mangler {left}.'],
      ['Nesten full stolpe', '{name}, {count} av {goal}. {left} igjen.'],
      ['{left} trykk fra mål', '{name} stanset på {count}. Målet er {goal}.'],
      ['Innen rekkevidde: {goal}', '{name} har {count}. Da gjenstår {left}.'],
    ],
    rhythm: [
      ['Det er {day} igjen', 'Forrige telling av {name} på en {day}: {last}.'],
      ['I dag er det {day}', '{name} pleier å bli talt i dag. Sist: {last}.'],
      ['En vane hver {day}', '{name} kom til {last} sist. Klar når du er.'],
      ['{name}, etter planen', 'Du teller den oftest på {day}er. Den forrige endte på {last}.'],
      ['Samme dag, ny telling', 'Forrige {day} endte {name} på {last}.'],
      ['Tellingen for {day}', '{name} kom til {last} sist.'],
    ],
  },
};

export default n;
