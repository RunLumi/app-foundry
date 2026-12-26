import type { Strings } from '../types.ts';

const s: Strings = {
  areas: ['Boyun', 'Omuzlar', 'Eller', 'Gözler', 'Sırt', 'Ayak bilekleri'],
  moves: [
    {
      title: 'Yumuşak bir dönüş',
      detail: 'Omuzlarını aşağıda tut. Başını biraz sola çevir, ortaya dön, sonra sağa dene.',
    },
    {
      title: 'Kulak omza',
      detail:
        'Dik otur. Bir kulağını aynı taraftaki omzuna doğru bırak, ortaya dön, sonra taraf değiştir. İki omzun da aşağıda kalsın.',
    },
    {
      title: 'Göğsünü aç',
      detail: 'Kolların rahat, dik otur. Omuzlarını yavaşça geriye ve aşağıya al, sonra bırak.',
    },
    {
      title: 'Yavaş omuz çevirme',
      detail:
        'Omuzlarını kulaklarına doğru kaldır, geriye yuvarla, sonra bırak. Daireler küçük ve akıcı olsun.',
    },
    {
      title: 'Ellerini aç',
      detail:
        'Bileklerini gevşet. Parmaklarını yavaşça aç, sonra yeniden hafifçe kıvrılmalarına izin ver.',
    },
    {
      title: 'Avuç çevirme',
      detail:
        'Ön kollarını uyluklarına koy. Avuçlarını yavaşça yukarı, sonra aşağı çevir. Bileklerin yumuşak kalsın.',
    },
    {
      title: 'Uzağa bak',
      detail:
        'Ekranın ötesinde uzaktaki bir şeye bak. Doğal şekilde göz kırp. Sonraki yönlendirmeye kadar bakmayı sürdür.',
    },
    {
      title: 'Yavaş bir daire çiz',
      detail:
        'Başını sabit tut. Gözlerinle yavaş, geniş bir daire çiz, göz kırp, sonra ters yöne çiz.',
    },
    {
      title: 'Sandalyede dönüş',
      detail:
        'Kollarını gevşekçe kavuştur. Kalçan sabit kalsın; üst gövdeni iki yana da biraz çevirip ortaya dön.',
    },
    {
      title: 'Yana uzanma',
      detail:
        'Bir kolunu kaldır ve yumuşakça yukarıdan yana uzan. İki kalçan da oturakta kalsın. Kolunu indir, sonra taraf değiştir.',
    },
    {
      title: 'Ayak ucu uzat, çek',
      detail:
        'Oturağı tut. Bir bacağını biraz uzat, ayak ucunu ileri uzat, sonra geri çek. Ayak değiştir.',
    },
    {
      title: 'Topuk ve parmak kaldırma',
      detail:
        'Ayakların dizlerinin altında, yere düz bassın. İki topuğunu kaldır, indir, sonra parmak uçlarını kaldır. Yavaş yap.',
    },
  ],
  cues: {
    'Turn left': 'Sola dön',
    'Turn right': 'Sağa dön',
    'Tilt left': 'Sola eğ',
    'Tilt right': 'Sağa eğ',
    'Reach left': 'Sola uzan',
    'Reach right': 'Sağa uzan',
    Hold: 'Tut',
    'Back to center': 'Ortaya dön',
    'Back and down': 'Geri ve aşağı',
    Release: 'Bırak',
    Rest: 'Dinlen',
    Lift: 'Kaldır',
    'Roll back': 'Geriye yuvarla',
    'Let them drop': 'Aşağı bırak',
    Settle: 'Yerleş',
    'Open wide': 'İyice aç',
    'Curl loosely': 'Hafifçe kıvır',
    'Palms up': 'Avuçlar yukarı',
    'Palms down': 'Avuçlar aşağı',
    'Look far away': 'Uzağa bak',
    Blink: 'Göz kırp',
    'Circle slowly': 'Yavaşça çevir',
    'Circle back': 'Ters yöne',
    'Lower the arm': 'Kolu indir',
    'Point your toes': 'Ayak ucunu uzat',
    'Draw them back': 'Geri çek',
    'Switch feet': 'Ayak değiştir',
    'Heels up': 'Topuklar yukarı',
    Lower: 'İndir',
    'Toes up': 'Parmaklar yukarı',
  },

  reminders: 'Hatırlatıcılar',
  cancel: 'Vazgeç',
  home: 'Ana ekran',

  temporaryMode: 'Geçici mod. Kaydetme ve hatırlatıcılar kullanılamıyor.',
  storageUnavailable: 'Değişiklikler geçici. Cihaz depolaması kullanılamıyor.',
  checkNotifications: 'Bildirim ayarlarını kontrol et.',
  remindersBlocked:
    'Hatırlatıcılar engelli. Sistem ayarlarından bildirimlere izin ver ya da hatırlatıcılar kapalıyken kaydet.',
  checkSystemNotifications: 'Sistem bildirim ayarlarını kontrol edip yeniden dene.',
  allowOrTurnOff: 'Sistem ayarlarından bildirimlere izin ver ya da hatırlatıcıları kapat.',
  couldNotSchedule: 'Hatırlatıcılar planlanamadı. Yeniden dene.',
  systemSettings: 'Sistem ayarları',

  updatingSchedule: 'Plan güncelleniyor…',
  scheduleUnconfirmed: 'Plan doğrulanmadı',
  remindersOff: 'Hatırlatıcılar kapalı',
  nextBreak: (when) => `Sıradaki mola · ${when}`,
  noBreaksInWindow: 'Bu aralıkta mola yok',

  breakReady: 'Sıradaki molan hazır.',
  breaksTodayMicro: (n) => `Bugün ${n} mola`,
  takeABreather: 'Bir nefes al.',
  movesCount: (n) => `${n} × 30 sn`,
  sec30: '30 sn',
  min1: '1 dk',
  min3: '3 dk',
  startBreak: 'Molayı başlat',
  startBreakSpoken: 'Yönlendirmeli, oturarak yapılan bir mola başlatır',
  safetyHome:
    'Sağlam, tekerleksiz bir sandalye kullan. Yumuşak hareket et; ağrı ya da baş dönmesi hissedersen dur.',
  startWith: 'Şununla başla',
  rotate: 'Sırayla',
  quietUntil: (when) => `Sessiz, bitiş: ${when}`,
  meetingComingUp: 'Toplantı mı var?',
  resumeSchedule: 'Plana dön',
  pauseMinutes: (m) => `${m} dk durdur`,
  pauseMinutesSpoken: (m) => `Hatırlatıcıları ${m} dakika duraklat`,
  doneForToday: 'Bugünlük yeter',
  setWorkHours: 'Çalışma saatleri',
  browseGuides: 'Rehberlere göz at',
  browseGuidesSpoken: 'Oturarak yapılan on iki hareketin hepsini gösterir',
  browserTrial:
    'Tarayıcı denemesi · Hatırlatıcılar yalnızca bu sayfa açık ve görünürken gösterilir.',

  seatedGuides: 'Oturarak rehberler',
  guidesIntro:
    'Ayakların destekli olsun. Normal nefes al ve rahat bir aralıkta kal. Yalnızca rahat hissettiren hareketleri yap. Kısıtlamaların varsa bir sağlık uzmanına danış.',
  chooseArea: (area) => `Seç: ${area.toLocaleLowerCase('tr')}`,
  chooseAreaSpoken: (area) => `Molalara şu bölgeyle başla: ${area.toLocaleLowerCase('tr')}`,

  secondsLeft: (n) => `Bu harekette ${n} saniye kaldı`,
  sec: 'sn',
  paused: 'Duraklatıldı',
  now: 'Şimdi',
  restWhenYouLike: 'İstediğinde dinlen',
  nextMove: (title) => `Sırada · ${title}`,
  lastMovement: 'Son hareket',
  resume: 'Sürdür',
  pause: 'Duraklat',
  swapMove: 'Hareketi değiştir',
  endEarly: 'Erken bitir',
  stopIfUncomfortable: 'Rahatsız hissedersen dur. İstediğin zaman dinlen.',
  moveOf: (n, count) => `Hareket ${n}, toplam ${count}`,
  moveAnnouncement: (n, count, title) => `Hareket ${n}, toplam ${count}: ${title}`,

  breakComplete: 'Mola tamam.',
  breaksTodayCount: () => 'mola bugün',
  done: 'Bitti',
  doneSpoken: 'Ana ekrana döner',

  lastSevenDays: 'Son yedi gün',
  daysWithABreak: (n) => `${n} gün mola verildi`,
  dayBreaks: (day, n) => `${day}, ${n} mola`,

  yourWorkday: 'İş günün',
  settingsIntroWeb: 'Tarayıcı denemesi. Sayfa içi hatırlatıcılar için bu sekmeyi görünür tut.',
  settingsIntro:
    'Sessiz, cihaz içi hatırlatıcılar. Takvime erişim yok. Bildirim iznini yalnızca hatırlatıcılar açıkken kaydettiğinde isteriz.',
  remindersOn: 'Hatırlatıcı açık',
  off: 'Kapalı',
  workDays: 'Çalışma günleri',
  from: (time) => `Başlangıç ${time}`,
  until: (time) => `Bitiş ${time}`,
  later: 'Daha geç',
  earlier: 'Daha erken',
  startLater: 'Bir saat geç başla',
  startEarlier: 'Bir saat erken başla',
  endLater: 'Bir saat geç bitir',
  endEarlier: 'Bir saat erken bitir',
  remindEvery: 'Hatırlatma aralığı · dakika',
  lunchMuted: 'Öğle sessiz · 12–13',
  muteLunch: 'Öğleni sustur · 12–13',
  scheduleNote:
    'İlk hatırlatıcı, işe başladıktan bir aralık sonra gelir. Bitiş saati sessizdir. Yaklaşan en fazla 48 uyarıyı yenilemek için haftada bir ve seyahatten sonra uygulamayı aç.',
  comingUp: 'Yaklaşanlar',
  noUpcoming: 'Bir gün seç ve daha uzun bir çalışma aralığı belirle.',
  tapsOn: 'Dokunuşlar açık',
  tapsOff: 'Dokunuşlar kapalı',
  tapsOnSpoken: 'Hareketler arasındaki hafif titreşimli dokunuşlar açık',
  tapsOffSpoken: 'Hareketler arasındaki hafif titreşimli dokunuşlar kapalı',
  saveSchedule: 'Planı kaydet',
  updatingReminders: 'Hatırlatıcılar güncelleniyor…',
  onThisDevice: 'Bu cihazda',
  storedNote:
    'Bu cihazda yalnızca ayarların ve son 500 tamamlanma zamanı saklanır. Hesap gerekmez.',
  statsNote:
    ' Anonim kullanım istatistikleri (uygulama açılışları, oturum süresi, özellik sayıları) kendi sunucumuza gider ve aşağıdan kapatana kadar açıktır.',
  privacyPolicy: 'Gizlilik politikası',
  privacyPolicySpoken: 'DeskBreak gizlilik politikasını tarayıcında açar',
  couldNotOpenPrivacy: 'Gizlilik politikası açılamadı.',
  shareHistory: 'Geçmişi paylaş',
  shareHistorySpoken: 'Tamamlanma zamanlarını CSV metni olarak paylaşır',
  couldNotShare: 'Geçmiş paylaşılamadı.',
  clearHistory: 'Geçmişi sil',
  clearTitle: 'Mola geçmişi silinsin mi?',
  clearMessage: (n) => `Bu işlem, kayıtlı ${n} mola zamanını bu cihazdan siler. Ayarlar kalır.`,
  clearConfirm: 'Sil',
  undoClear: 'Silmeyi geri al',
  undoClearSpoken: 'Az önce sildiğin mola geçmişini geri getirir',
  historyCleared: 'Geçmiş silindi.',

  channelName: 'Sessiz masa molaları',
  notificationTitle: 'Ekrandan kısa bir an uzaklaş',
  notificationBody: 'Oturarak bir molaya hazır mısın? Uygun olduğunda DeskBreak’i aç.',
};

export default s;
