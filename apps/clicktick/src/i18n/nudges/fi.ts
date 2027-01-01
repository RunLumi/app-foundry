import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Muistutus silloin tällöin?',
  offerBody: 'Vain omista laskennoistasi, enintään muutaman päivän välein. Pois Asetuksista.',
  offerYes: 'Muistuta',
  offerNo: 'Ei nyt',
  section: 'Muistutukset',
  turnOn: 'Ota käyttöön',
  kind: { open: 'Laskenta kesken', close: 'Tavoite lähellä', rhythm: 'Tuttu päivä' },
  kindHint: {
    open: 'Laskenta, johon ei ole koskettu päiviin.',
    close: 'Melkein saavutettu tavoite.',
    rhythm: 'Viikonpäivä, jona yleensä lasket.',
  },
  hour: 'Kellonaika',
  hours: { 9: 'Aamu', 13: 'Keskipäivä', 18: 'Ilta' },
  lines: {
    open: [
      ['{name} jäi lukuun {count}', 'Viime napautus: {day}. Jatka, tai nollaa ja arkistoi.'],
      ['Yhä lukemassa {count}', '{name} odottaa. Viime päivä: {day}. Pidä Nollaa pohjassa, niin se siirtyy historiaan.'],
      ['{count} eikä liikettä', '{name}, koskematta. Viimeksi: {day}. Valmis? Arkistoi. Ei vielä? Jatka.'],
      ['Laskuriin jäi luku', '{name}: {count}, viimeksi {day}. Rattaita ei haittaa. Historiaa ehkä.'],
      ['{name} on kesken', 'Tähän asti {count}, viime napautus: {day}. Jatka siitä.'],
      ['Jäi kohtaan {count}', 'Se oli {name}, päivä: {day}. Nollaus arkistoi sen aikoineen; mitään ei katoa.'],
    ],
    close: [
      ['{left} jäljellä', '{name}: {count}/{goal}.'],
      ['{name}: {count}/{goal}', 'Viimeiset {left} ovat lyhimmät.'],
      ['Lähellä lukua {goal}', '{name}: puuttuu vielä {left}.'],
      ['Palkki melkein täynnä', '{name}, {count}/{goal}. Jäljellä {left}.'],
      ['{left} napautusta maaliin', '{name} jäi lukuun {count}. Tavoite on {goal}.'],
      ['Ulottuvilla: {goal}', '{name}: nyt {count}. Jää {left}.'],
    ],
    rhythm: [
      ['Taas {day}', 'Viime kerralla ({day}) {name} päättyi lukuun {last}.'],
      ['Tänään on {day}', '{name} lasketaan yleensä tänään. Viimeksi: {last}.'],
      ['Tapa: {day}', '{name} ylsi viimeksi lukuun {last}. Aloita, kun haluat.'],
      ['{name} aikataulussa', 'Lasket sitä useimmin tänä päivänä: {day}. Viimeksi se päättyi lukuun {last}.'],
      ['Sama päivä, uusi lasku', 'Edellinen {day}: {name} päättyi lukuun {last}.'],
      ['Laskentapäiväsi: {day}', '{name} ylsi viime kerralla lukuun {last}.'],
    ],
  },
};

export default n;
