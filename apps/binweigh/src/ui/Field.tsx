import { TextInput, View, type TextInputProps } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { RADIUS, SPACE, TARGET, TYPE, useColors } from './tokens.ts';

type Props = TextInputProps & Readonly<{ icon: IconName; label: string }>;

export function Field({ icon, label, ...rest }: Props) {
  const colors = useColors();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACE,
        paddingHorizontal: SPACE * 1.5,
        borderWidth: 1,
        borderColor: colors.soft,
        borderRadius: RADIUS,
        backgroundColor: colors.raised,
      }}
    >
      <Icon name={icon} size={20} color={colors.soft} />
      <TextInput
        accessibilityLabel={label}
        placeholder={label}
        placeholderTextColor={colors.soft}
        style={[TYPE.body, { flex: 1, minHeight: TARGET, color: colors.ink }]}
        {...rest}
      />
    </View>
  );
}
