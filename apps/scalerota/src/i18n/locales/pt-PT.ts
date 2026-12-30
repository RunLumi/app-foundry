import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const days = (n: number): string => count(n, 'dia', 'dias');
const entries = (n: number): string => count(n, 'registo', 'registos');
const animals = (n: number): string => count(n, 'animal', 'animais');
const weighIns = (n: number): string => count(n, 'pesagem', 'pesagens');

const s: Strings = {
  titleAnimal: 'Animal',
  titleLogEntry: 'Registo',
  titleSettings: 'Definições',

  save: 'Guardar',
  saveChanges: 'Guardar alterações',
  cancel: 'Cancelar',
  delete: 'Apagar',
  close: 'Fechar',
  back: 'Voltar',
  backToRoster: 'Voltar à lista',
  undo: 'Anular',
  optional: 'Opcional',
  notInRecords: 'Este animal já não está nos seus registos.',
  somethingWrong: 'Algo correu mal.',

  sex: { unknown: 'Desconhecido', female: 'Fêmea', male: 'Macho' },
  eventKind: {
    feed: 'Alimentação',
    shed: 'Muda',
    weight: 'Peso',
    care: 'Cuidados do terrário',
    note: 'Nota',
  },
  outcome: { eaten: 'Comido', refused: 'Recusado', regurgitated: 'Regurgitado' },
  shedKind: { complete: 'Completa', partial: 'Parcial', stuck: 'Muda retida anotada' },
  careKind: {
    'spot-clean': 'Limpeza pontual',
    'full-clean': 'Limpeza completa',
    substrate: 'Mudança de substrato',
    water: 'Mudança de água',
    lighting: 'Troca de lâmpada / UVB',
    other: 'Outro',
  },
  feedWord: {
    overdue: 'Dia já passou',
    today: 'Dia de comer',
    upcoming: 'Na agenda',
    unlogged: 'Sem registo',
    'no-interval': 'Sem intervalo',
  },
  logKind: {
    feed: 'Registar alimentação',
    shed: 'Registar muda',
    weight: 'Registar peso',
    care: 'Registar cuidados',
    note: 'Registar nota',
  },

  grams: (n) => `${n}\u00a0g`,
  cm: (n) => `${n}\u00a0cm`,
  feedItems: (n, item) => `${n} × ${item}`,
  feedCount: (n) => `${n} unidades`,

  relDays: (d) => {
    if (d === 0) return 'hoje';
    if (d === 1) return 'ontem';
    if (d > 1) return `há ${d} dias`;
    if (d === -1) return 'amanhã';
    return `daqui a ${-d} dias`;
  },

  quick: { fed: 'Comeu', refused: 'Recusou', shed: 'Muda', weigh: 'Pesar' },
  logFedSpoken: (name) => `Registar alimentação de hoje de ${name}`,
  logRefusedSpoken: (name) => `Registar recusa de hoje de ${name}`,
  logShedSpoken: (name) => `Registar muda de hoje de ${name}`,
  logWeightSpoken: (name) => `Registar um peso de ${name}`,
  fedLogged: (name) => `Alimentação registada: ${name}`,
  refusedLogged: (name) => `Recusa registada: ${name}`,
  shedLogged: (name) => `Muda registada: ${name}`,
  entrySaveFailed: 'Não foi possível guardar o registo.',
  entryRemoveFailed: 'Não foi possível remover o registo.',
  refusedLast: (n) =>
    n === 1 ? 'Recusou a última oferta' : `Recusou as últimas ${n} ofertas`,
  lastShedWhen: (when) => `Última muda ${when}`,
  lastWeightIs: (weight) => `Último peso ${weight}`,
  animalsCount: animals,
  feedingToday: (n) => `${count(n, 'alimentação prevista', 'alimentações previstas')} hoje`,
  pastFeeding: (n) => count(n, 'dia de alimentação passado', 'dias de alimentação passados'),
  settings: 'Definições',
  addAnimal: 'Adicionar animal',
  rosterKicker: (date) => `Lista · ${date}`,
  yourAnimals: 'Os seus animais',
  recordsOpenFailed: (detail) => `Não foi possível abrir os registos: ${detail}`,
  loadingRecords: 'A carregar registos',
  emptyTitle: 'Identifique o seu primeiro terrário.',
  emptyBody:
    'Toque em Comeu, Recusou, Muda ou Pesar num cartão. Neste dispositivo, sem conta.',
  noEnclosure: 'Terrário sem etiqueta',
  mealFigure: (d) => `${d}\u00a0d`,
  noMealCaption: 'sem refeição',
  sinceMealCaption: 'desde a refeição',
  aboutNumbers: 'Sobre estes números',
  aboutNumbersBody:
    'Os dias de alimentação resultam apenas dos seus próprios intervalos. O ScaleRota não avalia a saúde; se estiver preocupado, contacte um veterinário de répteis.',
  freeLimitNote:
    'A versão gratuita inclui um animal. O Pro acrescenta mais animais, lembretes, exportação e cópia de segurança.',
  tileHint:
    'Abre o diário de cuidados. Ações para registar alimentação, recusa, muda ou peso.',

  sinceMeal: (d) => {
    if (d === null) return 'Nenhuma refeição registada';
    if (d < 0) return 'A última refeição tem data no futuro';
    if (d === 0) return 'Comeu hoje';
    return `${days(d)} desde a última refeição`;
  },
  feedOverdue: (n) => `O dia de alimentação foi há ${days(n)}`,
  feedToday: 'Hoje é dia de alimentação',
  feedTomorrow: 'Próxima alimentação amanhã',
  feedIn: (n) => `Próxima alimentação daqui a ${days(n)}`,
  feedUnlogged: 'Registe uma alimentação para iniciar o intervalo',
  feedNoInterval: 'Nenhum intervalo de alimentação definido',
  noWeight: 'Nenhum peso registado',
  weightOn: (weight, date) => `${weight} em ${date}`,
  weightSame: (weight) => `${weight} · igual ao anterior`,
  weightChange: (weight, change, date) => `${weight} · ${change} desde ${date}`,
  chartSpoken: (n, min, max, latest) =>
    `Peso, ${weighIns(n)} de ${min} a ${max}, a mais recente ${latest}`,
  chartSameSpoken: (n, weight) =>
    `Peso, ${weighIns(n)}, ${n === 1 ? 'de' : 'todas de'} ${weight}`,
  chartMin: (weight) => `mín. ${weight}`,
  chartMax: (weight) => `máx. ${weight}`,

  sinceDate: (date) => `desde ${date}`,
  everyDays: (n) =>
    n === 1 ? 'Todos os dias (a sua definição)' : `De ${n} em ${n} dias (a sua definição)`,
  setIntervalHint: 'Defina um intervalo para ver os dias de alimentação',
  editName: (name) => `Editar ${name}`,
  careLog: 'Diário de cuidados',
  careLogCount: (n) => `Diário de cuidados · ${n}`,
  statLastMeal: 'Última refeição',
  eatenWhen: (when) => `Comeu ${when}`,
  noEatenFeeding: 'Nenhuma alimentação aceite registada',
  statNextFeeding: 'Próxima alimentação',
  statRefusals: 'Recusas seguidas',
  none: 'Nenhuma',
  fromLatestFeeding: 'Do registo de alimentação mais recente',
  statSheds: 'Mudas',
  lastShedOn: (date) => `Última em ${date}`,
  noShed: 'Nenhuma muda registada',
  shedGaps: (list) => `Dias entre as mudas recentes: ${list}`,
  shedGapsHint: 'Os intervalos aparecem após duas mudas',
  statWeight: 'Peso',
  lastWeighIns: (n) => (n === 1 ? 'Última pesagem' : `Últimas ${n} pesagens`),
  latestVsPrevious: 'A mais recente face à anterior',
  notHealth:
    'Descreve o que registou, não a saúde. Se estiver preocupado, contacte um veterinário de répteis.',
  filterCareLog: 'Filtrar o diário de cuidados',
  all: 'Tudo',
  showAll: (n) => `Mostrar todos os registos, ${n}`,
  showKind: (kind, n) => `Mostrar registos de «${kind}», ${n}`,
  nothingLogged: 'Ainda nada registado.',
  logEntry: 'Adicionar registo',
  logEntrySpoken: 'Adicionar um registo',
  entrySpoken: (kind, when, detail) => `${kind}, ${when}: ${detail}`,
  editEntryHint: 'Editar este registo',

  errInterval: (max) =>
    `O intervalo de alimentação tem de ser um número inteiro de dias, de 1 a ${max}.`,
  animalSaveFailed: 'Não foi possível guardar este animal.',
  animalDeleteFailed: 'Não foi possível apagar este animal.',
  deleteAnimalTitle: (name) => `Apagar ${name}?`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'Não é possível anular.'
      : `Também ${n === 1 ? 'será apagado' : 'serão apagados'} ${entries(n)} do diário. Não é possível anular.`,
  addToRoster: 'Adicionar à lista',
  name: 'Nome',
  namePh: 'ex.: Mango',
  species: 'Espécie',
  speciesPh: 'Opcional, ex.: píton-real',
  morph: 'Morph',
  sexLabel: 'Sexo',
  sinceField: 'Nascimento ou aquisição (opcional)',
  enclosure: 'Etiqueta do terrário',
  enclosurePh: 'Opcional, ex.: Rack A · Caixa 3',
  enclosureHelp: 'Aparece na etiqueta do cartão.',
  interval: 'Intervalo de alimentação (dias)',
  intervalHelp: 'O seu próprio calendário, contado desde a última alimentação. Nunca sugerido.',
  notes: 'Notas',
  notesPh: 'Tudo o que quiser deixar anotado',
  deleteAnimal: 'Apagar animal',
  deleteAnimalSpoken: 'Apagar o animal e o respetivo diário',
  deleteAnimalHint: 'Remove todo o diário de cuidados deste dispositivo',

  chooseEntryDate: 'Escolha a data deste registo.',
  errGramsRequired: 'Introduza o peso em gramas inteiros.',
  entryDeleteFailed: 'Não foi possível apagar este registo.',
  deleteEntryTitle: 'Apagar este registo?',
  deleteEntryBody: (kind, date, detail) =>
    `Este registo será removido: ${kind} em ${date} (${detail}). Não é possível anular.`,
  entryType: 'Tipo de registo',
  date: 'Data',
  foodItem: 'Presa ou alimento',
  foodItemPh: 'Opcional, ex.: ratazana pequena',
  howMany: 'Quantidade',
  outcomeLabel: 'Resultado',
  weightGrams: 'Peso (gramas)',
  weightPh: (example) => `ex.: ${example}`,
  weightHelp: 'Apenas gramas inteiros.',
  lengthCm: 'Comprimento (cm)',
  lengthPh: (example) => `Opcional, ex.: ${example}`,
  lengthHelp: 'No máximo uma casa decimal.',
  note: 'Nota',
  noteRequired: 'Nota (obrigatória)',
  notePh: 'O que quer recordar?',
  deleteEntry: 'Apagar registo',
  deleteEntrySpoken: 'Apagar este registo',

  errNameRequired: 'Dê um nome ao animal.',
  errTooLong: (max) => `Use menos de ${max} caracteres.`,
  errNoteRequired: 'Escreva uma nota para este registo.',
  errGramsFormat: (example) => `Introduza o peso em gramas inteiros, como ${example}.`,
  errGramsMin: 'O peso tem de ser de pelo menos 1 g.',
  errTooLarge: 'Esse número é demasiado grande.',
  errLengthFormat: (example) =>
    `Introduza o comprimento em cm com no máximo uma casa decimal, como ${example}.`,
  errLengthMin: 'O comprimento tem de ser superior a 0 cm.',
  errCount: (max) => `A quantidade tem de ser um número inteiro de 1 a ${max}.`,
  errDate: 'Escolha uma data válida.',

  dateHint: 'Abre o seletor de data',
  notSet: 'não definido',
  chooseDate: 'Escolher data',
  clearField: (label) => `Limpar ${label}`,
  dismiss: 'Fechar a mensagem',
  undoSpoken: (message) => `Anular: ${message}`,
  undoAvailable: (message) => `${message}. É possível anular.`,

  recoveryUnreadable: 'Não foi possível ler a cópia de recuperação.',
  remindersOff: 'Os lembretes estão desativados.',
  remindersOn:
    'Vai receber um lembrete em cada dia de alimentação, para animais com intervalo definido.',
  notificationsBlocked:
    'As notificações do ScaleRota estão desativadas nas definições do sistema.',
  restoreTitle: 'Substituir todos os registos?',
  backupHas: (a, e) => `Esta cópia contém ${animals(a)} e ${entries(e)}.`,
  backupMade: (date) => `Foi feita em ${date}.`,
  restoreReplaces: 'Tudo o que está agora no ScaleRota será substituído.',
  recoveryNote:
    'Uma cópia de recuperação dos registos atuais fica neste dispositivo até a eliminar.',
  replace: 'Substituir',
  restoreCancelled: 'Restauro cancelado. Nada foi alterado.',
  restoredUndo: 'Cópia restaurada. Pode anular em Cópia de recuperação.',
  restored: 'Cópia restaurada.',
  deleteAllTitle: 'Apagar todos os registos?',
  deleteAllBody:
    'Todos os animais e registos deste dispositivo serão removidos. Uma cópia de recuperação fica neste dispositivo até a eliminar. Os ficheiros exportados para outros locais não são afetados.',
  deleteEverything: 'Apagar tudo',
  deletedUndo: 'Todos os registos foram apagados. Pode anular em Cópia de recuperação.',
  deleted: 'Todos os registos foram apagados deste dispositivo.',
  putBackTitle: 'Repor a cópia de recuperação?',
  putBackBody:
    'Os registos atuais serão substituídos pela cópia de recuperação. Não é possível anular.',
  putBack: 'Repor',
  putBackDone: 'Cópia de recuperação reposta.',
  discardTitle: 'Eliminar a cópia de recuperação?',
  discardBody: 'Não poderá anular o último restauro ou a última eliminação.',
  discard: 'Eliminar',
  discarded: 'Cópia de recuperação eliminada.',
  recoveryCopy: 'Cópia de recuperação',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'cópia recente'
        : daysAgo <= 0
          ? 'cópia de hoje'
          : daysAgo === 1
            ? 'cópia de ontem'
            : `cópia de há ${daysAgo} dias`;
    return `${animals(a)} e ${entries(e)}, ${made}.`;
  },
  undoRecoverySpoken: 'Anular com a cópia de recuperação',
  discardSpoken: 'Eliminar a cópia de recuperação',
  plan: 'Plano',
  proActive: 'O ScaleRota Pro está ativo neste dispositivo.',
  freePlan: 'Plano gratuito: um animal.',
  seePro: 'Ver o Pro',
  seeProSpoken: 'Ver o ScaleRota Pro',
  restorePurchases: 'Restaurar compras',
  reminders: 'Lembretes',
  feedingReminders: 'Lembretes de alimentação',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'Usa o intervalo de cada animal. Não são sugeridos calendários.',
  yourRecords: 'Os seus registos',
  recordsStay: 'Os registos ficam neste dispositivo.',
  statisticsNote:
    'As estatísticas de utilização anónimas estão ativas até as desativar aqui.',
  exportCsv: 'Exportar CSV',
  exported: (n) => (n === 1 ? '1 registo exportado.' : `${n} registos exportados.`),
  saveBackup: 'Guardar cópia',
  saveBackupSpoken: 'Guardar uma cópia de segurança',
  restoreBackup: 'Restaurar cópia',
  restoreBackupSpoken: 'Restaurar de uma cópia de segurança',
  deleteAll: 'Apagar tudo',
  deleteAllSpoken: 'Apagar todos os registos',
  about: 'Sobre',
  aboutBody:
    'O ScaleRota serve para manter registos. Não dá aconselhamento veterinário, de saúde ou de maneio e não interpreta recusas, mudas ou variações de peso. Se estiver preocupado com o seu animal, contacte um veterinário de répteis.',
  privacy: 'Privacidade',
  support: 'Apoio',
  version: (v) => `Versão ${v}`,

  sharingUnavailable: 'A partilha de ficheiros não está disponível neste dispositivo.',
  exportTitle: 'Exportar diário de cuidados',
  backupTitle: 'Guardar cópia do ScaleRota',
  fileTooLarge: 'Esse ficheiro é demasiado grande para ser uma cópia do ScaleRota.',
  recoveryUnreadableNothing:
    'Não foi possível ler a cópia de recuperação. Nada foi alterado.',
  errNotBackup: 'Este ficheiro não é uma cópia do ScaleRota.',
  errNewer: 'Esta cópia foi feita por uma versão mais recente do ScaleRota.',
  errUnsupported: 'Esta versão de cópia não é suportada.',
  errBackupInvalid: 'Esta cópia está danificada ou incompleta. Nada foi alterado.',
  errBackupTooLarge: 'Esta cópia é demasiado grande.',
  channelName: 'Dias de alimentação',
  remindTitle: (name) => `Dia de alimentação: ${name}`,
  remindBody: (n) =>
    `O seu intervalo de ${days(n)} desde o último registo de alimentação termina hoje.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'O Pro está ativo.',
  proTitle: 'Espaço para o rack inteiro.',
  proReasonAnimals: 'A versão gratuita guarda um animal. O Pro acrescenta mais.',
  perks: {
    animals: ['A coleção inteira', 'Todos os animais na lista. A versão gratuita inclui um.'],
    reminders: [
      'Lembretes de alimentação',
      'Uma notificação local em cada dia de alimentação, segundo o seu intervalo. Sem conta.',
    ],
    csv: [
      'Exportação CSV',
      'Histórico de alimentação, mudas, peso e cuidados em qualquer folha de cálculo.',
    ],
    backup: [
      'Cópia e restauro',
      'Guarde um ficheiro que controla; restaure-o num telemóvel novo.',
    ],
  },
  proThanks: 'Obrigado. Está tudo desbloqueado neste dispositivo.',
  loadingPrices: 'A carregar preços',
  storeUnreachable:
    'Não é possível aceder à loja neste momento. Verifique a ligação e tente de novo — os seus registos estão seguros em qualquer caso.',
  subsUnavailable:
    'As subscrições não estão disponíveis na loja neste momento. Tente mais tarde — os seus registos estão seguros em qualquer caso.',
  perYear: (price) => `${price} por ano`,
  perMonth: (price) => `${price} por mês`,
  annualHint: 'Inicia uma subscrição anual através da sua conta da loja',
  monthlyHint: 'Inicia uma subscrição mensal através da sua conta da loja',
  waitingStore: 'A aguardar a loja',
  legal: (account) =>
    `As subscrições renovam-se automaticamente ao preço apresentado até serem canceladas pelo menos 24 horas antes do fim do período em curso. O pagamento é cobrado na sua ${account}. Pode gerir ou cancelar quando quiser nas definições da loja. Os seus registos ficam neste dispositivo, com ou sem subscrição.`,
  appleAccount: 'Conta Apple',
  googleAccount: 'conta Google Play',
  manageSub: 'Gerir subscrição',
  terms: 'Termos de utilização',
};

export default s;
