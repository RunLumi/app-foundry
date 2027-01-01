import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Un petit rappel de temps en temps ?',
  offerBody: 'Seulement sur vos propres comptages, au plus tous les quelques jours. Désactivable dans Réglages.',
  offerYes: 'Me rappeler',
  offerNo: 'Pas maintenant',
  section: 'Rappels',
  turnOn: 'Activer',
  kind: { open: 'Comptage en cours', close: 'Objectif à portée', rhythm: 'Jour habituel' },
  kindHint: {
    open: 'Un comptage intact depuis quelques jours.',
    close: 'Un objectif presque atteint.',
    rhythm: 'Le jour de la semaine où vous comptez.',
  },
  hour: 'Moment de la journée',
  hours: { 9: 'Matin', 13: 'Midi', 18: 'Soir' },
  lines: {
    open: [
      ['{name} s’est arrêté à {count}', 'Dernier clic : {day}. Continuez, ou remettez à zéro pour classer.'],
      ['Toujours sur {count}', '{name} attend depuis {day}. Maintenez Remettre à zéro : direction l’historique.'],
      ['{count}, sans bouger', '{name}, intact depuis {day}. Fini ? Classez. Pas encore ? Continuez.'],
      ['Un nombre reste affiché', '{name} : {count}, depuis {day}. Les molettes s’en moquent. L’historique, peut-être pas.'],
      ['{name} est en cours', '{count} pour l’instant, dernier clic {day}. Reprenez là.'],
      ['Laissé à {count}', 'C’était {name}, {day}. La remise à zéro le classe avec ses heures ; rien ne se perd.'],
    ],
    close: [
      ['Encore {left}', '{name} en est à {count} sur {goal}.'],
      ['{name} : {count} sur {goal}', 'Les {left} derniers sont les plus courts.'],
      ['Tout près de {goal}', 'Il manque {left} à {name}.'],
      ['Barre presque pleine', '{name}, {count} sur {goal}. Reste {left}.'],
      ['À {left} clics de la fin', '{name} s’est arrêté à {count}. L’objectif est {goal}.'],
      ['À portée : {goal}', '{name} a {count}. Reste {left}.'],
    ],
    rhythm: [
      ['De nouveau {day}', 'Dernier {day}, {name} a fini à {last}.'],
      ['On est {day}', '{name} se compte d’habitude aujourd’hui. La dernière fois : {last}.'],
      ['Une habitude du {day}', '{name} a atteint {last} la dernière fois. Quand vous voulez.'],
      ['{name}, à l’heure', 'Votre jour le plus fréquent : {day}. Le dernier s’est arrêté à {last}.'],
      ['Même jour, nouveau compte', 'Le {day} précédent, {name} a fini à {last}.'],
      ['Votre comptage du {day}', '{name} a atteint {last} la dernière fois.'],
    ],
  },
};

export default n;
