import { useState } from 'react';
import { Alert, View } from 'react-native';
import { useTrack } from '@foundry/telemetry';
import { copyAge, copyAgeWords } from '../domain/copyAge.ts';
import { pickBackup, shareBackup, shareDispatches, sharePicks } from '../services/files.ts';
import { clearDelivered, refreshNudge } from '../services/nudges.ts';
import { getSnapshot, setFarm, setSettings, useFarm } from '../store.ts';
import { ColumnHead, Line, Sheet } from './kit.tsx';
import { notSaved } from './notSaved.ts';
import { usePaint } from './theme.ts';
import { Glyph, Text } from './type.tsx';
import { t } from '../i18n/index.ts';

/**
 * The season's paperwork: the two sheets a buyer, an inspector or a spreadsheet may ask for, and the whole log as
 * one file to keep somewhere else or to bring back.
 */
export function Records() {
  const p = usePaint();
  const track = useTrack();
  const { farm, settings, blocked } = useFarm();
  const [busy, setBusy] = useState(false);
  const empty =
    farm.beds.length +
      farm.crops.length +
      farm.containers.length +
      farm.outlets.length +
      farm.picks.length ===
    0;

  const age = copyAge(settings.lastCopyAt, Date.now());
  const copyWords = copyAgeWords(age, t);

  const run = async (work: () => Promise<void>): Promise<void> => {
    if (busy) return;
    setBusy(true);
    try {
      await work();
    } catch (e) {
      Alert.alert(t.didNotWork, e instanceof Error ? e.message : t.tryAgain);
    } finally {
      setBusy(false);
    }
  };
  // Counted when the sheet is made and the share sheet opens. Whether it was then sent anywhere is not known.
  const sheet = (work: () => Promise<void>): Promise<void> =>
    run(async () => {
      await work();
      track('feature_used', { feature: 'csv_sheet_made' });
    });
  // Stamped once the file was written and the share sheet opened; a failed write throws before this. The share
  // sheet does not report a cancel, so the words say a copy was made, not where it went.
  const keep = (): Promise<void> =>
    run(async () => {
      await shareBackup(farm);
      setSettings({ ...getSnapshot().settings, lastCopyAt: Date.now() });
    });
  const load = (): Promise<void> =>
    run(async () => {
      const file = await pickBackup();
      if (!file) return;
      const apply = (): void => {
        if (!setFarm(file)) {
          notSaved();
          return;
        }
        clearDelivered();
        refreshNudge();
        Alert.alert(t.loadedTitle, t.loadedBody(file.picks.length, file.beds.length));
      };
      if (empty) {
        apply();
        return;
      }
      Alert.alert(t.replaceTitle, t.replaceBody(file.picks.length, farm.picks.length), [
        { text: t.cancel, style: 'cancel' },
        { text: t.replace, style: 'destructive', onPress: apply },
      ]);
    });

  return (
    <View style={{ gap: 6 }}>
      <ColumnHead>{t.records}</ColumnHead>
      <Sheet>
        <Line
          icon="exportTable"
          title={t.harvestSheet}
          note={t.harvestSheetNote(farm.picks.length)}
          onPress={() => void sheet(() => sharePicks(farm, settings.weight))}
          disabled={busy || farm.picks.length === 0}
          spoken={t.harvestSheetSpoken(farm.picks.length)}
        />
        <Line
          icon="exportTable"
          title={t.sentSheet}
          note={t.sentSheetNote(farm.dispatches.length)}
          onPress={() => void sheet(() => shareDispatches(farm, settings.weight))}
          disabled={busy || farm.dispatches.length === 0}
          spoken={t.sentSheetSpoken(farm.dispatches.length)}
        />
        <Line
          icon="archive"
          title={t.keepCopy}
          note={t.keepCopyNote}
          onPress={() => void keep()}
          disabled={busy || empty}
          spoken={t.keepCopySpoken}
        />
        <Line
          icon="restore"
          title={t.loadCopy}
          note={t.loadCopyNote}
          onPress={() => void load()}
          disabled={busy || blocked}
          spoken={t.loadCopySpoken}
          last
        />
      </Sheet>
      {empty ? null : (
        <View
          accessible
          accessibilityLabel={copyWords}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
        >
          <Glyph
            name={age.state === 'fresh' ? 'clock' : 'warning'}
            size={17}
            color={age.state === 'fresh' ? p.faded : p.tag}
          />
          <Text style={{ flex: 1, color: age.state === 'fresh' ? p.faded : p.tag, fontSize: 14 }}>
            {copyWords}
          </Text>
        </View>
      )}
      <Text style={{ color: p.faded, fontSize: 14 }}>{t.fileGoes}</Text>
    </View>
  );
}
