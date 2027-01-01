import { useCallback, useMemo } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { Icon } from '@foundry/icons';
import { natural, parseNotation, prettyNotation } from '../src/core/dice';
import { clearHistory, roll, setTray } from '../src/core/tray';
import type { Roll } from '../src/core/types';
import { facesText } from '../src/core/csv';
import { hapticRoll } from '../src/haptics';
import { clock, num, t, when } from '../src/i18n';
import { newId } from '../src/ids';
import { secureRandom } from '../src/random';
import { review } from '../src/review';
import { shareCsv } from '../src/share';
import { commit, getApp, useStore } from '../src/store';
import { numberText, useInk, type Ink } from '../src/theme';
import { Empty } from '../src/ui/Empty';

function again(r: Roll): void {
  const p = parseNotation(r.notation);
  if (!p.ok) return;
  const app = getApp();
  const from = r.label === null ? null : app.presets.find((x) => x.name === r.label && x.notation === r.notation) ?? null;
  commit(roll(setTray(app, r.notation), p.formula, secureRandom, newId(), Date.now(), from).state);
  if (app.prefs.haptics) hapticRoll();
  router.back();
}

function Row({ ink, r }: { ink: Ink; r: Roll }) {
  const nat = natural(r.groups);
  const dice = prettyNotation(r.notation);
  return (
    <Pressable onPress={() => again(r)} accessibilityRole="button" accessibilityLabel={`${t.rollRow(when(r.at), r.label, dice, num(r.total))}${nat === 'crit' ? ` ${t.crit}.` : nat === 'fumble' ? ` ${t.fumble}.` : ''}`}
      accessibilityHint={t.rollAgain}
      style={({ pressed }) => ({ minHeight: 72, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 14,
        backgroundColor: pressed ? ink.cardPressed : ink.card, borderBottomWidth: 1, borderColor: ink.rule })}>
      <View style={{ width: 56, height: 56, borderRadius: 14, backgroundColor: ink.tray, alignItems: 'center', justifyContent: 'center',
        borderWidth: nat ? 2 : 0, borderColor: nat === 'crit' ? ink.crit : ink.fumble }}>
        <Text adjustsFontSizeToFit numberOfLines={1} style={[numberText, { color: ink.onTray, fontSize: 22, fontWeight: '800', paddingHorizontal: 4 }]}>{num(r.total)}</Text>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {nat ? <Icon name={nat === 'crit' ? 'markStar' : 'warning'} size={14} color={nat === 'crit' ? ink.ink : ink.warn} /> : null}
          <Text numberOfLines={1} style={{ flexShrink: 1, color: ink.ink, fontSize: 16, fontWeight: '700' }}>{r.label ?? dice}</Text>
          <Text style={{ color: ink.muted, fontSize: 13 }}>{clock(r.at)}</Text>
        </View>
        <Text numberOfLines={1} style={[numberText, { color: ink.muted, fontSize: 13, writingDirection: 'ltr', textAlign: 'left' }]}>
          {r.label === null ? facesText(r) : `${dice} · ${facesText(r)}`}
        </Text>
      </View>
      <Icon name="again" size={18} color={ink.muted} />
    </Pressable>
  );
}

export default function HistoryScreen() {
  const ink = useInk();
  const { app } = useStore();
  const rows = useMemo(() => [...app.rolls].reverse(), [app.rolls]);
  // Leaving History after looking back over a session is a natural pause: it arms the review prompt for the tray.
  useFocusEffect(useCallback(() => () => { if (getApp().rolls.length > 0) review.completed(); }, []));
  const clear = () => {
    Alert.alert(t.clearTitle(app.rolls.length), t.clearMessage, [
      { text: t.cancel, style: 'cancel' },
      { text: t.clearHistory, style: 'destructive', onPress: () => commit(clearHistory(getApp())) },
    ]);
  };

  if (rows.length === 0) return <Empty ink={ink} icon="history" title={t.historyEmptyTitle} hint={t.historyEmptyHint} />;
  return (
    <View style={{ flex: 1 }}>
      <FlashList data={rows} keyExtractor={(r) => r.id} renderItem={({ item }) => <Row ink={ink} r={item} />} />
      <View style={{ flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 32, borderTopWidth: 1, borderColor: ink.rule, backgroundColor: ink.ground, justifyContent: 'center' }}>
        <Pressable onPress={() => void shareCsv(getApp())} accessibilityRole="button" accessibilityLabel={t.shareCsv}
          style={({ pressed }) => ({ minHeight: 48, paddingHorizontal: 18, borderRadius: 24, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: ink.ink, opacity: pressed ? 0.8 : 1 })}>
          <Icon name="share" size={18} color={ink.ground} />
          <Text style={{ color: ink.ground, fontSize: 16, fontWeight: '700' }}>{t.shareCsv}</Text>
        </Pressable>
        <Pressable onPress={clear} accessibilityRole="button" accessibilityLabel={t.clearHistory}
          style={({ pressed }) => ({ minHeight: 48, paddingHorizontal: 18, borderRadius: 24, flexDirection: 'row', alignItems: 'center', gap: 8,
            backgroundColor: pressed ? ink.cardPressed : 'transparent', borderWidth: 1, borderColor: ink.warn })}>
          <Icon name="delete" size={18} color={ink.warn} />
          <Text style={{ color: ink.warn, fontSize: 16, fontWeight: '600' }}>{t.clearHistory}</Text>
        </Pressable>
      </View>
    </View>
  );
}

