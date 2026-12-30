import type { Strings } from '../types.ts';

const plural = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

const s: Strings = {
  areas: ['Pescoço', 'Ombros', 'Mãos', 'Olhos', 'Costas', 'Tornozelos'],
  moves: [
    {
      title: 'Uma rotação suave',
      detail:
        'Mantenha os ombros descontraídos. Rode um pouco a cabeça para a esquerda, volte ao centro e experimente para a direita.',
    },
    {
      title: 'Orelha na direção do ombro',
      detail:
        'Sente-se direito. Deixe uma orelha aproximar-se do ombro, volte ao centro e mude de lado. Mantenha os dois ombros em baixo.',
    },
    {
      title: 'Abra o peito',
      detail:
        'Sente-se direito, com os braços relaxados. Leve os ombros para trás e para baixo com calma e depois solte.',
    },
    {
      title: 'Rotações lentas dos ombros',
      detail:
        'Eleve os ombros em direção às orelhas, rode-os para trás e deixe-os cair. Faça círculos pequenos e fluidos.',
    },
    {
      title: 'Abra as mãos',
      detail: 'Relaxe os pulsos. Abra os dedos devagar e depois deixe-os fechar levemente.',
    },
    {
      title: 'Virar as palmas',
      detail:
        'Apoie os antebraços nas coxas. Vire lentamente as palmas para cima e depois para baixo. Mantenha os pulsos soltos.',
    },
    {
      title: 'Olhe para longe',
      detail:
        'Olhe para lá do ecrã, para algo distante. Pestaneje naturalmente. Continue a olhar até à próxima indicação.',
    },
    {
      title: 'Desenhe um círculo lento',
      detail:
        'Mantenha a cabeça imóvel. Desenhe um círculo amplo e lento com os olhos, pestaneje e faça o círculo no sentido contrário.',
    },
    {
      title: 'Rode na cadeira',
      detail:
        'Cruze os braços sem apertar. Com as ancas imóveis, rode o tronco um pouco para cada lado, voltando ao centro.',
    },
    {
      title: 'Alongue para o lado',
      detail:
        'Levante um braço e leve-o suavemente para cima e para o lado. Mantenha as duas ancas no assento. Baixe-o e mude de lado.',
    },
    {
      title: 'Ponta e flexão dos pés',
      detail:
        'Segure-se ao assento. Estique um pouco uma perna, aponte os dedos do pé para a frente e puxe-os para trás. Mude de pé.',
    },
    {
      title: 'Calcanhares e pontas dos pés',
      detail:
        'Pés assentes, por baixo dos joelhos. Levante os calcanhares, baixe-os e depois levante as pontas dos pés. Sem pressa.',
    },
  ],
  cues: {
    'Turn left': 'Rode à esquerda',
    'Turn right': 'Rode à direita',
    'Tilt left': 'Incline à esquerda',
    'Tilt right': 'Incline à direita',
    'Reach left': 'Para a esquerda',
    'Reach right': 'Para a direita',
    Hold: 'Segure',
    'Back to center': 'Volte ao centro',
    'Back and down': 'Para trás, baixo',
    Release: 'Solte',
    Rest: 'Descanse',
    Lift: 'Eleve',
    'Roll back': 'Rode para trás',
    'Let them drop': 'Deixe cair',
    Settle: 'Acomode-se',
    'Open wide': 'Abra bem',
    'Curl loosely': 'Feche levemente',
    'Palms up': 'Palmas para cima',
    'Palms down': 'Palmas para baixo',
    'Look far away': 'Olhe para longe',
    Blink: 'Pestaneje',
    'Circle slowly': 'Círculo lento',
    'Circle back': 'Outro sentido',
    'Lower the arm': 'Baixe o braço',
    'Point your toes': 'Aponte os pés',
    'Draw them back': 'Puxe para trás',
    'Switch feet': 'Mude de pé',
    'Heels up': 'Calcanhares no ar',
    Lower: 'Baixe',
    'Toes up': 'Pontas no ar',
  },

  reminders: 'Lembretes',
  cancel: 'Cancelar',
  home: 'Início',

  temporaryMode: 'Modo temporário. Não é possível guardar nem usar lembretes.',
  storageUnavailable:
    'As alterações são temporárias. O armazenamento do dispositivo não está disponível.',
  checkNotifications: 'Verifique as definições de notificações.',
  remindersBlocked:
    'Os lembretes estão bloqueados. Permita notificações nas definições do sistema ou guarde com os lembretes desativados.',
  checkSystemNotifications: 'Verifique as definições de notificações do sistema e tente novamente.',
  allowOrTurnOff: 'Permita notificações nas definições do sistema ou desative os lembretes.',
  couldNotSchedule: 'Não foi possível agendar os lembretes. Tente novamente.',
  systemSettings: 'Definições do sistema',

  updatingSchedule: 'A atualizar o horário…',
  scheduleUnconfirmed: 'Horário não confirmado',
  remindersOff: 'Lembretes desativados',
  nextBreak: (when) => `Próxima pausa · ${when}`,
  noBreaksInWindow: 'Sem pausas neste período',

  breakReady: 'A sua próxima pausa está pronta.',
  breaksTodayMicro: (n) => `${plural(n, 'pausa', 'pausas')} hoje`,
  takeABreather: 'Respire um pouco.',
  movesCount: (n) => `${n} × 30 s`,
  sec30: '30 s',
  min1: '1 min',
  min3: '3 min',
  startBreak: 'Iniciar pausa',
  startBreakSpoken: 'Inicia uma pausa guiada na cadeira',
  safetyHome:
    'Use uma cadeira estável, sem rodas. Mexa-se com suavidade e pare se sentir dor ou tonturas.',
  startWith: 'Comece por',
  rotate: 'Alternar',
  quietUntil: (when) => `Silêncio até ${when}`,
  meetingComingUp: 'Reunião à porta?',
  resumeSchedule: 'Retomar horário',
  pauseMinutes: (m) => `Pausar ${m} min`,
  pauseMinutesSpoken: (m) => `Pausar os lembretes por ${plural(m, 'minuto', 'minutos')}`,
  doneForToday: 'Terminar hoje',
  setWorkHours: 'Definir horário',
  browseGuides: 'Ver guias',
  browseGuidesSpoken: 'Mostra os doze movimentos na cadeira',
  browserTrial:
    'Versão de teste no navegador · Os lembretes só aparecem com esta página aberta e visível.',

  seatedGuides: 'Guias na cadeira',
  guidesIntro:
    'Pés assentes. Respire normalmente e mantenha uma amplitude fácil. Faça apenas movimentos confortáveis. Se tiver restrições, consulte um profissional de saúde.',
  chooseArea: (area) => `Escolher ${area.toLowerCase()}`,
  chooseAreaSpoken: (area) => `Iniciar as pausas com ${area.toLowerCase()}`,

  secondsLeft: (n) =>
    `${n === 1 ? 'Falta' : 'Faltam'} ${plural(n, 'segundo', 'segundos')} neste movimento`,
  sec: 's',
  paused: 'Em pausa',
  now: 'Agora',
  restWhenYouLike: 'Descanse quando quiser',
  nextMove: (title) => `A seguir · ${title}`,
  lastMovement: 'Último movimento',
  resume: 'Continuar',
  pause: 'Pausar',
  swapMove: 'Trocar movimento',
  endEarly: 'Terminar antes',
  stopIfUncomfortable: 'Pare se sentir desconforto. Descanse quando quiser.',
  moveOf: (n, count) => `Movimento ${n} de ${count}`,
  moveAnnouncement: (n, count, title) => `Movimento ${n} de ${count}: ${title}`,

  breakComplete: 'Pausa concluída.',
  breaksTodayCount: (n) => (n === 1 ? 'pausa hoje' : 'pausas hoje'),
  done: 'Concluir',
  doneSpoken: 'Volta ao ecrã inicial',

  lastSevenDays: 'Últimos sete dias',
  daysWithABreak: (n) => `${plural(n, 'dia', 'dias')} com pausa`,
  dayBreaks: (day, n) => `${day}, ${plural(n, 'pausa', 'pausas')}`,

  yourWorkday: 'O seu dia de trabalho',
  settingsIntroWeb:
    'Versão de teste no navegador. Mantenha este separador visível para receber lembretes na página.',
  settingsIntro:
    'Lembretes locais e discretos. Sem acesso ao calendário. Só pedimos permissão para notificações quando guarda com os lembretes ativados.',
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
    'O primeiro lembrete chega um intervalo após o início do trabalho. A hora final fica em silêncio. Abra a app todas as semanas e depois de viajar para renovar até 48 alertas futuros.',
  comingUp: 'Em breve',
  noUpcoming: 'Selecione um dia e defina um período de trabalho mais longo.',
  tapsOn: 'Toques ativados',
  tapsOff: 'Toques desativados',
  tapsOnSpoken: 'Os toques suaves de vibração entre os movimentos estão ativados',
  tapsOffSpoken: 'Os toques suaves de vibração entre os movimentos estão desativados',
  saveSchedule: 'Guardar horário',
  updatingReminders: 'A atualizar lembretes…',
  onThisDevice: 'Neste dispositivo',
  storedNote:
    'Apenas as suas definições e as últimas 500 horas de conclusão são guardadas neste dispositivo. Sem conta.',
  statsNote:
    ' As estatísticas de utilização anónimas (aberturas da app, duração das sessões, contagem de funcionalidades usadas) são enviadas para o nosso próprio servidor e ficam ativas até as desativar abaixo.',
  privacyPolicy: 'Política de privacidade',
  privacyPolicySpoken: 'Abre a política de privacidade do DeskBreak no seu navegador',
  couldNotOpenPrivacy: 'Não foi possível abrir a política de privacidade.',
  shareHistory: 'Partilhar histórico',
  shareHistorySpoken: 'Partilha as horas de conclusão como texto CSV',
  couldNotShare: 'Não foi possível partilhar o histórico.',
  clearHistory: 'Apagar histórico',
  clearTitle: 'Apagar o histórico de pausas?',
  clearMessage: (n) =>
    `Isto remove ${plural(n, 'hora de pausa guardada', 'horas de pausa guardadas')} deste dispositivo. As definições mantêm-se.`,
  clearConfirm: 'Apagar',
  undoClear: 'Anular',
  undoClearSpoken: 'Repõe o histórico de pausas que acabou de apagar',
  historyCleared: 'Histórico apagado.',

  channelName: 'Pausas discretas na mesa',
  notificationTitle: 'Um momento longe do ecrã',
  notificationBody: 'Pronto para uma pausa sentado? Abra o DeskBreak quando lhe der jeito.',
};

export default s;
