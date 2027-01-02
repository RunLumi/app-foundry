/** The signature chart: one stacked bar of the week's reasons, with symbol, word and share. */
import { useEffect, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import { Icon } from '@foundry/icons';
import type { ReasonTotal } from '../domain/ledger.ts';
import { REASON_INFO } from '../domain/reasons.ts';
import { Say } from './Say.tsx';
import { SPACE, useColors, useReducedMotion } from './tokens.ts';

function useGrow(): Animated.Value {
  const still = useReducedMotion();
  const [grow] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const run = Animated.timing(grow, {
      toValue: 1,
      duration: still ? 0 : 200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    });
    run.start();
    return () => run.stop();
  }, [grow, still]);
  return grow;
}

type Props = Readonly<{ rows: readonly ReasonTotal[]; small?: boolean }>;

export function BinBar({ rows, small }: Props) {
  const colors = useColors();
  const grow = useGrow();
  const spoken = rows.map((r) => `${REASON_INFO[r.reason].label} ${r.percent} percent`).join(', ');
  return (
    <View accessible accessibilityLabel={`Reasons: ${spoken}`} style={{ gap: SPACE }}>
      <Animated.View
        style={{
          flexDirection: 'row',
          gap: 2,
          height: small ? SPACE * 1.5 : SPACE * 4,
          transformOrigin: 'left',
          transform: [{ scaleX: grow }],
        }}
      >
        {rows.map((r) => (
          <View
            key={r.reason}
            style={{ flex: r.grams, backgroundColor: colors.reasons[r.reason] }}
          />
        ))}
      </Animated.View>
      {/* A legend in bar order: labels under narrow segments would clip at large text sizes. */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: SPACE * 2 }}>
        {rows.map((r) => (
          <View key={r.reason} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Icon name={REASON_INFO[r.reason].icon} size={16} color={colors.reasons[r.reason]} />
            <Say as="caption">{`${REASON_INFO[r.reason].label} ${r.percent}%`}</Say>
          </View>
        ))}
      </View>
    </View>
  );
}
