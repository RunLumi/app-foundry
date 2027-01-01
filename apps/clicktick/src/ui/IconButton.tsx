import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';

interface Props {
  icon: IconName;
  /** Spoken name; the button has no visible text. */
  label: string;
  onPress: () => void;
  color: string;
  pressed: string;
  disabled?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

/** A 48 × 48 icon-only button with a spoken label and a pressed tint. Disabled buttons fade and say so. */
export function IconButton({ icon, label, onPress, color, pressed, disabled, size = 24, style }: Props) {
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }} hitSlop={4}
      style={({ pressed: down }) => [{ width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center',
        backgroundColor: down ? pressed : 'transparent', opacity: disabled ? 0.35 : 1 }, style]}>
      <Icon name={icon} size={size} color={color} />
    </Pressable>
  );
}
