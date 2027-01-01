import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Et lille puf en gang imellem?',
  offerBody: 'Kun om dine egne tællinger, højst hver par dage. Slå fra i Indstillinger.',
  offerYes: 'Puf mig',
  offerNo: 'Ikke nu',
  section: 'Puf',
  turnOn: 'Slå til',
  kind: { open: 'Åben tælling', close: 'Målet i sigte', rhythm: 'Fast dag' },
  kindHint: {
    open: 'En tælling, der ikke er rørt i nogle dage.',
    close: 'Et mål, der næsten er nået.',
    rhythm: 'Den ugedag, du plejer at tælle.',
  },
  hour: 'Tidspunkt',
  hours: { 9: 'Morgen', 13: 'Middag', 18: 'Aften' },
  lines: {
    open: [
      ['{name} stoppede ved {count}', 'Sidste tryk: {day}. Fortsæt, eller nulstil for at gemme den.'],
      ['Står stadig på {count}', '{name} har ventet siden {day}. Hold Nulstil nede, så ryger den i historikken.'],
      ['{count} og står fast', '{name}, urørt siden {day}. Færdig? Gem den. Ikke endnu? Tæl videre.'],
      ['Et tal står tilbage', '{name}: {count}, siden {day}. Hjulene er ligeglade. Din historik er måske ikke.'],
      ['{name} er halvvejs talt', '{count} indtil nu, sidste tryk {day}. Tag den op, hvor du slap.'],
      ['Efterladt på {count}', 'Det var {name}, sidst {day}. Nulstil gemmer den med tider; intet går tabt.'],
    ],
    close: [
      ['{left} tilbage', '{name} står på {count} af {goal}.'],
      ['{name}: {count} af {goal}', 'De sidste {left} er de korteste.'],
      ['Tæt på {goal}', '{name} mangler {left}.'],
      ['Næsten fuld bjælke', '{name}, {count} af {goal}. {left} tilbage.'],
      ['{left} tryk fra mål', '{name} stoppede ved {count}. Målet er {goal}.'],
      ['Inden for rækkevidde: {goal}', '{name} har {count}. Så er der {left} igen.'],
    ],
    rhythm: [
      ['{day} igen', 'Sidste {day} endte {name} på {last}.'],
      ['Det er {day}', '{name} plejer at blive talt i dag. Sidst: {last}.'],
      ['En {day}-vane', '{name} nåede {last} sidst. Klar, når du er.'],
      ['{name}, efter planen', 'Dagen, du oftest tæller den: {day}. Sidst sluttede den på {last}.'],
      ['Samme dag, ny tælling', 'Sidste {day} sluttede {name} på {last}.'],
      ['Din {day}-tælling', '{name} nåede {last} sidste gang.'],
    ],
  },
};

export default n;
