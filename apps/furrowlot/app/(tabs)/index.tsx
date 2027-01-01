import { useCallback } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { lotLabel, lotsOf, pickNet, unsentLots, type Lot } from '../../src/domain/lots.ts';
import { formatWeight, weightText } from '../../src/domain/weight.ts';
import { go } from '../../src/nav.ts';
import { review } from '../../src/review.ts';
import { startEmpty, useFarm } from '../../src/store.ts';
import {
  ColumnHead,
  Empty,
  IconButton,
  MainAction,
  QuietAction,
  Sheet,
} from '../../src/ui/kit.tsx';
import { LotTag } from '../../src/ui/LotTag.tsx';
import { SavedBar } from '../../src/ui/SavedBar.tsx';
import { sides, usePaint } from '../../src/ui/theme.ts';
import { Glyph, Stamp, Text, Title } from '../../src/ui/type.tsx';
import { useToday } from '../../src/useToday.ts';
import { dayWords, longDay } from '../../src/words.ts';
import { t } from '../../src/i18n/index.ts';

export default function TodayScreen() {
  const p = usePaint();
  const inset = useSafeAreaInsets();
  const today = useToday();
  const { farm, settings, blocked } = useFarm();
  const unit = settings.weight;
  useFocusEffect(useCallback(() => review.atRest(), []));

  const lots = lotsOf(farm);
  const todays = lots.filter((l) => l.day === today);
  const waiting = unsentLots(farm).filter((l) => l.day !== today);
  const crates = farm.picks.filter((pick) => pick.day === today);
  const total = crates.reduce((sum, pick) => sum + pickNet(pick), 0);
  const ready = farm.beds.some((b) => !b.retired) && farm.crops.some((c) => !c.retired);

  const tag = (lot: Lot) => {
    const crop = farm.crops.find((c) => c.id === lot.cropId);
    return (
      <LotTag
        key={lot.key}
        lot={lot}
        code={lotLabel(crop?.code ?? '???', lot.day, today)}
        crop={crop?.name ?? t.unknownCrop}
        when={dayWords(lot.day, today)}
        unit={unit}
        onPress={() => go({ pathname: '/lot', params: { crop: lot.cropId, day: lot.day } })}
      />
    );
  };
  const startOver = (): void =>
    Alert.alert(t.startEmptyTitle, t.startEmptyBody, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.startEmpty,
        onPress: () => {
          if (!startEmpty()) Alert.alert(t.didNotWork, t.tryAgain);
        },
      },
    ]);

  return (
    <View style={{ flex: 1, backgroundColor: p.paper }}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: inset.top + 8,
          paddingBottom: 24,
          ...sides(inset),
          gap: 18,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <Title color={p.ink}>{t.today}</Title>
            <Text style={{ color: p.faded, fontSize: 15 }}>{longDay(today)}</Text>
          </View>
          <IconButton icon="search" label={t.findLot} onPress={() => go('/lots')} />
          <IconButton icon="list" label={t.titleFarmSetup} onPress={() => go('/setup')} />
          <IconButton icon="settings" label={t.titleSettings} onPress={() => go('/settings')} />
        </View>

        {blocked ? (
          <Sheet style={{ paddingVertical: 14, gap: 10, borderColor: p.cull }}>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              <Glyph name="warning" size={20} color={p.cull} />
              <Text style={{ flex: 1, color: p.ink, fontSize: 17, fontWeight: '700' }}>
                {t.logUnreadableTitle}
              </Text>
            </View>
            <Text style={{ color: p.faded, fontSize: 15 }}>{t.logUnreadableBody}</Text>
            <QuietAction label={t.startEmpty} icon="restore" onPress={startOver} />
          </Sheet>
        ) : null}

        <View
          accessible
          accessibilityLabel={t.weighedTodaySpoken(
            formatWeight(total, unit),
            crates.length,
            todays.length,
          )}
          style={{ borderBottomWidth: 2, borderColor: p.ink, paddingBottom: 12 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8, flexWrap: 'wrap' }}>
            <Stamp
              size={68}
              color={p.ink}
              adjustsFontSizeToFit
              numberOfLines={1}
              style={{ flexShrink: 1 }}
            >
              {weightText(total, unit)}
            </Stamp>
            <Stamp size={24} color={p.faded} style={{ paddingBottom: 12 }}>
              {unit}
            </Stamp>
          </View>
          <Text style={{ color: p.faded, fontSize: 16 }}>
            {t.netSummary(crates.length, todays.length)}
          </Text>
        </View>

        <SavedBar />

        {!ready && !blocked ? (
          <Empty icon="area" title={t.noBedsOrCropsTitle} hint={t.noBedsOrCropsHint}>
            <QuietAction
              label={t.setUp}
              icon="add"
              spoken={t.setUpSpoken}
              onPress={() => go('/setup')}
            />
          </Empty>
        ) : null}

        {todays.length > 0 ? (
          <View style={{ gap: 8 }}>
            <ColumnHead>{t.todaysLots}</ColumnHead>
            {todays.map(tag)}
          </View>
        ) : ready ? (
          <Empty icon="scale" title={t.nothingTodayTitle} hint={t.nothingTodayHint} />
        ) : null}

        {waiting.length > 0 ? (
          <View style={{ gap: 8 }}>
            <ColumnHead>{t.stillToSend}</ColumnHead>
            {waiting.map(tag)}
          </View>
        ) : null}
      </ScrollView>
      <View
        style={{
          ...sides(inset),
          paddingTop: 10,
          paddingBottom: 12,
          borderTopWidth: 1,
          borderColor: p.rule,
          backgroundColor: p.paper,
        }}
      >
        <MainAction
          label={t.weighCrate}
          icon="scale"
          onPress={() => go('/weigh')}
          disabled={!ready || blocked}
        />
      </View>
    </View>
  );
}
