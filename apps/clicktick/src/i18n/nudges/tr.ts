import type { NudgeStrings } from '../nudgeTypes.ts';

const n: NudgeStrings = {
  offerTitle: 'Arada bir dürtelim mi?',
  offerBody: "Yalnızca kendi sayımlarınız için, en fazla birkaç günde bir. Ayarlar'dan kapatılır.",
  offerYes: 'Beni dürt',
  offerNo: 'Şimdi değil',
  section: 'Dürtmeler',
  turnOn: 'Aç',
  kind: { open: 'Açık kalan sayım', close: 'Hedef yakın', rhythm: 'Alışılmış gün' },
  kindHint: {
    open: 'Birkaç gündür dokunulmayan bir sayım.',
    close: 'Neredeyse ulaşılmış bir hedef.',
    rhythm: 'Genelde saydığınız hafta günü.',
  },
  hour: 'Günün saati',
  hours: { 9: 'Sabah', 13: 'Öğle', 18: 'Akşam' },
  lines: {
    open: [
      ['{name}: {count} sayısında kaldı', 'Son dokunuş: {day}. Devam edin ya da sıfırlayıp kaydedin.'],
      ['Hâlâ {count}', "{name} bekliyor, son hareket: {day}. Sıfırla'yı basılı tutun, geçmişe geçsin."],
      ['{count}, kıpırtı yok', '{name}, son dokunuş: {day}. Bitti mi? Kaydedin. Bitmedi mi? Sürdürün.'],
      ['Sayaçta bir sayım kaldı', '{name}: {count}, son gün: {day}. Çarklar aldırmaz. Geçmişiniz aldırabilir.'],
      ['{name} yarıda', 'Şimdilik {count}, son dokunuş: {day}. Kaldığınız yerden devam.'],
      ['Bırakılan sayı: {count}', 'Bu {name}, gün: {day}. Sıfırlamak saatleriyle kaydeder; hiçbir şey kaybolmaz.'],
    ],
    close: [
      ['Kalan: {left}', '{name}: {goal} hedefinde {count}.'],
      ['{name}: {count} / {goal}', 'Son {left} en kısasıdır.'],
      ['Hedef yakın: {goal}', '{name} için {left} daha gerek.'],
      ['Çubuk neredeyse dolu', '{name}, {count} / {goal}. Kalan {left}.'],
      ['Bitişe {left} dokunuş', '{name} şu sayıda: {count}. Hedef {goal}.'],
      ['Erişim mesafesinde: {goal}', '{name}: elde {count}. Geriye {left} kalır.'],
    ],
    rhythm: [
      ['Yine {day}', '{name} için geçen {day} sayımı: {last}.'],
      ['Bugün {day}', '{name} genelde bugün sayılır. Geçen sefer: {last}.'],
      ['{day} alışkanlığı', '{name} geçen sefer {last} oldu. Hazır olunca başlayın.'],
      ['{name}, programında', 'Bunu en çok {day} günü sayıyorsunuz. Sonuncusu {last} ile bitti.'],
      ['Aynı gün, yeni sayım', 'Geçen {day}, {name} {last} ile bitti.'],
      ['{day} sayımınız', '{name} son seferde {last} oldu.'],
    ],
  },
};

export default n;
