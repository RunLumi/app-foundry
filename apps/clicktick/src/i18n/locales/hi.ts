import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'पीतल', signal: 'लाल', teal: 'टील', cobalt: 'नीला', moss: 'हरा', plum: 'जामुनी' },

  countersTitle: 'काउंटर',
  addCounter: 'काउंटर जोड़ें',
  defaultName: 'काउंटर',
  emptyTitle: 'कुछ भी गिनें',
  emptyHint: 'दरवाज़े पर लोग, लैप, रेप, पंक्तियाँ। हर एक के लिए एक टैप।',
  openSettings: 'सेटिंग्स',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${goal} में से ${count}`),
  openHint: 'काउंटर खोलता है।',
  goalShort: (goal) => `लक्ष्य ${goal}`,

  back: 'वापस',
  plateHint: (step) => `${step} जोड़ने के लिए कहीं भी टैप करें। गिनती बदलने के लिए ऊपर या नीचे स्वाइप करें।`,
  minus: (step) => `${step} घटाएँ`,
  undo: 'पिछला टैप पूर्ववत करें',
  edit: 'काउंटर संपादित करें',
  history: 'इतिहास',
  reset: 'रीसेट',
  resetHint: 'रीसेट के लिए दबाए रखें',
  savedToHistory: 'इतिहास में सहेजा गया',
  undoReset: 'पूर्ववत करें',
  goalReached: 'लक्ष्य पूरा हुआ',
  pace: (perMinute) => `${perMinute} प्रति मिनट`,
  lastMinute: (n) => `पिछले एक मिनट में ${n}`,
  sinceLast: (clock) => `पिछला टैप ${clock} पहले`,
  sessionTime: (clock) => `सेशन ${clock}`,
  notStarted: 'गिनना शुरू करने के लिए टैप करें',
  atLimit: 'यह सबसे बड़ी गिनती है।',

  editTitle: 'काउंटर संपादित करें',
  name: 'नाम',
  step: 'स्टेप',
  stepSpoken: (n) => `स्टेप ${n}`,
  goal: 'लक्ष्य',
  noGoal: 'कोई लक्ष्य नहीं',
  goalValue: (n) => `लक्ष्य ${n}`,
  lessGoal: 'लक्ष्य घटाएँ',
  moreGoal: 'लक्ष्य बढ़ाएँ',
  colorLabel: 'रंग',
  save: 'सहेजें',
  cancel: 'रद्द करें',
  deleteCounter: 'हटाएँ',
  deleteTitle: (name) => `${name} हटाएँ?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `इसकी ${count} की गिनती हमेशा के लिए मिट जाएगी।`
      : `इसकी ${count} की गिनती और ${sessions} ${sessions === 1 ? 'सहेजा गया' : 'सहेजे गए'} सेशन हमेशा के लिए मिट जाएँगे।`,

  historyEmptyTitle: 'अभी कोई सेशन नहीं',
  historyEmptyHint: 'सेशन यहाँ सहेजने के लिए किसी काउंटर को रीसेट करें।',
  sessionRow: (when, count, duration) => `${when} · ${duration} में ${count}`,
  shareCsv: 'CSV शेयर करें',
  runningNow: 'अभी गिनती जारी',

  settingsTitle: 'सेटिंग्स',
  counting: 'गिनती',
  tapClick: 'टैप कंपन',
  tapClickHint: 'हर गिनती पर हल्का कंपन।',
  keepAwake: 'स्क्रीन चालू रखें',
  keepAwakeHint: 'जब तक कोई काउंटर खुला है।',
  data: 'आपका डेटा',
  exportAll: 'सब एक्सपोर्ट करें',
  exportHint: 'हर सेशन, स्प्रेडशीट के लिए CSV फ़ाइल में।',
  about: 'परिचय',
  privacy: 'निजता',
  support: 'सहायता',
  terms: 'उपयोग की शर्तें',
  footer: 'न विज्ञापन, न खाता। ऑफ़लाइन चलता है।',
  unreadable: 'सहेजा गया डेटा पढ़ा नहीं जा सका। उसे अलग रख दिया गया है और उस पर कुछ नहीं लिखा गया।',
  shareFailed: 'फ़ाइल शेयर नहीं की जा सकी।',

  csv: {
    counter: 'काउंटर', started: 'शुरू', ended: 'समाप्त', count: 'गिनती', taps: 'टैप', perMinute: 'प्रति मिनट',
    status: 'स्थिति', running: 'जारी', filed: 'सहेजा गया',
  },
};

export default s;
