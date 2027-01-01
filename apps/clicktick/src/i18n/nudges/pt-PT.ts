import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Quer um aviso de vez em quando?',
  offerBody: 'Apenas sobre as suas contagens, no máximo de poucos em poucos dias. Desligue nas Definições.',
  offerYes: 'Quero avisos',
  offerNo: 'Agora não',
  section: 'Lembretes',
  turnOn: 'Ativar',
  kind: { open: 'Contagem em aberto', close: 'Objetivo à vista', rhythm: 'Dia habitual' },
  kindHint: {
    open: 'Uma contagem parada há alguns dias.',
    close: 'Um objetivo quase atingido.',
    rhythm: 'O dia da semana em que costuma contar.',
  },
  hour: 'Altura do dia',
  hours: { 9: 'Manhã', 13: 'Meio-dia', 18: 'Noite' },
  lines: {
    open: [
      ['{name} parou em {count}', 'Último toque: {day}. Continue, ou reponha para arquivar.'],
      ['Continua em {count}', '{name} está à espera desde {day}. Manter Repor envia-a para o histórico.'],
      ['{count} e assim fica', '{name}, sem toques desde {day}. Terminou? Arquive. Ainda não? Continue.'],
      ['Ficou uma contagem no contador', '{name}: {count}, desde {day}. Os algarismos não se importam. O histórico talvez.'],
      ['{name} está a meio', '{count} até agora, último toque: {day}. Retome onde ficou.'],
      ['Ficou em {count}', 'Era {name}, {day}. Repor arquiva com as horas; nada se perde.'],
    ],
    close: [
      ['Faltam {left}', '{name} está em {count} de {goal}.'],
      ['{name}: {count} de {goal}', 'Os últimos {left} são os mais curtos.'],
      ['Perto de {goal}', '{name} precisa de mais {left}.'],
      ['Barra quase cheia', '{name}, {count} de {goal}. Restam {left}.'],
      ['A {left} toques do fim', '{name} parou em {count}. O objetivo é {goal}.'],
      ['Ao alcance: {goal}', '{name} tem {count}. Sobram {left}.'],
    ],
    rhythm: [
      ['Outra vez {day}', 'A sua última contagem de {name} neste dia ({day}): {last}.'],
      ['Hoje é {day}', '{name} costuma ser contado hoje. Da última vez: {last}.'],
      ['Hábito de {day}', '{name} chegou a {last} da última vez. Quando quiser.'],
      ['{name}, dentro do horário', 'Conta-o sobretudo neste dia: {day}. A última terminou em {last}.'],
      ['Mesmo dia, nova contagem', 'Da última vez ({day}), {name} terminou em {last}.'],
      ['A sua contagem de {day}', '{name} chegou a {last} da última vez.'],
    ],
  },
};

export default n;
