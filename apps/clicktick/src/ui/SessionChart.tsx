import { Text, View } from 'react-native';
import { Icon } from '@foundry/icons';
import type { Chart } from '../core/chart';
import { num } from '../i18n';
import { moreText } from '../i18n/extra';
import { numberText, type Ink } from '../theme';

const BAR_AREA = 96;

/** Bars of the last sessions, newest on the right, with the best and average count under them. */
export function SessionChart({ ink, chart, face }: { ink: Ink; chart: Chart; face: string }) {
  const last = chart.bars.length - 1;
  return (
    <View accessible accessibilityRole="image"
      accessibilityLabel={moreText.chartSpoken(chart.bars.length, num(chart.best), num(chart.average))}
      style={{ marginHorizontal: 16, marginBottom: 12, padding: 16, borderRadius: 20, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.rule, gap: 12 }}>
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden
        style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: BAR_AREA, direction: 'ltr' }}>
        {chart.bars.map((bar, i) => {
          const isZero = bar.ratio === 0;
          return (
            <View key={bar.id}
              style={{
                flex: 1,
                borderRadius: 6,
                height: Math.max(2, Math.round(bar.ratio * BAR_AREA)),
                backgroundColor: isZero ? ink.rule : face,
                opacity: i === last || isZero ? 1 : 0.55,
              }} />
          );
        })}
      </View>
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden
        style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icon name="chart" size={16} color={ink.muted} />
          <Text style={{ color: ink.ink, fontSize: 15, fontWeight: '600', ...numberText }}>{moreText.best(num(chart.best))}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icon name="trend" size={16} color={ink.muted} />
          <Text style={{ color: ink.ink, fontSize: 15, fontWeight: '600', ...numberText }}>{moreText.average(num(chart.average))}</Text>
        </View>
      </View>
    </View>
  );
}
