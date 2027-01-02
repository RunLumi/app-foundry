import { View } from 'react-native';
import { t } from '../i18n';
import type { Ink } from '../theme';

/**
 * Principal and interest as one bar. Interest is ochre and hatched with diagonal stripes, so the two parts differ by
 * pattern as well as colour; the labels sit beside the bar. Width only, no animation.
 */
export function SplitBar({ ink, share }: { ink: Ink; share: number }) {
  const p = Math.round(share * 100);
  const stripes = Array.from({ length: 40 }, (_, i) => i);
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={t.splitSpoken(p, 100 - p)}
      style={{ height: 14, borderRadius: 7, overflow: 'hidden', flexDirection: 'row', backgroundColor: ink.interest, direction: 'ltr' }}>
      <View style={{ flex: share, backgroundColor: ink.principal }} />
      <View style={{ flex: 1 - share, overflow: 'hidden', flexDirection: 'row' }}>
        {stripes.map((i) => (
          <View key={i} style={{ width: 3, height: 28, marginLeft: 5, marginTop: -7, backgroundColor: ink.rail, opacity: 0.28, transform: [{ rotate: '35deg' }] }} />
        ))}
      </View>
    </View>
  );
}
