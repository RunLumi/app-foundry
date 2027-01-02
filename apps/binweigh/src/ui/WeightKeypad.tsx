import { Pressable, View } from 'react-native';
import { Icon } from '@foundry/icons';
import type { Unit } from '../domain/types.ts';
import { formatWeight, weightProblem } from '../domain/units.ts';
import { Chip } from './Chip.tsx';
import { Choice } from './Choice.tsx';
import { Say } from './Say.tsx';
import { pressKey } from './typing.ts';
import { RADIUS, SPACE, TARGET, useColors } from './tokens.ts';

const PRESETS = [100, 250, 500, 1000] as const;
const ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['.', '0', 'erase'],
] as const;

type Props = Readonly<{
  unit: Unit;
  typed: string;
  grams: number | null;
  onType: (typed: string) => void;
  onPreset: (grams: number) => void;
  onUnit: (unit: Unit) => void;
}>;

function Key({ value, onPress }: Readonly<{ value: string; onPress: () => void }>) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="keyboardkey"
      accessibilityLabel={
        value === 'erase' ? 'Delete digit' : value === '.' ? 'Decimal point' : value
      }
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: TARGET,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: RADIUS,
        borderWidth: 1,
        borderColor: colors.rule,
        backgroundColor: pressed ? colors.rule : colors.raised,
      })}
    >
      {value === 'erase' ? (
        <Icon name="erase" size={24} color={colors.ink} />
      ) : (
        <Say as="title">{value}</Say>
      )}
    </Pressable>
  );
}

export function WeightKeypad({ unit, typed, grams, onType, onPreset, onUnit }: Props) {
  const shown = typed ? `${typed} ${unit}` : grams ? formatWeight(grams, unit) : `0 ${unit}`;
  const problem = weightProblem(typed, unit);
  return (
    <View style={{ gap: SPACE }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACE }}>
        <Say as="title" accessibilityLiveRegion="polite" style={{ flex: 1 }}>
          {shown}
        </Say>
        <Choice
          label="Weight unit"
          options={[
            { value: 'g', label: 'g' },
            { value: 'oz', label: 'oz' },
          ]}
          value={unit}
          onChange={onUnit}
        />
      </View>
      {problem ? (
        <Say tone="accent" accessibilityLiveRegion="polite">
          {problem}
        </Say>
      ) : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACE }}>
        {PRESETS.map((preset) => (
          <Chip
            key={preset}
            label={preset < 1000 ? `${preset} g` : '1 kg'}
            selected={!typed && grams === preset}
            onPress={() => onPreset(preset)}
          />
        ))}
      </View>
      {ROWS.map((row) => (
        <View key={row.join('')} style={{ flexDirection: 'row', gap: SPACE }}>
          {row.map((key) => (
            <Key key={key} value={key} onPress={() => onType(pressKey(typed, key))} />
          ))}
        </View>
      ))}
    </View>
  );
}
