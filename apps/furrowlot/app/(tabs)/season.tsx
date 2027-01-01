import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { seasonOf } from '../../src/domain/dates.ts';
import { seasonTotals, seasonsOf } from '../../src/domain/season.ts';
import { OUTLET_KINDS } from '../../src/domain/types.ts';
import { formatWeight, weightText } from '../../src/domain/weight.ts';
import { go } from '../../src/nav.ts';
import { useFarm } from '../../src/store.ts';
import { ColumnHead, Empty, Mark, QuietAction, TagRow } from '../../src/ui/kit.tsx';
import { Records } from '../../src/ui/Records.tsx';
import { sides, usePaint } from '../../src/ui/theme.ts';
import { Glyph, Stamp, Text, Title } from '../../src/ui/type.tsx';
import { useToday } from '../../src/useToday.ts';
import { KINDS, percent } from '../../src/words.ts';
import { t } from '../../src/i18n/index.ts';

/** The season so far: what came off the field, by crop, and where it ended up. */
export default function SeasonScreen() {
  const p = usePaint();
  const inset = useSafeAreaInsets();
  const today = useToday();
  const { farm, settings } = useFarm();
  const unit = settings.weight;
  const current = seasonOf(today);
  const seasons = seasonsOf(farm, current);
  const [chosen, setChosen] = useState<number>(current);
  const season = seasons.includes(chosen) ? chosen : current;
  const totals = seasonTotals(farm, season);
  const most = Math.max(1, ...totals.byCrop.map((c) => c.grams));

  return (
    <ScrollView
      style={{ backgroundColor: p.paper }}
      contentContainerStyle={{
        paddingTop: inset.top + 8,
        paddingBottom: 28,
        ...sides(inset),
        gap: 20,
      }}
    >
      <Title color={p.ink}>{t.seasonTitle(season)}</Title>
      {seasons.length > 1 ? (
        <TagRow
          name={t.season}
          value={season}
          onChange={setChosen}
          choices={seasons.map((s) => ({ value: s, label: String(s) }))}
        />
      ) : null}
      {totals.harvestedG === 0 ? (
        <Empty icon="chart" title={t.nothingWeighedTitle} hint={t.nothingWeighedHint} />
      ) : (
        <>
          <View
            accessible
            accessibilityLabel={t.harvestedSpoken(
              formatWeight(totals.harvestedG, unit),
              totals.days,
            )}
            style={{ borderBottomWidth: 2, borderColor: p.ink, paddingBottom: 12 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
              <Stamp
                size={52}
                color={p.ink}
                numberOfLines={1}
                adjustsFontSizeToFit
                style={{ flexShrink: 1 }}
              >
                {weightText(totals.harvestedG, unit)}
              </Stamp>
              <Stamp size={22} color={p.faded} style={{ paddingBottom: 8 }}>
                {unit}
              </Stamp>
            </View>
            <Text style={{ color: p.faded, fontSize: 16 }}>{t.netHarvestDays(totals.days)}</Text>
          </View>

          <View style={{ gap: 12 }}>
            <ColumnHead>{t.byCrop}</ColumnHead>
            {totals.byCrop.map((c) => {
              const name = farm.crops.find((x) => x.id === c.cropId)?.name ?? t.unknownCrop;
              return (
                <View
                  key={c.cropId}
                  accessible
                  accessibilityLabel={`${name}, ${formatWeight(c.grams, unit)}`}
                  style={{ gap: 4 }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                    <View
                      style={{ flexDirection: 'row', gap: 8, alignItems: 'center', flexShrink: 1 }}
                    >
                      <Glyph name="leaf" size={16} color={p.soil} />
                      <Text
                        numberOfLines={1}
                        style={{ flexShrink: 1, color: p.ink, fontSize: 17, fontWeight: '600' }}
                      >
                        {name}
                      </Text>
                    </View>
                    <Stamp size={16} color={p.ink}>
                      {formatWeight(c.grams, unit)}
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

          <View style={{ gap: 4 }}>
            <ColumnHead>{t.whereItWent}</ColumnHead>
            {OUTLET_KINDS.map((kind) => {
              const grams = totals.byKind[kind];
              const share = totals.harvestedG > 0 ? grams / totals.harvestedG : 0;
              return (
                <View
                  key={kind}
                  accessible
                  accessibilityLabel={`${KINDS[kind].label}, ${formatWeight(grams, unit)}, ${percent(share)}`}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 10,
                    minHeight: 44,
                    borderBottomWidth: 1,
                    borderColor: p.rule,
                  }}
                >
                  <Glyph
                    name={KINDS[kind].icon}
                    size={18}
                    color={kind === 'culled' ? p.cull : p.soil}
                  />
                  <Text style={{ flex: 1, color: p.ink, fontSize: 17 }}>{KINDS[kind].label}</Text>
                  <Text style={{ color: p.faded, fontSize: 15, fontVariant: ['tabular-nums'] }}>
                    {percent(share)}
                  </Text>
                  <Stamp size={16} color={p.ink} style={{ minWidth: 92, textAlign: 'right' }}>
                    {formatWeight(grams, unit)}
                  </Stamp>
                </View>
              );
            })}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingTop: 10 }}>
              {totals.unsentG > 0 ? (
                <Mark tone="tag" icon="clock">
                  {t.notSentWeight(formatWeight(totals.unsentG, unit))}
                </Mark>
              ) : (
                <Mark tone="leaf" icon="done">
                  {t.everythingSent}
                </Mark>
              )}
              {totals.byKind.culled > 0 ? (
                <Mark tone="cull" icon="refuse">
                  {t.culledShare(percent(totals.culledShare))}
                </Mark>
              ) : null}
            </View>
          </View>
          <QuietAction
            label={t.allLots}
            icon="search"
            spoken={t.allLotsSpoken}
            onPress={() => go('/lots')}
          />
        </>
      )}
      <Records />
    </ScrollView>
  );
}
