import { useState } from 'react';
import { Alert, View } from 'react-native';
import { useTrack } from '@foundry/telemetry';
import { copyAge, copyAgeWords } from '../domain/copyAge.ts';
import { pickBackup, shareBackup, shareDispatches, sharePicks } from '../services/files.ts';
import { clearDelivered, refreshNudge } from '../services/nudges.ts';
import { getSnapshot, setFarm, setSettings, useFarm } from '../store.ts';
import { plural } from '../words.ts';
import { ColumnHead, Line, Sheet } from './kit.tsx';
import { notSaved } from './notSaved.ts';
import { usePaint } from './theme.ts';
import { Glyph, Text } from './type.tsx';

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
  const copyWords = copyAgeWords(age);

  const run = async (work: () => Promise<void>): Promise<void> => {
    if (busy) return;
    setBusy(true);
    try {
      await work();
    } catch (e) {
      Alert.alert('That did not work', e instanceof Error ? e.message : 'Try again.');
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
        Alert.alert(
          'Loaded',
          `${plural(file.picks.length, 'crate entry', 'crate entries')} on ${plural(file.beds.length, 'bed')}.`,
        );
      };
      if (empty) {
        apply();
        return;
      }
      Alert.alert(
        'Replace this log?',
        `The copy has ${plural(file.picks.length, 'crate entry', 'crate entries')}. The ${plural(farm.picks.length, 'crate entry', 'crate entries')} on this phone will be removed.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Replace', style: 'destructive', onPress: apply },
        ],
      );
    });

  return (
    <View style={{ gap: 6 }}>
      <ColumnHead>Records</ColumnHead>
      <Sheet>
        <Line
          icon="exportTable"
          title="Harvest sheet"
          note={`${plural(farm.picks.length, 'crate')} · CSV, every season`}
          onPress={() => void sheet(() => sharePicks(farm, settings.weight))}
          disabled={busy || farm.picks.length === 0}
          spoken={`Harvest sheet, ${plural(farm.picks.length, 'crate')}, share as CSV`}
        />
        <Line
          icon="exportTable"
          title="Sent sheet"
          note={`${plural(farm.dispatches.length, 'entry', 'entries')} · CSV, every season`}
          onPress={() => void sheet(() => shareDispatches(farm, settings.weight))}
          disabled={busy || farm.dispatches.length === 0}
          spoken={`Sent sheet, ${plural(farm.dispatches.length, 'entry', 'entries')}, share as CSV`}
        />
        <Line
          icon="archive"
          title="Keep a copy"
          note="The whole log as one file"
          onPress={() => void keep()}
          disabled={busy || empty}
          spoken="Keep a copy of the whole log as one file"
        />
        <Line
          icon="restore"
          title="Load a copy"
          note="Replaces the log on this phone"
          onPress={() => void load()}
          disabled={busy || blocked}
          spoken="Load a copy. Replaces the log on this phone"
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
      <Text style={{ color: p.faded, fontSize: 14 }}>A file goes only where you send it.</Text>
    </View>
  );
}
