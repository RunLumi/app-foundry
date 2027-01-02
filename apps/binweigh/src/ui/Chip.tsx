import { Pressable } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { Say } from './Say.tsx';
import { RADIUS, SPACE, TARGET, useColors } from './tokens.ts';

type Props = Readonly<{
  label: string;
  icon?: IconName;
  iconColor?: string;
  selected?: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
}>;

/** A rectangular chip. Selected chips are inked, so colour is never the only sign. */
export function Chip({ label, icon, iconColor, selected, onPress, accessibilityLabel }: Props) {
  const colors = useColors();
  const ink = selected ? colors.paper : colors.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected: Boolean(selected) }}
      onPress={onPress}
      style={{
        minHeight: TARGET,
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACE,
        paddingHorizontal: SPACE * 1.5,
        borderRadius: RADIUS,
        borderWidth: 1,
        borderColor: selected ? colors.ink : colors.rule,
        backgroundColor: selected ? colors.ink : colors.raised,
      }}
    >
      {icon ? <Icon name={icon} size={20} color={selected ? ink : (iconColor ?? ink)} /> : null}
      <Say style={{ color: ink }}>{label}</Say>
    </Pressable>
  );
}
