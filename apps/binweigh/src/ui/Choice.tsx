import { Pressable, View } from 'react-native';
import { Say } from './Say.tsx';
import { RADIUS, SPACE, TARGET, useColors } from './tokens.ts';

type Props<T> = Readonly<{
  label: string;
  options: readonly Readonly<{ value: T; label: string }>[];
  value: T;
  onChange: (value: T) => void;
}>;

/** A segmented control. The selected segment is filled with the accent. */
export function Choice<T extends string | number>({ label, options, value, onChange }: Props<T>) {
  const colors = useColors();
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACE / 2 }}
    >
      {options.map((option) => {
        const on = option.value === value;
        return (
          <Pressable
            key={String(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            onPress={() => onChange(option.value)}
            style={{
              flexGrow: 1,
              minHeight: TARGET,
              minWidth: TARGET + SPACE,
              paddingHorizontal: SPACE,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: RADIUS,
              borderWidth: 1,
              borderColor: on ? colors.accent : colors.rule,
              backgroundColor: on ? colors.accent : colors.raised,
            }}
          >
            <Say style={on ? { color: colors.onAccent, fontWeight: '600' } : null}>
              {option.label}
            </Say>
          </Pressable>
        );
      })}
    </View>
  );
}
