import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Latão', signal: 'Vermelho', teal: 'Verde-azulado', cobalt: 'Azul', moss: 'Verde', plum: 'Ameixa' },

  countersTitle: 'Contadores',
  addCounter: 'Novo contador',
  defaultName: 'Contador',
  emptyTitle: 'Conte o que quiser',
  emptyHint: 'Pessoas à porta, voltas, repetições, carreiras. Um toque para cada.',
  openSettings: 'Definições',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} de ${goal}`),
  openHint: 'Abre o contador.',
  goalShort: (goal) => `Objetivo ${goal}`,

  back: 'Voltar',
  plateHint: (step) => `Toque em qualquer sítio para somar ${step}. Deslize para cima ou para baixo para alterar a contagem.`,
  minus: (step) => `Subtrair ${step}`,
  undo: 'Anular último toque',
  edit: 'Editar contador',
  history: 'Histórico',
  reset: 'Repor',
  resetHint: 'Mantenha premido para repor',
  savedToHistory: 'Guardado no histórico',
  undoReset: 'Anular',
  goalReached: 'Objetivo atingido',
  pace: (perMinute) => `${perMinute} por min`,
  lastMinute: (n) => `${n} no último minuto`,
  sinceLast: (clock) => `Último toque há ${clock}`,
  sessionTime: (clock) => `Sessão ${clock}`,
  notStarted: 'Toque para começar a contar',
  atLimit: 'Esta é a contagem máxima.',

  editTitle: 'Editar contador',
  name: 'Nome',
  step: 'Incremento',
  stepSpoken: (n) => `Incremento ${n}`,
  goal: 'Objetivo',
  noGoal: 'Sem objetivo',
  goalValue: (n) => `Objetivo ${n}`,
  lessGoal: 'Diminuir objetivo',
  moreGoal: 'Aumentar objetivo',
  colorLabel: 'Cor',
  save: 'Guardar',
  cancel: 'Cancelar',
  deleteCounter: 'Eliminar',
  deleteTitle: (name) => `Eliminar ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `A contagem de ${count} será perdida para sempre.`
      : `A contagem de ${count} e ${sessions} ${sessions === 1 ? 'sessão guardada' : 'sessões guardadas'} serão perdidas para sempre.`,

  historyEmptyTitle: 'Ainda não há sessões',
  historyEmptyHint: 'Reponha um contador para guardar aqui a sessão.',
  sessionRow: (when, count, duration) => `${when} · ${count} em ${duration}`,
  shareCsv: 'Partilhar CSV',
  runningNow: 'A contar',

  settingsTitle: 'Definições',
  counting: 'Contagem',
  tapClick: 'Clique tátil',
  tapClickHint: 'Uma ligeira vibração em cada contagem.',
  keepAwake: 'Manter ecrã ligado',
  keepAwakeHint: 'Enquanto um contador estiver aberto.',
  data: 'Os seus dados',
  exportAll: 'Exportar tudo',
  exportHint: 'Todas as sessões num ficheiro CSV para folhas de cálculo.',
  about: 'Acerca de',
  privacy: 'Privacidade',
  support: 'Apoio',
  terms: 'Termos de Utilização',
  footer: 'Sem anúncios, sem conta. Funciona offline.',
  unreadable: 'Não foi possível ler os dados guardados. Foram postos de parte e nada foi escrito por cima.',
  shareFailed: 'Não foi possível partilhar o ficheiro.',

  csv: {
    counter: 'Contador', started: 'Início', ended: 'Fim', count: 'Contagem', taps: 'Toques', perMinute: 'Por minuto',
    status: 'Estado', running: 'em curso', filed: 'guardada',
  },
};

export default s;
