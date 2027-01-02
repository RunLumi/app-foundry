import { Text, View, useWindowDimensions } from 'react-native';
import { Icon } from '@foundry/icons';
import { natural, parseNotation, placeOf, prettyNotation, rangeOf } from '../core/dice';
import type { Roll } from '../core/types';
import { dec, num, signed, t } from '../i18n';
import { numberText, type Ink } from '../theme';
import { Die } from './Die';

/** Dice drawn one by one up to this many; past it the well shows the faces as a compact line to stay fast. */
const DRAWN = 24;

function Range({ ink, roll }: { ink: Ink; roll: Roll }) {
  const p = parseNotation(roll.notation);
  if (!p.ok) return null;
  const r = rangeOf(p.formula);
  const place = placeOf(roll.total, r);
  return (
    <View style={{ gap: 6, alignSelf: 'stretch' }} accessible accessibilityLabel={t.rangeLine(num(r.min), num(r.max), r.mean === null ? null : dec(r.mean))}>
      <View style={{ height: 6, borderRadius: 3, backgroundColor: ink.trayRule, flexDirection: 'row', direction: 'ltr' }}>
        <View style={{ position: 'absolute', left: `${place * 100}%`, top: -4, width: 14, height: 14, marginLeft: -7, borderRadius: 7, backgroundColor: ink.bone }} />
      </View>
      <Text style={[numberText, { color: ink.onTrayMuted, fontSize: 13, textAlign: 'center' }]}>
        {t.rangeLine(num(r.min), num(r.max), r.mean === null ? null : dec(r.mean))}
      </Text>
    </View>
  );
}

/**
 * The tray well: the last roll's total as the screen's visual anchor, its status (natural 20 / natural 1 with symbol
 * and word), every die with dropped ones outlined, and where the total landed in the formula's range.
 */
export function RollWell({ ink, roll }: { ink: Ink; roll: Roll | null }) {
  const { width } = useWindowDimensions();
  const inner = Math.min(width, 720) - 32 - 32;
  if (roll === null) {
    return (
      <View style={{ backgroundColor: ink.tray, borderRadius: 28, padding: 24, minHeight: 220, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        <Icon name="dice" size={56} color={ink.onTray} />
        <Text style={{ color: ink.onTray, fontSize: 22, fontWeight: '700' }}>{t.lastRollHint}</Text>
      </View>
    );
  }
  const nat = natural(roll.groups);
  const dice = roll.groups.flatMap((g, gi) => g.faces.map((face, i) => ({ face, sides: g.sides, kept: g.kept[i] ?? true, key: `${gi}-${i}`, minus: g.sign === -1 })));
  const count = dice.length;
  const size = Math.max(40, Math.min(72, Math.floor((inner - 8 * 5) / Math.min(6, Math.max(count, 3)))));
  const spoken = [
    t.resultSpoken(num(roll.total), roll.label === null ? prettyNotation(roll.notation) : `${roll.label}, ${prettyNotation(roll.notation)}`),
    nat === 'crit' ? t.crit : nat === 'fumble' ? t.fumble : '',
    dice.slice(0, DRAWN).map((d) => t.faceSpoken(num(d.face), d.kept)).join(', '),
  ].filter(Boolean).join(' ');
  return (
    <View style={{ backgroundColor: ink.tray, borderRadius: 28, padding: 16, paddingTop: 20, gap: 14, alignItems: 'center' }}>
      <View accessible accessibilityRole="summary" accessibilityLiveRegion="polite" accessibilityLabel={spoken} style={{ alignItems: 'center', gap: 4 }}>
        {roll.label !== null ? <Text numberOfLines={1} style={{ color: ink.onTrayMuted, fontSize: 15, fontWeight: '600' }}>{roll.label}</Text> : null}
        <Text adjustsFontSizeToFit numberOfLines={1} style={[numberText, { color: ink.onTray, fontSize: 88, lineHeight: 96, fontWeight: '800' }]}>{num(roll.total)}</Text>
        {nat !== null ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 14, borderWidth: 1, borderColor: nat === 'crit' ? ink.crit : ink.fumble }}>
            <Icon name={nat === 'crit' ? 'markStar' : 'warning'} size={16} color={nat === 'crit' ? ink.crit : ink.fumble} />
            <Text style={{ color: nat === 'crit' ? ink.crit : ink.fumble, fontSize: 15, fontWeight: '700' }}>{nat === 'crit' ? t.crit : t.fumble}</Text>
          </View>
        ) : null}
      </View>
      <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, direction: 'ltr' }}>
        {dice.slice(0, DRAWN).map((d, i) => (
          <View key={d.key} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 2 }}>
            {d.minus ? <Text style={{ color: ink.onTray, fontSize: 20, fontWeight: '700', marginTop: size * 0.3 }}>{'\u2212'}</Text> : null}
            <Die ink={ink} face={d.face} sides={d.sides} kept={d.kept} rollId={roll.id} index={i} size={size}
              ring={nat !== null && d.sides === 20 && d.kept ? nat : null} droppedLabel={t.dropped} />
          </View>
        ))}
        {count > DRAWN ? (
          <Text style={[numberText, { color: ink.onTrayMuted, fontSize: 15, alignSelf: 'center' }]}>
            {dice.slice(DRAWN).map((d) => (d.kept ? String(d.face) : `(${d.face})`)).join(' ')}
          </Text>
        ) : null}
        {roll.flat !== 0 ? (
          <View style={{ height: size, justifyContent: 'center', paddingHorizontal: 4 }}>
            <Text style={[numberText, { color: ink.onTray, fontSize: 24, fontWeight: '700' }]}>{signed(roll.flat)}</Text>
          </View>
        ) : null}
      </View>
      <Text style={[numberText, { color: ink.onTray, fontSize: 17, fontWeight: '600' }]} importantForAccessibility="no" accessibilityElementsHidden>
        {prettyNotation(roll.notation)}
      </Text>
      <Range ink={ink} roll={roll} />
    </View>
  );
}
