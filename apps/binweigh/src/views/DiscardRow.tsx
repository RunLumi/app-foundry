/** One logged discard, on Today and on Week. */
import { Pressable } from 'react-native';
import { removeDiscard } from '../domain/ledger.ts';
import { costLabel } from '../domain/money.ts';
import { REASON_INFO } from '../domain/reasons.ts';
import type { Discard, Ledger } from '../domain/types.ts';
import { formatWeight } from '../domain/units.ts';
import { commit } from '../state/store.ts';
import { clockTime } from '../ui/dates.ts';
import { confirmDestructive, failed } from '../ui/dialogs.ts';
import { IconButton } from '../ui/IconButton.tsx';
import { LedgerRow } from '../ui/LedgerRow.tsx';
import { useColors } from '../ui/tokens.ts';

function remove(id: string): void {
  const error = commit((l) => removeDiscard(l, id));
  if (error) failed('Not deleted', error, () => remove(id));
}

type Props = Readonly<{
  ledger: Ledger;
  discard: Discard;
  /** The whole row asks to delete. Without it, the row has its own delete button. */
  pressable?: boolean;
}>;

export function DiscardRow({ ledger, discard, pressable }: Props) {
  const colors = useColors();
  const name = ledger.items.find((i) => i.id === discard.itemId)?.name ?? '';
  const { label, icon } = REASON_INFO[discard.reason];
  const weight = formatWeight(discard.grams, ledger.settings.unit);
  const cost = costLabel(discard.costMinor, ledger.settings.currency);
  const time = clockTime(discard.at);
  const ask = () =>
    confirmDestructive('Delete discard?', `${name}, ${weight}`, 'Delete', () => remove(discard.id));
  const row = (
    <LedgerRow
      icon={icon}
      iconColor={colors.reasons[discard.reason]}
      title={name}
      detail={`${label} · ${time}`}
      value={weight}
      subvalue={cost}
    >
      {pressable ? null : (
        <IconButton icon="delete" label={`Delete ${name}, ${weight}`} onPress={ask} />
      )}
    </LedgerRow>
  );
  if (!pressable) return row;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${time}, ${name}, ${weight}, ${label}, ${cost}`}
      accessibilityHint="Asks before deleting"
      onPress={ask}
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}
    >
      {row}
    </Pressable>
  );
}
