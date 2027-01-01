import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Latão', signal: 'Vermelho', teal: 'Verde-azulado', cobalt: 'Azul', moss: 'Verde', plum: 'Ameixa' },

  countersTitle: 'Contadores',
  addCounter: 'Novo contador',
  defaultName: 'Contador',
  emptyTitle: 'Conte qualquer coisa',
  emptyHint: 'Pessoas na porta, voltas, repetições, carreiras. Um toque para cada.',
  openSettings: 'Ajustes',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} de ${goal}`),
  openHint: 'Abre o contador.',
  goalShort: (goal) => `Meta ${goal}`,

  back: 'Voltar',
  plateHint: (step) => `Toque em qualquer lugar para somar ${step}. Deslize para cima ou para baixo para mudar a contagem.`,
  minus: (step) => `Subtrair ${step}`,
  undo: 'Desfazer último toque',
  edit: 'Editar contador',
  history: 'Histórico',
  reset: 'Zerar',
  resetHint: 'Segure para zerar',
  savedToHistory: 'Salvo no histórico',
  undoReset: 'Desfazer',
  goalReached: 'Meta alcançada',
  pace: (perMinute) => `${perMinute} por min`,
  lastMinute: (n) => `${n} no último minuto`,
  sinceLast: (clock) => `Último toque há ${clock}`,
  sessionTime: (clock) => `Sessão ${clock}`,
  notStarted: 'Toque para começar a contar',
  atLimit: 'Esta é a contagem máxima.',

  editTitle: 'Editar contador',
  name: 'Nome',
  step: 'Passo',
  stepSpoken: (n) => `Passo ${n}`,
  goal: 'Meta',
  noGoal: 'Sem meta',
  goalValue: (n) => `Meta ${n}`,
  lessGoal: 'Diminuir meta',
  moreGoal: 'Aumentar meta',
  colorLabel: 'Cor',
  save: 'Salvar',
  cancel: 'Cancelar',
  deleteCounter: 'Excluir',
  deleteTitle: (name) => `Excluir ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `A contagem de ${count} será perdida para sempre.`
      : `A contagem de ${count} e ${sessions} ${sessions === 1 ? 'sessão salva' : 'sessões salvas'} serão perdidas para sempre.`,

  historyEmptyTitle: 'Nenhuma sessão ainda',
  historyEmptyHint: 'Zere um contador para salvar a sessão aqui.',
  sessionRow: (when, count, duration) => `${when} · ${count} em ${duration}`,
  shareCsv: 'Compartilhar CSV',
  runningNow: 'Contando agora',

  settingsTitle: 'Ajustes',
  counting: 'Contagem',
  tapClick: 'Clique tátil',
  tapClickHint: 'Uma leve vibração a cada contagem.',
  keepAwake: 'Manter tela ligada',
  keepAwakeHint: 'Enquanto um contador estiver aberto.',
  data: 'Seus dados',
  exportAll: 'Exportar tudo',
  exportHint: 'Todas as sessões em um arquivo CSV para planilhas.',
  about: 'Sobre',
  privacy: 'Privacidade',
  support: 'Suporte',
  terms: 'Termos de Uso',
  footer: 'Sem anúncios, sem conta. Funciona off-line.',
  unreadable: 'Não foi possível ler os dados salvos. Eles foram separados e nada foi gravado por cima.',
  shareFailed: 'Não foi possível compartilhar o arquivo.',

  csv: {
    counter: 'Contador', started: 'Início', ended: 'Fim', count: 'Contagem', taps: 'Toques', perMinute: 'Por minuto',
    status: 'Status', running: 'em andamento', filed: 'salva',
  },
};

export default s;
