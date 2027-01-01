import { Pressable, Text } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import type { Ink } from '../theme';

/** The one dominant action of a screen: symbol plus one to three words. */
export function PrimaryButton({ ink, icon, label, onPress }: { ink: Ink; icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}
      style={({ pressed }) => ({ minHeight: 52, paddingHorizontal: 22, borderRadius: 26, flexDirection: 'row', alignItems: 'center',
        justifyContent: 'center', gap: 10, backgroundColor: ink.accent, opacity: pressed ? 0.8 : 1 })}>
      <Icon name={icon} size={22} color={ink.onAccent} />
      <Text style={{ color: ink.onAccent, fontSize: 17, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );
}
