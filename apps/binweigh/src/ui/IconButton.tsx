import { Pressable } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { TARGET, useColors } from './tokens.ts';

type Props = Readonly<{ icon: IconName; label: string; onPress: () => void }>;

export function IconButton({ icon, label, onPress }: Props) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: TARGET,
        height: TARGET,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.5 : 1,
      })}
    >
      <Icon name={icon} size={24} color={colors.ink} />
    </Pressable>
  );
}
