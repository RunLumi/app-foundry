import type { Strings } from '../types.ts';

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const days = (n: number): string => count(n, 'día', 'días');
const entries = (n: number): string => count(n, 'registro', 'registros');
const animals = (n: number): string => count(n, 'animal', 'animales');
const weighIns = (n: number): string => count(n, 'pesaje', 'pesajes');

const s: Strings = {
  titleAnimal: 'Animal',
  titleLogEntry: 'Registro',
  titleSettings: 'Ajustes',

  save: 'Guardar',
  saveChanges: 'Guardar cambios',
  cancel: 'Cancelar',
  delete: 'Eliminar',
  close: 'Cerrar',
  back: 'Atrás',
  backToRoster: 'Volver a la lista',
  undo: 'Deshacer',
  optional: 'Opcional',
  notInRecords: 'Este animal ya no está en tus registros.',
  somethingWrong: 'Algo ha salido mal.',

  sex: { unknown: 'Desconocido', female: 'Hembra', male: 'Macho' },
  eventKind: {
    feed: 'Comida',
    shed: 'Muda',
    weight: 'Peso',
    care: 'Cuidado del terrario',
    note: 'Nota',
  },
  outcome: { eaten: 'Comido', refused: 'Rechazado', regurgitated: 'Regurgitado' },
  shedKind: { complete: 'Completa', partial: 'Parcial', stuck: 'Muda retenida anotada' },
  careKind: {
    'spot-clean': 'Limpieza puntual',
    'full-clean': 'Limpieza a fondo',
    substrate: 'Cambio de sustrato',
    water: 'Cambio de agua',
    lighting: 'Cambio de bombilla / UVB',
    other: 'Otro',
  },
  feedWord: {
    overdue: 'Día pasado',
    today: 'Toca comer',
    upcoming: 'En calendario',
    unlogged: 'Sin comidas',
    'no-interval': 'Sin intervalo',
  },
  logKind: {
    feed: 'Registrar comida',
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
    if (d === 0) return 'hoy';
    if (d === 1) return 'ayer';
    if (d > 1) return `hace ${d} días`;
    if (d === -1) return 'mañana';
    return `en ${-d} días`;
  },

  quick: { fed: 'Comió', refused: 'Rechazó', shed: 'Muda', weigh: 'Pesar' },
  logFedSpoken: (name) => `Registrar comida de hoy para ${name}`,
  logRefusedSpoken: (name) => `Registrar rechazo de hoy para ${name}`,
  logShedSpoken: (name) => `Registrar muda de hoy para ${name}`,
  logWeightSpoken: (name) => `Registrar un peso para ${name}`,
  fedLogged: (name) => `Comida registrada para ${name}`,
  refusedLogged: (name) => `Rechazo registrado para ${name}`,
  shedLogged: (name) => `Muda registrada para ${name}`,
  entrySaveFailed: 'No se ha podido guardar ese registro.',
  entryRemoveFailed: 'No se ha podido quitar ese registro.',
  refusedLast: (n) =>
    n === 1 ? 'Rechazó la última oferta' : `Rechazó las últimas ${n} ofertas`,
  lastShedWhen: (when) => `Última muda ${when}`,
  lastWeightIs: (weight) => `Último peso ${weight}`,
  animalsCount: animals,
  feedingToday: (n) => `${count(n, 'comida prevista', 'comidas previstas')} hoy`,
  pastFeeding: (n) => count(n, 'día de comida pasado', 'días de comida pasados'),
  settings: 'Ajustes',
  addAnimal: 'Añadir animal',
  rosterKicker: (date) => `Lista · ${date}`,
  yourAnimals: 'Tus animales',
  recordsOpenFailed: (detail) => `No se han podido abrir los registros: ${detail}`,
  loadingRecords: 'Cargando registros',
  emptyTitle: 'Etiqueta tu primer terrario.',
  emptyBody:
    'Toca Comió, Rechazó, Muda o Pesar en una tarjeta. En este dispositivo, sin cuenta.',
  noEnclosure: 'Terrario sin etiqueta',
  mealFigure: (d) => `${d}\u00a0d`,
  noMealCaption: 'sin comidas',
  sinceMealCaption: 'desde la comida',
  aboutNumbers: 'Sobre estas cifras',
  aboutNumbersBody:
    'Los días de comida salen solo de tus propios intervalos. ScaleRota no evalúa la salud; si algo te preocupa, consulta a un veterinario de reptiles.',
  freeLimitNote:
    'La versión gratuita cubre un animal. Pro añade más animales, recordatorios, exportación y copia de seguridad.',
  tileHint:
    'Abre el diario de cuidados. Acciones para registrar comida, rechazo, muda o peso.',

  sinceMeal: (d) => {
    if (d === null) return 'Sin comidas registradas';
    if (d < 0) return 'La última comida tiene fecha futura';
    if (d === 0) return 'Ha comido hoy';
    return `${days(d)} desde la última comida`;
  },
  feedOverdue: (n) => `El día de comida fue hace ${days(n)}`,
  feedToday: 'Hoy es día de comida',
  feedTomorrow: 'Próxima comida mañana',
  feedIn: (n) => `Próxima comida en ${days(n)}`,
  feedUnlogged: 'Registra una comida para iniciar el intervalo',
  feedNoInterval: 'Sin intervalo de comida definido',
  noWeight: 'Sin peso registrado',
  weightOn: (weight, date) => `${weight} el ${date}`,
  weightSame: (weight) => `${weight} · igual que el anterior`,
  weightChange: (weight, change, date) => `${weight} · ${change} desde el ${date}`,
  chartSpoken: (n, min, max, latest) =>
    `Peso, ${weighIns(n)} de ${min} a ${max}, el último ${latest}`,
  chartSameSpoken: (n, weight) =>
    `Peso, ${weighIns(n)}, ${n === 1 ? 'de' : 'todos de'} ${weight}`,
  chartMin: (weight) => `mín. ${weight}`,
  chartMax: (weight) => `máx. ${weight}`,

  sinceDate: (date) => `desde el ${date}`,
  everyDays: (n) => (n === 1 ? 'Cada día (tu ajuste)' : `Cada ${n} días (tu ajuste)`),
  setIntervalHint: 'Define un intervalo para ver los días de comida',
  editName: (name) => `Editar ${name}`,
  careLog: 'Diario de cuidados',
  careLogCount: (n) => `Diario de cuidados · ${n}`,
  statLastMeal: 'Última comida',
  eatenWhen: (when) => `Comió ${when}`,
  noEatenFeeding: 'No hay comidas ingeridas registradas',
  statNextFeeding: 'Próxima comida',
  statRefusals: 'Rechazos seguidos',
  none: 'Ninguno',
  fromLatestFeeding: 'Según el último registro de comida',
  statSheds: 'Mudas',
  lastShedOn: (date) => `Última el ${date}`,
  noShed: 'Sin mudas registradas',
  shedGaps: (list) => `Días entre las últimas mudas: ${list}`,
  shedGapsHint: 'Los intervalos aparecen tras dos mudas',
  statWeight: 'Peso',
  lastWeighIns: (n) => (n === 1 ? 'Último pesaje' : `Últimos ${n} pesajes`),
  latestVsPrevious: 'El último frente al anterior',
  notHealth:
    'Describe lo que has registrado, no la salud. Si algo te preocupa, consulta a un veterinario de reptiles.',
  filterCareLog: 'Filtrar el diario de cuidados',
  all: 'Todo',
  showAll: (n) => `Mostrar todos los registros, ${n}`,
  showKind: (kind, n) => `Mostrar registros de «${kind}», ${n}`,
  nothingLogged: 'Aún no hay nada registrado.',
  logEntry: 'Añadir registro',
  logEntrySpoken: 'Añadir un registro',
  entrySpoken: (kind, when, detail) => `${kind}, ${when}: ${detail}`,
  editEntryHint: 'Editar este registro',

  errInterval: (max) =>
    `El intervalo de comida debe ser un número entero de días entre 1 y ${max}.`,
  animalSaveFailed: 'No se ha podido guardar este animal.',
  animalDeleteFailed: 'No se ha podido eliminar este animal.',
  deleteAnimalTitle: (name) => `¿Eliminar ${name}?`,
  deleteAnimalBody: (n) =>
    n === 0
      ? 'Esta acción no se puede deshacer.'
      : `También se ${n === 1 ? 'eliminará' : 'eliminarán'} ${entries(n)} del diario. Esta acción no se puede deshacer.`,
  addToRoster: 'Añadir a la lista',
  name: 'Nombre',
  namePh: 'p. ej., Mango',
  species: 'Especie',
  speciesPh: 'Opcional, p. ej., pitón bola',
  morph: 'Morph',
  sexLabel: 'Sexo',
  sinceField: 'Nacimiento o adquisición (opcional)',
  enclosure: 'Etiqueta del terrario',
  enclosurePh: 'Opcional, p. ej., Rack A · Caja 3',
  enclosureHelp: 'Aparece en la etiqueta de la tarjeta.',
  interval: 'Intervalo de comida (días)',
  intervalHelp: 'Tu propio calendario, contado desde la última comida. Nunca se sugiere.',
  notes: 'Notas',
  notesPh: 'Todo lo que quieras dejar anotado',
  deleteAnimal: 'Eliminar animal',
  deleteAnimalSpoken: 'Eliminar el animal y su diario',
  deleteAnimalHint: 'Borra todo el diario de cuidados de este dispositivo',

  chooseEntryDate: 'Elige la fecha de este registro.',
  errGramsRequired: 'Introduce el peso en gramos enteros.',
  entryDeleteFailed: 'No se ha podido eliminar este registro.',
  deleteEntryTitle: '¿Eliminar este registro?',
  deleteEntryBody: (kind, date, detail) =>
    `Se eliminará este registro: ${kind} del ${date} (${detail}). Esta acción no se puede deshacer.`,
  entryType: 'Tipo de registro',
  date: 'Fecha',
  foodItem: 'Presa o alimento',
  foodItemPh: 'Opcional, p. ej., rata pequeña',
  howMany: 'Cantidad',
  outcomeLabel: 'Resultado',
  weightGrams: 'Peso (gramos)',
  weightPh: (example) => `p. ej., ${example}`,
  weightHelp: 'Solo gramos enteros.',
  lengthCm: 'Longitud (cm)',
  lengthPh: (example) => `Opcional, p. ej., ${example}`,
  lengthHelp: 'Un decimal como máximo.',
  note: 'Nota',
  noteRequired: 'Nota (obligatoria)',
  notePh: '¿Qué quieres recordar?',
  deleteEntry: 'Eliminar registro',
  deleteEntrySpoken: 'Eliminar este registro',

  errNameRequired: 'Ponle un nombre al animal.',
  errTooLong: (max) => `Escribe menos de ${max} caracteres.`,
  errNoteRequired: 'Escribe una nota para este registro.',
  errGramsFormat: (example) => `Introduce el peso en gramos enteros, como ${example}.`,
  errGramsMin: 'El peso debe ser de al menos 1 g.',
  errTooLarge: 'Ese número es demasiado grande.',
  errLengthFormat: (example) =>
    `Introduce la longitud en cm con un decimal como máximo, como ${example}.`,
  errLengthMin: 'La longitud debe ser mayor que 0 cm.',
  errCount: (max) => `La cantidad debe ser un número entero entre 1 y ${max}.`,
  errDate: 'Elige una fecha válida.',

  dateHint: 'Abre el selector de fecha',
  notSet: 'sin definir',
  chooseDate: 'Elegir fecha',
  clearField: (label) => `Borrar ${label}`,
  dismiss: 'Cerrar el mensaje',
  undoSpoken: (message) => `Deshacer: ${message}`,
  undoAvailable: (message) => `${message}. Se puede deshacer.`,

  recoveryUnreadable: 'No se ha podido leer la copia de recuperación.',
  remindersOff: 'Los recordatorios están desactivados.',
  remindersOn:
    'Recibirás un recordatorio cada día de comida, para los animales con un intervalo definido.',
  notificationsBlocked:
    'Las notificaciones de ScaleRota están desactivadas en los ajustes del sistema.',
  restoreTitle: '¿Reemplazar todos los registros?',
  backupHas: (a, e) => `Esta copia contiene ${animals(a)} y ${entries(e)}.`,
  backupMade: (date) => `Se creó el ${date}.`,
  restoreReplaces: 'Se reemplazará todo lo que hay ahora en ScaleRota.',
  recoveryNote:
    'En este dispositivo se conserva una copia de recuperación de tus registros actuales hasta que la descartes.',
  replace: 'Reemplazar',
  restoreCancelled: 'Restauración cancelada. No se ha cambiado nada.',
  restoredUndo: 'Copia restaurada. Deshazlo desde Copia de recuperación.',
  restored: 'Copia restaurada.',
  deleteAllTitle: '¿Eliminar todos los registros?',
  deleteAllBody:
    'Se eliminarán todos los animales y registros de este dispositivo. En él se conserva una copia de recuperación hasta que la descartes. Los archivos que hayas exportado a otro sitio no se ven afectados.',
  deleteEverything: 'Eliminar todo',
  deletedUndo: 'Se han eliminado todos los registros. Deshazlo desde Copia de recuperación.',
  deleted: 'Se han eliminado todos los registros de este dispositivo.',
  putBackTitle: '¿Usar la copia de recuperación?',
  putBackBody:
    'La copia de recuperación reemplazará tus registros actuales. Esta acción no se puede deshacer.',
  putBack: 'Usar copia',
  putBackDone: 'Copia de recuperación aplicada.',
  discardTitle: '¿Descartar la copia de recuperación?',
  discardBody: 'No podrás deshacer la última restauración o eliminación.',
  discard: 'Descartar',
  discarded: 'Copia de recuperación descartada.',
  recoveryCopy: 'Copia de recuperación',
  recoveryLine: (a, e, daysAgo) => {
    const made =
      daysAgo === null
        ? 'copia reciente'
        : daysAgo <= 0
          ? 'copia de hoy'
          : daysAgo === 1
            ? 'copia de ayer'
            : `copia de hace ${daysAgo} días`;
    return `${animals(a)} y ${entries(e)}, ${made}.`;
  },
  undoRecoverySpoken: 'Deshacer con la copia de recuperación',
  discardSpoken: 'Descartar la copia de recuperación',
  plan: 'Plan',
  proActive: 'ScaleRota Pro está activo en este dispositivo.',
  freePlan: 'Plan gratuito: un animal.',
  seePro: 'Ver Pro',
  seeProSpoken: 'Ver ScaleRota Pro',
  restorePurchases: 'Restaurar compras',
  reminders: 'Recordatorios',
  feedingReminders: 'Recordatorios de comida',
  proOnly: (label) => `${label} (Pro)`,
  remindersNote: 'Usa el intervalo propio de cada animal. No se sugieren calendarios.',
  yourRecords: 'Tus registros',
  recordsStay: 'Los registros se quedan en este dispositivo.',
  statisticsNote:
    'Las estadísticas de uso anónimas están activadas hasta que las desactives aquí.',
  exportCsv: 'Exportar CSV',
  exported: (n) => (n === 1 ? '1 registro exportado.' : `${n} registros exportados.`),
  saveBackup: 'Guardar copia',
  saveBackupSpoken: 'Guardar una copia de seguridad',
  restoreBackup: 'Restaurar copia',
  restoreBackupSpoken: 'Restaurar desde una copia de seguridad',
  deleteAll: 'Eliminar todo',
  deleteAllSpoken: 'Eliminar todos los registros',
  about: 'Información',
  aboutBody:
    'ScaleRota sirve para llevar un registro. No da consejos veterinarios, de salud ni de cuidado y mantenimiento, y no interpreta rechazos, mudas ni cambios de peso. Si te preocupa tu animal, consulta a un veterinario de reptiles.',
  privacy: 'Privacidad',
  support: 'Soporte',
  version: (v) => `Versión ${v}`,

  sharingUnavailable: 'Este dispositivo no permite compartir archivos.',
  exportTitle: 'Exportar diario de cuidados',
  backupTitle: 'Guardar copia de ScaleRota',
  fileTooLarge: 'Ese archivo es demasiado grande para ser una copia de ScaleRota.',
  recoveryUnreadableNothing:
    'No se ha podido leer la copia de recuperación. No se ha cambiado nada.',
  errNotBackup: 'Este archivo no es una copia de ScaleRota.',
  errNewer: 'Esta copia se creó con una versión más reciente de ScaleRota.',
  errUnsupported: 'Esta versión de copia no es compatible.',
  errBackupInvalid: 'Esta copia está dañada o incompleta. No se ha cambiado nada.',
  errBackupTooLarge: 'Esta copia es demasiado grande.',
  channelName: 'Días de comida',
  remindTitle: (name) => `Día de comida: ${name}`,
  remindBody: (n) =>
    `Tu intervalo de ${days(n)} desde el último registro de comida termina hoy.`,

  proKicker: 'ScaleRota Pro',
  proActiveTitle: 'Pro está activo.',
  proTitle: 'Sitio para todo el rack.',
  proReasonAnimals: 'La versión gratuita admite un animal. Pro añade más.',
  perks: {
    animals: [
      'Toda la colección',
      'Todos los animales en la lista. La versión gratuita cubre uno.',
    ],
    reminders: [
      'Recordatorios de comida',
      'Una notificación local cada día de comida, según tu propio intervalo. Sin cuenta.',
    ],
    csv: [
      'Exportación CSV',
      'Historial de comidas, mudas, peso y cuidados en cualquier hoja de cálculo.',
    ],
    backup: [
      'Copia y restauración',
      'Guarda un archivo que tú controlas y restáuralo en un teléfono nuevo.',
    ],
  },
  proThanks: 'Gracias. Todo está desbloqueado en este dispositivo.',
  loadingPrices: 'Cargando precios',
  storeUnreachable:
    'Ahora mismo no se puede acceder a la tienda. Comprueba la conexión e inténtalo de nuevo; tus registros están a salvo en cualquier caso.',
  subsUnavailable:
    'Las suscripciones no están disponibles en la tienda ahora mismo. Inténtalo más tarde; tus registros están a salvo en cualquier caso.',
  perYear: (price) => `${price} al año`,
  perMonth: (price) => `${price} al mes`,
  annualHint: 'Inicia una suscripción anual con tu cuenta de la tienda',
  monthlyHint: 'Inicia una suscripción mensual con tu cuenta de la tienda',
  waitingStore: 'Esperando a la tienda',
  legal: (account) =>
    `Las suscripciones se renuevan automáticamente al precio mostrado hasta que se cancelen al menos 24 horas antes de que termine el periodo en curso. El pago se carga a tu ${account}. Puedes gestionar o cancelar la suscripción cuando quieras en los ajustes de la tienda. Tus registros se quedan en este dispositivo, te suscribas o no.`,
  appleAccount: 'cuenta de Apple',
  googleAccount: 'cuenta de Google Play',
  manageSub: 'Gestionar suscripción',
  terms: 'Condiciones de uso',
};

export default s;
