import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const s: Strings = {
  areas: ['Pescoço', 'Ombros', 'Mãos', 'Olhos', 'Costas', 'Tornozelos'],
  moves: [
    {
      title: 'Um giro suave',
      detail:
        'Deixe os ombros baixos. Vire a cabeça um pouco para a esquerda, volte ao centro e depois tente a direita.',
    },
    {
      title: 'Orelha rumo ao ombro',
      detail:
        'Sente-se com a coluna ereta. Deixe uma orelha se aproximar do ombro, volte ao centro e troque de lado. Mantenha os dois ombros baixos.',
    },
    {
      title: 'Abra o peito',
      detail:
        'Sente-se com a coluna ereta e os braços relaxados. Leve os ombros para trás e para baixo com calma e solte.',
    },
    {
      title: 'Giros lentos de ombros',
      detail:
        'Suba os ombros em direção às orelhas, gire-os para trás e deixe-os cair. Faça círculos pequenos e suaves.',
    },
    {
      title: 'Abra as mãos',
      detail: 'Relaxe os punhos. Abra os dedos devagar e depois deixe-os se fechar de leve.',
    },
    {
      title: 'Vire as palmas',
      detail:
        'Apoie os antebraços nas coxas. Vire as palmas para cima devagar e depois para baixo. Deixe os punhos soltos.',
    },
    {
      title: 'Olhe para longe',
      detail:
        'Olhe além da tela, para algo distante. Pisque naturalmente. Continue olhando até o próximo aviso.',
    },
    {
      title: 'Trace um círculo lento',
      detail:
        'Mantenha a cabeça parada. Trace um círculo amplo e lento com os olhos, pisque e faça o círculo no outro sentido.',
    },
    {
      title: 'Gire na cadeira',
      detail:
        'Cruze os braços sem apertar. Com o quadril parado, gire o tronco um pouco para cada lado, voltando ao centro.',
    },
    {
      title: 'Alongue para o lado',
      detail:
        'Levante um braço e leve-o com suavidade para cima e para o lado. Mantenha o quadril no assento. Abaixe e troque de lado.',
    },
    {
      title: 'Ponta e flexão dos pés',
      detail:
        'Segure no assento. Estenda um pouco uma perna, aponte os dedos do pé para a frente e puxe-os de volta. Troque de pé.',
    },
    {
      title: 'Calcanhares e pontas',
      detail:
        'Pés apoiados, abaixo dos joelhos. Levante os calcanhares, abaixe e depois levante as pontas dos pés. Sem pressa.',
    },
  ],
  cues: {
    'Turn left': 'Vire à esquerda',
    'Turn right': 'Vire à direita',
    'Tilt left': 'Incline à esquerda',
    'Tilt right': 'Incline à direita',
    'Reach left': 'Para a esquerda',
    'Reach right': 'Para a direita',
    Hold: 'Segure',
    'Back to center': 'Volte ao centro',
    'Back and down': 'Para trás, baixo',
    Release: 'Solte',
    Rest: 'Descanse',
    Lift: 'Levante',
    'Roll back': 'Gire para trás',
    'Let them drop': 'Deixe cair',
    Settle: 'Acomode-se',
    'Open wide': 'Abra bem',
    'Curl loosely': 'Feche de leve',
    'Palms up': 'Palmas para cima',
    'Palms down': 'Palmas para baixo',
    'Look far away': 'Olhe para longe',
    Blink: 'Pisque',
    'Circle slowly': 'Círculo lento',
    'Circle back': 'Outro sentido',
    'Lower the arm': 'Abaixe o braço',
    'Point your toes': 'Aponte os pés',
    'Draw them back': 'Puxe de volta',
    'Switch feet': 'Troque o pé',
    'Heels up': 'Suba os calcanhares',
    Lower: 'Abaixe',
    'Toes up': 'Suba as pontas',
  },

  reminders: 'Lembretes',
  cancel: 'Cancelar',
  home: 'Início',

  temporaryMode: 'Modo temporário. Salvamento e lembretes indisponíveis.',
  storageUnavailable:
    'As alterações são temporárias. O armazenamento do aparelho está indisponível.',
  checkNotifications: 'Verifique os ajustes de notificação.',
  remindersBlocked:
    'Os lembretes estão bloqueados. Permita notificações nos ajustes do sistema ou salve com os lembretes desativados.',
  checkSystemNotifications: 'Verifique os ajustes de notificação do sistema e tente de novo.',
  allowOrTurnOff: 'Permita notificações nos ajustes do sistema ou desative os lembretes.',
  couldNotSchedule: 'Não foi possível agendar os lembretes. Tente de novo.',
  systemSettings: 'Ajustes do sistema',

  updatingSchedule: 'Atualizando a agenda…',
  scheduleUnconfirmed: 'Agenda não confirmada',
  remindersOff: 'Lembretes desativados',
  nextBreak: (when) => `Próxima pausa · ${when}`,
  noBreaksInWindow: 'Sem pausas neste período',

  breakReady: 'Está na hora da sua próxima pausa.',
  breaksTodayMicro: (n) => `${plural(n, 'pausa', 'pausas')} hoje`,
  takeABreather: 'Respire um pouco.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Começar pausa',
  startBreakSpoken: 'Começa uma pausa guiada na cadeira',
  safetyHome:
    'Use uma cadeira firme, sem rodinhas. Mova-se com suavidade e pare se sentir dor ou tontura.',
  startWith: 'Comece por',
  rotate: 'Alternar',
  quietUntil: (when) => `Silêncio até ${when}`,
  meetingComingUp: 'Reunião chegando?',
  resumeSchedule: 'Retomar agenda',
  pauseMinutes: (m) => `Pausar ${m} min`,
  pauseMinutesSpoken: (m) => `Pausar os lembretes por ${plural(m, 'minuto', 'minutos')}`,
  doneForToday: 'Encerrar hoje',
  setWorkHours: 'Definir horário',
  browseGuides: 'Ver guias',
  browseGuidesSpoken: 'Mostra os doze movimentos na cadeira',
  browserTrial: 'Teste no navegador · Os lembretes só aparecem com esta página aberta e visível.',

  seatedGuides: 'Guias na cadeira',
  guidesIntro:
    'Pés apoiados. Respire normalmente e fique em uma amplitude fácil. Faça apenas movimentos confortáveis. Se tiver restrições, consulte um profissional de saúde.',
  chooseArea: (area) => `Escolher ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Começar as pausas por ${area.toLowerCase()}`,

  secondsLeft: (n) =>
    `${n === 1 ? 'Falta' : 'Faltam'} ${plural(n, 'segundo', 'segundos')} neste movimento`,
  sec: 's',
  paused: 'Pausado',
  now: 'Agora',
  restWhenYouLike: 'Descanse quando quiser',
  nextMove: (title) => `A seguir · ${title}`,
  lastMovement: 'Último movimento',
  resume: 'Continuar',
  pause: 'Pausar',
  swapMove: 'Trocar movimento',
  endEarly: 'Encerrar antes',
  stopIfUncomfortable: 'Pare se sentir desconforto. Descanse quando quiser.',
  moveOf: (n, count) => `Movimento ${n} de ${count}`,
  moveAnnouncement: (n, count, title) => `Movimento ${n} de ${count}: ${title}`,

  breakComplete: 'Pausa concluída.',
  breaksTodayCount: (n) => (n === 1 ? 'pausa hoje' : 'pausas hoje'),
  done: 'Concluir',
  doneSpoken: 'Volta para a tela inicial',

  lastSevenDays: 'Últimos sete dias',
  daysWithABreak: (n) => `${plural(n, 'dia', 'dias')} com pausa`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'pausa', 'pausas')}`,

  yourWorkday: 'Seu expediente',
  settingsIntroWeb: 'Teste no navegador. Deixe esta aba visível para receber lembretes na página.',
  settingsIntro:
    'Lembretes locais e discretos. Sem acesso à agenda. Só pedimos permissão para notificações quando você salva com os lembretes ativados.',
  remindersOn: 'Lembretes ativados',
  off: 'Desativados',
  workDays: 'Dias de trabalho',
  from: (time) => `Das ${time}`,
  until: (time) => `Até ${time}`,
  later: 'Mais tarde',
  earlier: 'Mais cedo',
  startLater: 'Começar uma hora mais tarde',
  startEarlier: 'Começar uma hora mais cedo',
  endLater: 'Terminar uma hora mais tarde',
  endEarlier: 'Terminar uma hora mais cedo',
  remindEvery: 'Lembrar a cada · minutos',
  lunchMuted: 'Almoço silenciado · 12–13',
  muteLunch: 'Silenciar almoço · 12–13',
  scheduleNote:
    'O primeiro lembrete vem um intervalo após o início do trabalho. A hora final fica em silêncio. Abra o app toda semana e depois de viajar para renovar até 48 próximos alertas.',
  comingUp: 'Em breve',
  noUpcoming: 'Selecione um dia e defina um período de trabalho maior.',
  tapsOn: 'Toques ativados',
  tapsOff: 'Toques desativados',
  tapsOnSpoken: 'Os toques suaves de vibração entre os movimentos estão ativados',
  tapsOffSpoken: 'Os toques suaves de vibração entre os movimentos estão desativados',
  saveSchedule: 'Salvar agenda',
  updatingReminders: 'Atualizando lembretes…',
  onThisDevice: 'Neste aparelho',
  storedNote:
    'Só seus ajustes e os últimos 500 horários de conclusão são salvos neste aparelho. Sem conta.',
  statsNote:
    ' Estatísticas de uso anônimas (aberturas do app, duração das sessões, contagem de recursos usados) vão para nosso próprio servidor e ficam ativadas até você desativá-las abaixo.',
  privacyPolicy: 'Política de privacidade',
  privacyPolicySpoken: 'Abre a política de privacidade do DeskBreak no navegador',
  couldNotOpenPrivacy: 'Não foi possível abrir a política de privacidade.',
  shareHistory: 'Compartilhar histórico',
  shareHistorySpoken: 'Compartilha os horários de conclusão como texto CSV',
  couldNotShare: 'Não foi possível compartilhar o histórico.',
  clearHistory: 'Apagar histórico',
  clearTitle: 'Apagar o histórico de pausas?',
  clearMessage: (n) =>
    `Isso remove ${plural(n, 'horário de pausa salvo', 'horários de pausa salvos')} deste aparelho. Os ajustes continuam.`,
  clearConfirm: 'Apagar',
  undoClear: 'Desfazer',
  undoClearSpoken: 'Restaura o histórico de pausas que você acabou de apagar',
  historyCleared: 'Histórico apagado.',

  channelName: 'Pausas discretas na mesa',
  notificationTitle: 'Um momento longe da tela',
  notificationBody: 'Que tal uma pausa na cadeira? Abra o DeskBreak quando for um bom momento.',
};

export default s;
