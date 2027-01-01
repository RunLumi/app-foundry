import type { Strings } from '../types.ts';

const s: Strings = {
  color: { brass: 'Pirinç', signal: 'Kırmızı', teal: 'Turkuaz', cobalt: 'Mavi', moss: 'Yeşil', plum: 'Mürdüm' },

  countersTitle: 'Sayaçlar',
  addCounter: 'Sayaç ekle',
  defaultName: 'Sayaç',
  emptyTitle: 'Her şeyi sayın',
  emptyHint: 'Kapıdaki insanlar, turlar, tekrarlar, sıralar. Her biri tek dokunuş.',
  openSettings: 'Ayarlar',
  cardSpoken: (name, count, goal) => (goal === null ? `${name}, ${count}` : `${name}, ${count}, hedef ${goal}`),
  openHint: 'Sayacı açar.',
  goalShort: (goal) => `Hedef ${goal}`,

  back: 'Geri',
  plateHint: (step) => `${step} eklemek için herhangi bir yere dokunun. Sayıyı değiştirmek için yukarı veya aşağı kaydırın.`,
  minus: (step) => `${step} çıkar`,
  undo: 'Son dokunuşu geri al',
  edit: 'Sayacı düzenle',
  history: 'Geçmiş',
  reset: 'Sıfırla',
  resetHint: 'Sıfırlamak için basılı tutun',
  savedToHistory: 'Geçmişe kaydedildi',
  undoReset: 'Geri al',
  goalReached: 'Hedefe ulaşıldı',
  pace: (perMinute) => `Dakikada ${perMinute}`,
  lastMinute: (n) => `Son bir dakikada ${n}`,
  sinceLast: (clock) => `Son dokunuş ${clock} önce`,
  sessionTime: (clock) => `Oturum ${clock}`,
  notStarted: 'Saymaya başlamak için dokunun',
  atLimit: 'Bu, ulaşılabilecek en yüksek sayı.',

  editTitle: 'Sayacı düzenle',
  name: 'Ad',
  step: 'Adım',
  stepSpoken: (n) => `Adım ${n}`,
  goal: 'Hedef',
  noGoal: 'Hedef yok',
  goalValue: (n) => `Hedef ${n}`,
  lessGoal: 'Hedefi azalt',
  moreGoal: 'Hedefi artır',
  colorLabel: 'Renk',
  save: 'Kaydet',
  cancel: 'Vazgeç',
  deleteCounter: 'Sil',
  deleteTitle: (name) => `${name} silinsin mi?`,
  deleteMessage: (count, sessions) =>
    sessions === 0
      ? `${count} olan sayısı kalıcı olarak silinecek.`
      : `${count} olan sayısı ve kayıtlı ${sessions} oturumu kalıcı olarak silinecek.`,

  historyEmptyTitle: 'Henüz oturum yok',
  historyEmptyHint: 'Oturumu buraya kaydetmek için bir sayacı sıfırlayın.',
  sessionRow: (when, count, duration) => `${when} · ${duration} içinde ${count}`,
  shareCsv: 'CSV paylaş',
  runningNow: 'Şu an sayılıyor',

  settingsTitle: 'Ayarlar',
  counting: 'Sayma',
  tapClick: 'Dokunma tıkı',
  tapClickHint: 'Her sayımda hafif bir titreşim.',
  keepAwake: 'Ekran açık kalsın',
  keepAwakeHint: 'Bir sayaç açıkken.',
  data: 'Verileriniz',
  exportAll: 'Tümünü dışa aktar',
  exportHint: 'Tüm oturumlar, e-tablo için CSV dosyası olarak.',
  about: 'Hakkında',
  privacy: 'Gizlilik',
  support: 'Destek',
  terms: 'Kullanım Koşulları',
  footer: 'Reklam yok, hesap yok. Çevrimdışı çalışır.',
  unreadable: 'Kayıtlı veriler okunamadı. Ayrı bir yerde tutuluyor ve üzerine hiçbir şey yazılmadı.',
  shareFailed: 'Dosya paylaşılamadı.',

  csv: {
    counter: 'Sayaç', started: 'Başlangıç', ended: 'Bitiş', count: 'Sayı', taps: 'Dokunuş', perMinute: 'Dakikada',
    status: 'Durum', running: 'sürüyor', filed: 'kaydedildi',
  },
};

export default s;
