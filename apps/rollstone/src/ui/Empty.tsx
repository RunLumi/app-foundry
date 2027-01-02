import { Text, View } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import type { Ink } from '../theme';

/** Designed empty state: a large symbol, a one-line title, a one-line hint and (optionally) one action. */
export function Empty({ ink, icon, title, hint, children }: { ink: Ink; icon: IconName; title: string; hint: string; children?: React.ReactNode }) {
  return (
    <View style={{ alignItems: 'center', gap: 12, paddingVertical: 48, paddingHorizontal: 24 }}>
      <View style={{ width: 96, height: 96, borderRadius: 28, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.rule,
        alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={48} color={ink.ink} />
      </View>
      <Text accessibilityRole="header" style={{ color: ink.ink, fontSize: 22, fontWeight: '700', textAlign: 'center' }}>{title}</Text>
      <Text style={{ color: ink.muted, fontSize: 16, textAlign: 'center' }}>{hint}</Text>
      {children}
    </View>
  );
}
