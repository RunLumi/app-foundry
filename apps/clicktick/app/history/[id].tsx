import { FlatList, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Icon } from '@foundry/icons';
import { sessionChart } from '../../src/core/chart';
import { findCounter, sessionsOf } from '../../src/core/counters';
import { clock, sessionPace } from '../../src/core/pace';
import type { Session } from '../../src/core/types';
import { dec, num, t, when } from '../../src/i18n';
import { shareCsv } from '../../src/share';
import { useStore } from '../../src/store';
import { PLATES, numberText, useInk } from '../../src/theme';
import { Empty } from '../../src/ui/Empty';
import { IconButton } from '../../src/ui/IconButton';
import { SessionChart } from '../../src/ui/SessionChart';

export default function HistoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const ink = useInk();
  const { app } = useStore();
  const c = findCounter(app, id ?? '');
  if (!c) return null;
  const sessions = sessionsOf(app, c.id);
  const plate = PLATES[c.color];
  const canShare = sessions.length > 0 || c.count > 0;
  const chart = sessionChart(sessions);

  const Row = ({ s }: { s: Session }) => {
    const pace = sessionPace(s);
    const line = t.sessionRow(when(s.endedAt), num(s.count), clock(s.endedAt - s.startedAt));
    return (
      <View accessible accessibilityLabel={pace === null ? line : `${line}, ${t.pace(dec(pace))}`}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingHorizontal: 16, minHeight: 64 }}>
        <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: plate.face, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="history" size={20} color={plate.on} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ color: ink.ink, fontSize: 16, fontWeight: '600' }}>{when(s.endedAt)}</Text>
          <Text style={{ color: ink.muted, fontSize: 14 }}>
            {clock(s.endedAt - s.startedAt)}{pace === null ? '' : ` · ${t.pace(dec(pace))}`}
          </Text>
        </View>
        <Text style={{ color: ink.ink, fontSize: 22, fontWeight: '800', ...numberText }}>{num(s.count)}</Text>
      </View>
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: c.name, headerRight: () => (
        <IconButton icon="exportTable" label={t.shareCsv} color={ink.ink} pressed={ink.cardPressed} disabled={!canShare}
          onPress={() => void shareCsv(app, c.name, c.id)} />
      ) }} />
      <FlatList
        data={sessions}
        keyExtractor={(s) => s.id}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingVertical: 12, maxWidth: 720, width: '100%', alignSelf: 'center' }}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: ink.rule, marginLeft: 70 }} />}
        ListHeaderComponent={chart !== null || c.count > 0 ? (
          <>
            {chart !== null ? <SessionChart ink={ink} chart={chart} face={plate.face} /> : null}
            {c.count > 0 ? (
              <View accessible accessibilityLabel={`${t.runningNow}, ${num(c.count)}`}
                style={{ marginHorizontal: 16, marginBottom: 12, padding: 16, borderRadius: 20, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.rule,
                  flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Icon name="clock" size={22} color={ink.ink} />
                <Text style={{ flex: 1, color: ink.ink, fontSize: 16, fontWeight: '600' }}>{t.runningNow}</Text>
                <Text style={{ color: ink.ink, fontSize: 22, fontWeight: '800', ...numberText }}>{num(c.count)}</Text>
              </View>
            ) : null}
          </>
        ) : undefined}
        ListEmptyComponent={<Empty ink={ink} icon="history" title={t.historyEmptyTitle} hint={t.historyEmptyHint} />}
        renderItem={({ item }) => <Row s={item} />}
      />
    </>
  );
}
