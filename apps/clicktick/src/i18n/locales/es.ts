import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Latón', signal: 'Rojo', teal: 'Verde azulado', cobalt: 'Azul', moss: 'Verde', plum: 'Ciruela' },

  countersTitle: 'Contadores',
  addCounter: 'Añadir contador',
  defaultName: 'Contador',
  emptyTitle: 'Cuenta lo que quieras',
  emptyHint: 'Personas en la puerta, vueltas, repeticiones, hileras. Un toque cada una.',
  openSettings: 'Ajustes',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count} de ${goal}`),
  openHint: 'Abre el contador.',
  goalShort: (goal) => `Meta ${goal}`,

  back: 'Atrás',
  plateHint: (step) => `Toca en cualquier parte para sumar ${step}. Desliza arriba o abajo para cambiar la cuenta.`,
  minus: (step) => `Restar ${step}`,
  undo: 'Deshacer último toque',
  edit: 'Editar contador',
  history: 'Historial',
  reset: 'Reiniciar',
  resetHint: 'Mantén pulsado para reiniciar',
  savedToHistory: 'Guardado en el historial',
  undoReset: 'Deshacer',
  goalReached: 'Meta alcanzada',
  pace: (perMinute) => `${perMinute} por min`,
  lastMinute: (n) => `${n} en el último minuto`,
  sinceLast: (clock) => `Último toque hace ${clock}`,
  sessionTime: (clock) => `Sesión ${clock}`,
  notStarted: 'Toca para empezar a contar',
  atLimit: 'Esta es la cuenta máxima.',

  editTitle: 'Editar contador',
  name: 'Nombre',
  step: 'Incremento',
  stepSpoken: (n) => `Incremento ${n}`,
  goal: 'Meta',
  noGoal: 'Sin meta',
  goalValue: (n) => `Meta ${n}`,
  lessGoal: 'Bajar la meta',
  moreGoal: 'Subir la meta',
  colorLabel: 'Color',
  save: 'Guardar',
  cancel: 'Cancelar',
  deleteCounter: 'Eliminar',
  deleteTitle: (name) => `¿Eliminar ${name}?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `Su cuenta de ${count} se eliminará para siempre.`
      : `Su cuenta de ${count} y ${sessions} ${sessions === 1 ? 'sesión guardada' : 'sesiones guardadas'} se eliminarán para siempre.`,

  historyEmptyTitle: 'Aún no hay sesiones',
  historyEmptyHint: 'Reinicia un contador para guardar aquí su sesión.',
  sessionRow: (when, count, duration) => `${when} · ${count} en ${duration}`,
  shareCsv: 'Compartir CSV',
  runningNow: 'Contando ahora',

  settingsTitle: 'Ajustes',
  counting: 'Conteo',
  tapClick: 'Vibración al tocar',
  tapClickHint: 'Una vibración suave en cada cuenta.',
  keepAwake: 'Pantalla siempre activa',
  keepAwakeHint: 'Mientras haya un contador abierto.',
  data: 'Tus datos',
  exportAll: 'Exportar todo',
  exportHint: 'Todas las sesiones en un archivo CSV para una hoja de cálculo.',
  about: 'Acerca de',
  privacy: 'Privacidad',
  support: 'Soporte',
  terms: 'Condiciones de uso',
  footer: 'Sin anuncios ni cuenta. Funciona sin conexión.',
  unreadable: 'No se han podido leer los datos guardados. Se han apartado y no se ha escrito nada encima.',
  shareFailed: 'No se ha podido compartir el archivo.',

  csv: {
    counter: 'Contador', started: 'Inicio', ended: 'Fin', count: 'Cuenta', taps: 'Toques', perMinute: 'Por minuto',
    status: 'Estado', running: 'en curso', filed: 'guardada',
  },
};

export default s;
