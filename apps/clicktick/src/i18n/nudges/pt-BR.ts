import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Quer um toque de vez em quando?',
  offerBody: 'Só sobre suas próprias contagens, no máximo a cada poucos dias. Desative em Ajustes.',
  offerYes: 'Quero avisos',
  offerNo: 'Agora não',
  section: 'Lembretes',
  turnOn: 'Ativar',
  kind: { open: 'Contagem em aberto', close: 'Meta ao alcance', rhythm: 'Dia de costume' },
  kindHint: {
    open: 'Uma contagem parada há alguns dias.',
    close: 'Uma meta quase alcançada.',
    rhythm: 'O dia da semana em que você costuma contar.',
  },
  hour: 'Horário',
  hours: { 9: 'Manhã', 13: 'Meio-dia', 18: 'Noite' },
  lines: {
    open: [
      ['{name} parou em {count}', 'Último toque: {day}. Continue, ou zere para arquivar.'],
      ['Ainda marcando {count}', '{name} espera desde {day}. Segure Zerar e vai para o histórico.'],
      ['{count} e nada muda', '{name}, sem toques desde {day}. Terminou? Arquive. Ainda não? Siga.'],
      ['Ficou uma contagem no contador', '{name}: {count}, desde {day}. Os números não ligam. Seu histórico talvez.'],
      ['{name} está no meio', '{count} até agora, último toque: {day}. Retome de onde parou.'],
      ['Deixado em {count}', 'Era {name}, {day}. Zerar arquiva com os horários; nada se perde.'],
    ],
    close: [
      ['Faltam {left}', '{name} está em {count} de {goal}.'],
      ['{name}: {count} de {goal}', 'Os últimos {left} são os mais curtos.'],
      ['Perto de {goal}', '{name} precisa de mais {left}.'],
      ['Barra quase cheia', '{name}, {count} de {goal}. Restam {left}.'],
      ['A {left} toques do fim', '{name} parou em {count}. A meta é {goal}.'],
      ['Ao alcance: {goal}', '{name} tem {count}. Sobram {left}.'],
    ],
    rhythm: [
      ['De novo {day}', 'Sua última contagem de {name} neste dia ({day}): {last}.'],
      ['Hoje é {day}', '{name} costuma ser contado hoje. Da última vez: {last}.'],
      ['Hábito de {day}', '{name} chegou a {last} da última vez. Quando quiser.'],
      ['{name}, na programação', 'Você conta mais neste dia: {day}. A última terminou em {last}.'],
      ['Mesmo dia, nova contagem', 'Da última vez ({day}), {name} terminou em {last}.'],
      ['Sua contagem de {day}', '{name} chegou a {last} da última vez.'],
    ],
  },
};

export default n;
