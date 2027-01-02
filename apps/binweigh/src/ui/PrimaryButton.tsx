import { Pressable } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { Say } from './Say.tsx';
import { RADIUS, SPACE, TARGET, useColors } from './tokens.ts';

type Props = Readonly<{
  label: string;
  icon: IconName;
  onPress: () => void;
  disabled?: boolean;
  /** Outline form for everything that is not the one main action. */
  plain?: boolean;
  accessibilityLabel?: string;
}>;

export function PrimaryButton({ label, icon, onPress, disabled, plain, ...rest }: Props) {
  const colors = useColors();
  const ink = plain ? colors.ink : colors.onAccent;
  const fill = plain ? 'transparent' : colors.accent;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rest.accessibilityLabel ?? label}
      accessibilityState={{ disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: TARGET + SPACE,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SPACE,
        padding: SPACE,
        borderRadius: RADIUS,
        borderWidth: 1,
        borderColor: plain ? colors.soft : colors.accent,
        backgroundColor: disabled ? 'transparent' : fill,
        opacity: pressed ? 0.75 : 1,
        ...(disabled ? { borderColor: colors.rule, borderStyle: 'dashed' as const } : null),
      })}
    >
      <Icon name={icon} size={22} color={disabled ? colors.soft : ink} />
      <Say style={{ color: disabled ? colors.soft : ink, fontWeight: '600' }}>{label}</Say>
    </Pressable>
  );
}
