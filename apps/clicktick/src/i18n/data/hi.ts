import type { DataStrings } from '../dataTypes.ts';

const d: DataStrings = {
  backup: 'बैकअप लें',
  backupHint: 'सभी काउंटर और इतिहास एक फ़ाइल में, जो आपके पास रहे।',
  restore: 'रीस्टोर करें',
  restoreHint: 'यहाँ के डेटा को बैकअप फ़ाइल से बदलें।',
  restoreTitle: (counters, sessions) =>
    `${counters} काउंटर और ${sessions} सेशन रीस्टोर करें?`,
  restoreMessage: 'इस फ़ोन पर अभी जो कुछ है, वह बदल दिया जाएगा। उसकी एक कॉपी फ़ोन पर रखी जाती है।',
  restoreConfirm: 'बदलें',
  restoreBad: 'यह फ़ाइल Clicktick बैकअप नहीं है या खराब है। कुछ भी नहीं बदला गया।',
  restoreDone: 'बैकअप रीस्टोर हो गया।',
};

export default d;
