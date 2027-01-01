import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: '¿Un aviso de vez en cuando?',
  offerBody: 'Solo sobre tus propios conteos, como mucho cada pocos días. Se apaga en Ajustes.',
  offerYes: 'Avísame',
  offerNo: 'Ahora no',
  section: 'Avisos',
  turnOn: 'Activar',
  kind: { open: 'Conteo abierto', close: 'Meta a la vista', rhythm: 'Día habitual' },
  kindHint: {
    open: 'Un conteo sin tocar desde hace días.',
    close: 'Una meta casi alcanzada.',
    rhythm: 'El día de la semana en que sueles contar.',
  },
  hour: 'Momento del día',
  hours: { 9: 'Mañana', 13: 'Mediodía', 18: 'Tarde' },
  lines: {
    open: [
      ['{name} se quedó en {count}', 'Último toque: {day}. Sigue, o reinicia para archivarlo.'],
      ['Sigue marcando {count}', '{name} espera desde el {day}. Mantén Reiniciar y pasa al historial.'],
      ['{count} y sin moverse', '{name}, intacto desde el {day}. ¿Terminado? Archívalo. ¿No? Continúa.'],
      ['Un número en el contador', '{name}: {count}, desde el {day}. A las ruedas les da igual. A tu historial, quizá no.'],
      ['{name} va a medias', '{count} por ahora, último toque el {day}. Retómalo donde estaba.'],
      ['Dejado en {count}', 'Era {name}, el {day}. Reiniciar lo archiva con sus horas; no se pierde nada.'],
    ],
    close: [
      ['Faltan {left}', '{name} va en {count} de {goal}.'],
      ['{name}: {count} de {goal}', 'Los últimos {left} son los más cortos.'],
      ['Cerca de {goal}', 'A {name} le faltan {left}.'],
      ['La barra casi llena', '{name}, {count} de {goal}. Quedan {left}.'],
      ['A {left} toques del final', '{name} se quedó en {count}. La meta es {goal}.'],
      ['Al alcance: {goal}', '{name} tiene {count}. Quedan {left}.'],
    ],
    rhythm: [
      ['Otra vez {day}', 'El último {day}, {name} cerró en {last}.'],
      ['Hoy es {day}', '{name} suele contarse hoy. La última vez: {last}.'],
      ['Costumbre de {day}', '{name} llegó a {last} la última vez. Cuando quieras.'],
      ['{name}, según lo previsto', 'El día en que más lo cuentas: {day}. El último acabó en {last}.'],
      ['Mismo día, cuenta nueva', 'El {day} anterior, {name} acabó en {last}.'],
      ['Tu conteo del {day}', '{name} llegó a {last} la última vez.'],
    ],
  },
};

export default n;
