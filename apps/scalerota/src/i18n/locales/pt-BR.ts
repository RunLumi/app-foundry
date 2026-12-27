import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const days = (n: number): string => count(n, 'dia', 'dias');
const entries = (n: number): string => count(n, 'registro', 'registros');
const animals = (n: number): string => count(n, 'animal', 'animais');
const weighIns = (n: number): string => count(n, 'pesagem', 'pesagens');

const s: Strings = {
  titleAnimal: 'Animal',
  titleLogEntry: 'Registro',
  titleSettings: 'Ajustes',

  save: 'Salvar',
  saveChanges: 'Salvar alterações',
  cancel: 'Cancelar',
  delete: 'Apagar',
  close: 'Fechar',
  back: 'Voltar',
  backToRoster: 'Voltar à lista',
  undo: 'Desfazer',
  optional: 'Opcional',
  notInRecords: 'Este animal não está mais nos seus registros.',
  somethingWrong: 'Algo deu errado.',

  sex: { unknown: 'Desconhecido', female: 'Fêmea', male: 'Macho' },
  eventKind: {
    feed: 'Alimentação',
    shed: 'Muda',
    weight: 'Peso',
    care: 'Cuidado do terrário',
    note: 'Nota',
  },
  outcome: { eaten: 'Comido', refused: 'Recusado', regurgitated: 'Regurgitado' },
  shedKind: { complete: 'Completa', partial: 'Parcial', stuck: 'Muda retida anotada' },
  careKind: {
    'spot-clean': 'Limpeza pontual',
    'full-clean': 'Limpeza completa',
    substrate: 'Troca de substrato',
    water: 'Troca de água',
    lighting: 'Troca de lâmpada / UVB',
    other: 'Outro',
  },
  feedWord: {
    overdue: 'Dia já passou',
    today: 'Dia de comer',
    upcoming: 'Na agenda',
    unlogged: 'Sem registro',
    'no-interval': 'Sem intervalo',
  },
  logKind: {
    feed: 'Registrar alimentação',
    shed: 'Registrar muda',
    weight: 'Registrar peso',
    care: 'Registrar cuidado',
    note: 'Registrar nota',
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
    return `em ${-d} dias`;
  },

  quick: { fed: 'Comeu', refused: 'Recusou', shed: 'Muda', weigh: 'Pesar' },
  logFedSpoken: (name) => `Registrar alimentação de hoje de ${name}`,
  logRefusedSpoken: (name) => `Registrar recusa de hoje de ${name}`,
  logShedSpoken: (name) => `Registrar muda de hoje de ${name}`,
  logWeightSpoken: (name) => `Registrar um peso de ${name}`,
  fedLogged: (name) => `Alimentação registrada: ${name}`,
  refusedLogged: (name) => `Recusa registrada: ${name}`,
  shedLogged: (name) => `Muda registrada: ${name}`,
  entrySaveFailed: 'Não foi possível salvar o registro.',
  entryRemoveFailed: 'Não foi possível remover o registro.',
  refusedLast: (n) =>
    n === 1 ? 'Recusou a última oferta' : `Recusou as últimas ${n} ofertas`,
  lastShedWhen: (when) => `Última muda ${when}`,
  lastWeightIs: (weight) => `Último peso ${weight}`,
  animalsCount: animals,
  feedingToday: (n) => `${count(n, 'alimentação prevista', 'alimentações previstas')} hoje`,
  pastFeeding: (n) => count(n, 'dia de alimentação passado', 'dias de alimentação passados'),
  settings: 'Ajustes',
  addAnimal: 'Adicionar animal',
  rosterKicker: (date) => `Lista · ${date}`,
  yourAnimals: 'Seus animais',
  recordsOpenFailed: (detail) => `Não foi possível abrir os registros: ${detail}`,
  loadingRecords: 'Carregando registros',
  emptyTitle: 'Identifique seu primeiro terrário.',
  emptyBody:
    'Toque em Comeu, Recusou, Muda ou Pesar em um cartão. Neste aparelho, sem conta.',
  noEnclosure: 'Terrário sem etiqueta',
  mealFigure: (d) => `${d}\u00a0d`,
  noMealCaption: 'sem refeição',
  sinceMealCaption: 'desde a refeição',
  aboutNumbers: 'Sobre estes números',
  aboutNumbersBody:
    'Os dias de alimentação vêm apenas dos seus próprios intervalos. O ScaleRota não avalia a saúde; se estiver preocupado, procure um veterinário de répteis.',
  freeLimitNote:
    'A versão gratuita inclui um animal. O Pro adiciona mais animais, lembretes, exportação e backup.',
  tileHint:
    'Abre o diário de cuidados. Ações para registrar alimentação, recusa, muda ou peso.',

  sinceMeal: (d) => {
    if (d === null) return 'Nenhuma refeição registrada';
    if (d < 0) return 'A última refeição tem data no futuro';
    if (d === 0) return 'Comeu hoje';
    return `${days(d)} desde a última refeição`;
  },
  feedOverdue: (n) => `O dia de alimentação foi há ${days(n)}`,
  feedToday: 'Hoje é dia de alimentação',
  feedTomorrow: 'Próxima alimentação amanhã',
  feedIn: (n) => `Próxima alimentação em ${days(n)}`,
  feedUnlogged: 'Registre uma alimentação para iniciar o intervalo',
  feedNoInterval: 'Nenhum intervalo de alimentação definido',
  noWeight: 'Nenhum peso registrado',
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
    n === 1 ? 'Todos os dias (seu ajuste)' : `A cada ${n} dias (seu ajuste)`,
  setIntervalHint: 'Defina um intervalo para ver os dias de alimentação',
  editName: (name) => `Editar ${name}`,
  careLog: 'Diário de cuidados',
  careLogCount: (n) => `Diário de cuidados · ${n}`,
  statLastMeal: 'Última refeição',
  eatenWhen: (when) => `Comeu ${when}`,
  noEatenFeeding: 'Nenhuma alimentação aceita registrada',
  statNextFeeding: 'Próxima alimentação',
  statRefusals: 'Recusas seguidas',
  none: 'Nenhuma',
  fromLatestFeeding: 'Do registro de alimentação mais recente',
  statSheds: 'Mudas',
  lastShedOn: (date) => `Última em ${date}`,
  noShed: 'Nenhuma muda registrada',
  shedGaps: (list) => `Dias entre as mudas recentes: ${list}`,
  shedGapsHint: 'Os intervalos aparecem após duas mudas',
  statWeight: 'Peso',
  lastWeighIns: (n) => (n === 1 ? 'Última pesagem' : `Últimas ${n} pesagens`),
  latestVsPrevious: 'A mais recente em relação à anterior',
  notHealth:
    'Descreve o que você registrou, não a saúde. Se estiver preocupado, procure um veterinário de répteis.',
  filterCareLog: 'Filtrar o diário de cuidados',
  all: 'Tudo',
  showAll: (n) => `Mostrar todos os registros, ${n}`,
  showKind: (kind, n) => `Mostrar registros de “${kind}”, ${n}`,
  nothingLogged: 'Nada registrado ainda.',
  logEntry: 'Adicionar registro',
  logEntrySpoken: 'Adicionar um registro',
  entrySpoken: (kind, when, detail) => `${kind}, ${when}: ${detail}`,
  editEntryHint: 'Editar este registro',

  errInterval: (max) =>
    `O intervalo de alimentação precisa ser um número inteiro de dias, de 1 a ${max}.`,
  animalSaveFailed: 'Não foi possível salvar este animal.',
  animalDeleteFailed: 'Não foi possível apagar este animal.',
  deleteAnimalTitle: (name) => `Apagar ${name}?`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'Não é possível desfazer.'
      : `Isso também apaga ${entries(n)} do diário. Não é possível desfazer.`,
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
  intervalHelp: 'Sua própria programação, contada da última alimentação. Nunca sugerida.',
  notes: 'Notas',
  notesPh: 'Tudo o que você quiser deixar anotado',
  deleteAnimal: 'Apagar animal',
  deleteAnimalSpoken: 'Apagar o animal e o diário dele',
  deleteAnimalHint: 'Remove todo o diário de cuidados deste aparelho',

  chooseEntryDate: 'Escolha a data deste registro.',
  errGramsRequired: 'Informe o peso em gramas inteiros.',
  entryDeleteFailed: 'Não foi possível apagar este registro.',
  deleteEntryTitle: 'Apagar este registro?',
  deleteEntryBody: (kind, date, detail) =>
    `Este registro será removido: ${kind} em ${date} (${detail}). Não é possível desfazer.`,
  entryType: 'Tipo de registro',
  date: 'Data',
  foodItem: 'Presa ou alimento',
  foodItemPh: 'Opcional, ex.: rato pequeno',
  howMany: 'Quantidade',
  outcomeLabel: 'Resultado',
  weightGrams: 'Peso (gramas)',
  weightPh: (example) => `ex.: ${example}`,
  weightHelp: 'Somente gramas inteiros.',
  lengthCm: 'Comprimento (cm)',
  lengthPh: (example) => `Opcional, ex.: ${example}`,
  lengthHelp: 'No máximo uma casa decimal.',
  note: 'Nota',
  noteRequired: 'Nota (obrigatória)',
  notePh: 'O que você quer lembrar?',
  deleteEntry: 'Apagar registro',
  deleteEntrySpoken: 'Apagar este registro',

  errNameRequired: 'Dê um nome ao animal.',
  errTooLong: (max) => `Use menos de ${max} caracteres.`,
  errNoteRequired: 'Escreva uma nota para este registro.',
  errGramsFormat: (example) => `Informe o peso em gramas inteiros, como ${example}.`,
  errGramsMin: 'O peso precisa ser de pelo menos 1 g.',
  errTooLarge: 'Esse número é grande demais.',
  errLengthFormat: (example) =>
    `Informe o comprimento em cm com no máximo uma casa decimal, como ${example}.`,
  errLengthMin: 'O comprimento precisa ser maior que 0 cm.',
  errCount: (max) => `A quantidade precisa ser um número inteiro de 1 a ${max}.`,
  errDate: 'Escolha uma data válida.',

  dateHint: 'Abre o seletor de data',
  notSet: 'não definido',
  chooseDate: 'Escolher data',
  clearField: (label) => `Limpar ${label}`,
  dismiss: 'Fechar a mensagem',
  undoSpoken: (message) => `Desfazer: ${message}`,
  undoAvailable: (message) => `${message}. É possível desfazer.`,

  recoveryUnreadable: 'Não foi possível ler a cópia de recuperação.',
  remindersOff: 'Os lembretes estão desativados.',
  remindersOn:
    'Você receberá um lembrete em cada dia de alimentação, para animais com intervalo definido.',
  notificationsBlocked:
    'As notificações do ScaleRota estão desativadas nos ajustes do sistema.',
  restoreTitle: 'Substituir todos os registros?',
  backupHas: (a, e) => `Este backup tem ${animals(a)} e ${entries(e)}.`,
  backupMade: (date) => `Foi feito em ${date}.`,
  restoreReplaces: 'Tudo o que está no ScaleRota agora será substituído.',
  recoveryNote:
    'Uma cópia de recuperação dos registros atuais fica neste aparelho até você descartá-la.',
  replace: 'Substituir',
  restoreCancelled: 'Restauração cancelada. Nada foi alterado.',
  restoredUndo: 'Backup restaurado. Desfaça em Cópia de recuperação.',
  restored: 'Backup restaurado.',
  deleteAllTitle: 'Apagar todos os registros?',
  deleteAllBody:
    'Todos os animais e registros deste aparelho serão removidos. Uma cópia de recuperação fica neste aparelho até você descartá-la. Arquivos exportados para outros lugares não são afetados.',
  deleteEverything: 'Apagar tudo',
  deletedUndo: 'Todos os registros foram apagados. Desfaça em Cópia de recuperação.',
  deleted: 'Todos os registros foram apagados deste aparelho.',
  putBackTitle: 'Usar a cópia de recuperação?',
  putBackBody:
    'Os registros atuais serão substituídos pela cópia de recuperação. Não é possível desfazer.',
  putBack: 'Usar cópia',
  putBackDone: 'Cópia de recuperação aplicada.',
  discardTitle: 'Descartar a cópia de recuperação?',
  discardBody: 'Você não poderá desfazer a última restauração ou exclusão.',
  discard: 'Descartar',
  discarded: 'Cópia de recuperação descartada.',
  recoveryCopy: 'Cópia de recuperação',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'cópia recente'
        : daysAgo <= 0
          ? 'cópia de hoje'
          : daysAgo === 1
            ? 'cópia de ontem'
            : `cópia de ${daysAgo} dias atrás`;
    return `${animals(a)} e ${entries(e)}, ${made}.`;
  },
  undoRecoverySpoken: 'Desfazer com a cópia de recuperação',
  discardSpoken: 'Descartar a cópia de recuperação',
  plan: 'Plano',
  proActive: 'O ScaleRota Pro está ativo neste aparelho.',
  freePlan: 'Plano gratuito: um animal.',
  seePro: 'Conhecer o Pro',
  seeProSpoken: 'Conhecer o ScaleRota Pro',
  restorePurchases: 'Restaurar compras',
  reminders: 'Lembretes',
  feedingReminders: 'Lembretes de alimentação',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'Usa o intervalo de cada animal. Nenhuma programação é sugerida.',
  yourRecords: 'Seus registros',
  recordsStay: 'Os registros ficam neste aparelho.',
  statisticsNote:
    'As estatísticas de uso anônimas ficam ativadas até você desativá-las aqui.',
  exportCsv: 'Exportar CSV',
  exported: (n) => (n === 1 ? '1 registro exportado.' : `${n} registros exportados.`),
  saveBackup: 'Salvar backup',
  saveBackupSpoken: 'Salvar um backup',
  restoreBackup: 'Restaurar backup',
  restoreBackupSpoken: 'Restaurar de um backup',
  deleteAll: 'Apagar tudo',
  deleteAllSpoken: 'Apagar todos os registros',
  about: 'Sobre',
  aboutBody:
    'O ScaleRota serve para manter registros. Ele não dá orientação veterinária, de saúde ou de manejo e não interpreta recusas, mudas ou variações de peso. Se estiver preocupado com seu animal, procure um veterinário de répteis.',
  privacy: 'Privacidade',
  support: 'Suporte',
  version: (v) => `Versão ${v}`,

  sharingUnavailable: 'O compartilhamento de arquivos não está disponível neste aparelho.',
  exportTitle: 'Exportar diário de cuidados',
  backupTitle: 'Salvar backup do ScaleRota',
  fileTooLarge: 'Esse arquivo é grande demais para ser um backup do ScaleRota.',
  recoveryUnreadableNothing:
    'Não foi possível ler a cópia de recuperação. Nada foi alterado.',
  errNotBackup: 'Este arquivo não é um backup do ScaleRota.',
  errNewer: 'Este backup foi feito por uma versão mais nova do ScaleRota.',
  errUnsupported: 'Esta versão de backup não é compatível.',
  errBackupInvalid: 'Este backup está danificado ou incompleto. Nada foi alterado.',
  errBackupTooLarge: 'Este backup é grande demais.',
  channelName: 'Dias de alimentação',
  remindTitle: (name) => `Dia de alimentação: ${name}`,
  remindBody: (n) =>
    `Seu intervalo de ${days(n)} desde o último registro de alimentação termina hoje.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'O Pro está ativo.',
  proTitle: 'Espaço para o rack inteiro.',
  proReasonAnimals: 'A versão gratuita guarda um animal. O Pro adiciona mais.',
  perks: {
    animals: ['A coleção inteira', 'Todos os animais na lista. A versão gratuita inclui um.'],
    reminders: [
      'Lembretes de alimentação',
      'Uma notificação local em cada dia de alimentação, pelo seu próprio intervalo. Sem conta.',
    ],
    csv: [
      'Exportação CSV',
      'Histórico de alimentação, mudas, peso e cuidados em qualquer planilha.',
    ],
    backup: [
      'Backup e restauração',
      'Salve um arquivo que você controla; restaure em um celular novo.',
    ],
  },
  proThanks: 'Obrigado. Está tudo liberado neste aparelho.',
  loadingPrices: 'Carregando preços',
  storeUnreachable:
    'Não é possível acessar a loja agora. Verifique sua conexão e tente novamente — seus registros estão seguros de qualquer forma.',
  subsUnavailable:
    'As assinaturas não estão disponíveis na loja agora. Tente novamente mais tarde — seus registros estão seguros de qualquer forma.',
  perYear: (price) => `${price} por ano`,
  perMonth: (price) => `${price} por mês`,
  annualHint: 'Inicia uma assinatura anual pela sua conta da loja',
  monthlyHint: 'Inicia uma assinatura mensal pela sua conta da loja',
  waitingStore: 'Aguardando a loja',
  legal: (account) =>
    `As assinaturas são renovadas automaticamente pelo preço exibido até serem canceladas pelo menos 24 horas antes do fim do período atual. O pagamento é cobrado na sua ${account}. Gerencie ou cancele quando quiser nos ajustes da loja. Seus registros ficam neste aparelho, com ou sem assinatura.`,
  appleAccount: 'Conta Apple',
  googleAccount: 'conta do Google Play',
  manageSub: 'Gerenciar assinatura',
  terms: 'Termos de uso',
};

export default s;
