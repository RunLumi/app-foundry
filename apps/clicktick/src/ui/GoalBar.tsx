import { View } from 'react-native';

/** A goal track: a thin bar that fills towards the goal. The number is always shown beside it, never colour alone. */
export function GoalBar({ progress, track, fill, height = 6 }: { progress: number; track: string; fill: string; height?: number }) {
  const p = Math.max(0, Math.min(1, progress));
  return (
    <View importantForAccessibility="no" accessibilityElementsHidden
      style={{ height, borderRadius: height / 2, backgroundColor: track, overflow: 'hidden', flexDirection: 'row', direction: 'ltr' }}>
      <View style={{ flex: p, backgroundColor: fill, borderRadius: height / 2 }} />
      <View style={{ flex: 1 - p }} />
    </View>
  );
}
