import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { seasonOf } from '../src/domain/dates.ts';
import { lotLabel, pickNet } from '../src/domain/lots.ts';
import { fieldStrips } from '../src/domain/yield.ts';
import { formatLength, formatPerLength, formatWeight } from '../src/domain/weight.ts';
import { go } from '../src/nav.ts';
import { useFarm } from '../src/store.ts';
import { BedStrip } from '../src/ui/BedStrip.tsx';
import { ColumnHead, Empty, IconButton, Line, QuietAction, Sheet } from '../src/ui/kit.tsx';
import { sides, usePaint } from '../src/ui/theme.ts';
import { Stamp, Text, Title } from '../src/ui/type.tsx';
import { useToday } from '../src/useToday.ts';
import { dayWords } from '../src/words.ts';
import { t } from '../src/i18n/index.ts';

/** Crates are shown a page at a time; every one can be reached. */
const PAGE = 30;

/** One bed in one season: what it gave for each metre, by crop, and the crates that came off it. */
export default function BedScreen() {
  const p = usePaint();
  const inset = useSafeAreaInsets();
  const today = useToday();
  const { id = '', season: asked } = useLocalSearchParams<{ id?: string; season?: string }>();
  const { farm, settings } = useFarm();
  const { weight, length } = settings;
  const [shown, setShown] = useState(PAGE);
  const season = Number(asked) || seasonOf(today);
  const bed = farm.beds.find((b) => b.id === id);
  const strip = fieldStrips(farm, season).find((s) => s.bedId === id);
  if (!bed) return <Empty icon="area" title={t.bedGoneTitle} hint={t.bedGoneHint} />;

  const grams = strip?.grams ?? 0;
  // The bed as long as it was in the season shown.
  const lengthCm = strip?.lengthCm ?? bed.lengthCm;
  const byCrop = strip?.byCrop ?? [];
  const most = Math.max(1, ...byCrop.map((c) => c.grams));
  const picks = farm.picks
    .filter((x) => x.bedId === id && seasonOf(x.day) === season)
    .sort((a, b) => b.at - a.at);

  return (
    <ScrollView
      style={{ backgroundColor: p.paper }}
      contentContainerStyle={{
        ...sides(inset),
        paddingTop: 8,
        paddingBottom: inset.bottom + 24,
        gap: 20,
      }}
    >
      <Stack.Screen
        options={{
          title: String(season),
          headerRight: () => (
            <IconButton
              icon="edit"
              label={t.editBed}
              onPress={() => go({ pathname: '/entry', params: { kind: 'bed', id } })}
            />
          ),
        }}
      />
      <View style={{ gap: 8 }}>
        <Title color={p.ink}>{bed.name}</Title>
        <BedStrip length={1} fill={strip?.fill ?? 0} height={36} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', gap: 10 }}>
          <Stamp size={30} color={p.ink}>
            {formatPerLength(grams, lengthCm, weight, length)}
          </Stamp>
          <Text style={{ color: p.faded, fontSize: 16 }}>
            {t.fromLength(formatWeight(grams, weight), formatLength(lengthCm, length))}
          </Text>
        </View>
      </View>

      {byCrop.length === 0 ? (
        <Empty icon="leaf" title={t.nothingPickedTitle} hint={t.noCrateIn(season)} />
      ) : (
        <>
          <View style={{ gap: 10 }}>
            <ColumnHead>{t.byCrop}</ColumnHead>
            {byCrop.map((c) => {
              const name = farm.crops.find((x) => x.id === c.cropId)?.name ?? t.unknownCrop;
              return (
                <View
                  key={c.cropId}
                  accessible
                  accessibilityLabel={`${name}, ${formatWeight(c.grams, weight)}`}
                  style={{ gap: 4 }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                    <Text
                      numberOfLines={1}
                      style={{ flexShrink: 1, color: p.ink, fontSize: 17, fontWeight: '600' }}
                    >
                      {name}
                    </Text>
                    <Stamp size={16} color={p.ink}>
                      {formatWeight(c.grams, weight)}
                    </Stamp>
                  </View>
                  <View
                    style={{
                      height: 10,
                      width: `${Math.max(3, Math.round((c.grams / most) * 100))}%`,
                      backgroundColor: p.leaf,
                      borderRadius: 2,
                    }}
                  />
                </View>
              );
            })}
          </View>
          <View style={{ gap: 6 }}>
            <ColumnHead>
              {picks.length > shown ? t.cratesNewest(shown, picks.length) : t.crates}
            </ColumnHead>
            <Sheet>
              {picks.slice(0, shown).map((x, i, page) => {
                const crop = farm.crops.find((c) => c.id === x.cropId);
                const net = formatWeight(pickNet(x), weight);
                return (
                  <Line
                    key={x.id}
                    icon="tag"
                    title={crop?.name ?? t.unknownCrop}
                    note={`${dayWords(x.day, today)} · ${crop ? lotLabel(crop.code, x.day, today) : ''}`}
                    end={
                      <Stamp size={17} color={p.ink}>
                        {net}
                      </Stamp>
                    }
                    onPress={() => go({ pathname: '/lot', params: { crop: x.cropId, day: x.day } })}
                    spoken={t.openLotSpoken(
                      crop?.name ?? t.unknownCrop,
                      dayWords(x.day, today),
                      net,
                    )}
                    last={i === page.length - 1}
                  />
                );
              })}
            </Sheet>
            {picks.length > shown ? (
              <QuietAction
                label={t.showOlder}
                icon="chevronDown"
                spoken={t.showOlderSpoken(Math.min(PAGE, picks.length - shown))}
                onPress={() => setShown((n) => n + PAGE)}
              />
            ) : null}
          </View>
        </>
      )}
    </ScrollView>
  );
}
