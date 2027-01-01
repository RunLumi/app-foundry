import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTrack } from '@foundry/telemetry';
import { act } from '../src/act.ts';
import { MAX_COUNT, addPick, removePick, savePick } from '../src/domain/farm.ts';
import { harvestWeek, weekOf } from '../src/domain/days.ts';
import { firstCrate, lastBedFor, recentFirst } from '../src/domain/habits.ts';
import { pressKey } from '../src/domain/keypad.ts';
import type { Pick } from '../src/domain/types.ts';
import { MAX_GRAMS, formatWeight, keptWeight, netGrams, weightText } from '../src/domain/weight.ts';
import { saved } from '../src/haptics.ts';
import { newId } from '../src/ids.ts';
import { back, go } from '../src/nav.ts';
import { markAdded, markSaved, useFarm } from '../src/store.ts';
import { Keypad } from '../src/ui/Keypad.tsx';
import {
  ColumnHead,
  IconButton,
  MainAction,
  QuietAction,
  Stepper,
  TagRow,
} from '../src/ui/kit.tsx';
import { SavedBar } from '../src/ui/SavedBar.tsx';
import { CORNER, TARGET, sides, usePaint } from '../src/ui/theme.ts';
import { Glyph, Stamp, Text } from '../src/ui/type.tsx';
import { useToday } from '../src/useToday.ts';
import { dayWords } from '../src/words.ts';
import { t } from '../src/i18n/index.ts';

const LOOSE = '';

/**
 * The scale reading and its keys stay fixed above Save, so a number and one tap log a crate whatever the screen
 * size. What the crate is (crop, bed, container, day) sits above them: spread out for the first crate, then folded
 * to one line that opens again when something changes.
 */
export default function WeighScreen() {
  const p = usePaint();
  const inset = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const track = useTrack();
  const today = useToday();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { farm, settings, added } = useFarm();
  const unit = settings.weight;
  const editing = id ? farm.picks.find((x) => x.id === id) : undefined;

  // A crate being corrected keeps its own crop and bed on offer even if they were retired since.
  const crops = recentFirst(farm.crops, farm.picks, (x) => x.cropId, editing?.cropId);
  const beds = recentFirst(farm.beds, farm.picks, (x) => x.bedId, editing?.bedId);
  const containers = farm.containers.filter((c) => !c.retired || c.id === editing?.containerId);
  const start = firstCrate(farm);

  const [cropId, setCropId] = useState<string | null>(editing?.cropId ?? crops[0]?.id ?? null);
  const [bedId, setBedId] = useState<string | null>(
    editing?.bedId ?? (crops[0] ? lastBedFor(farm, crops[0].id) : null) ?? beds[0]?.id ?? null,
  );
  const [containerId, setContainerId] = useState<string>(
    editing ? (editing.containerId ?? LOOSE) : (start?.containerId ?? LOOSE),
  );
  const [count, setCount] = useState<number>(editing?.count ?? start?.count ?? 1);
  const [text, setText] = useState<string>(editing ? weightText(editing.grossG, unit) : '');
  // Null follows the calendar: a screen left open overnight weighs into the new day's lot.
  const [chosenDay, setChosenDay] = useState<string | null>(editing?.day ?? null);
  const day = chosenDay ?? today;
  // Which page of harvest days is on offer: 0 is the last seven days; a crate being corrected opens on its own page.
  const [weeksBack, setWeeksBack] = useState<number>(weekOf(today, editing?.day ?? today));
  const [folded, setFolded] = useState(false);

  // A crop, bed or container added from here is the one meant: it is chosen when the screen comes back.
  useEffect(() => {
    if (!added) return;
    if (added.kind === 'crop' && farm.crops.some((c) => c.id === added.id)) setCropId(added.id);
    if (added.kind === 'bed' && farm.beds.some((b) => b.id === added.id)) setBedId(added.id);
    if (added.kind === 'container' && farm.containers.some((c) => c.id === added.id)) {
      setContainerId(added.id);
      setCount(1);
    }
    markAdded(null);
  }, [added, farm]);
  useEffect(() => {
    if (cropId === null && crops[0]) setCropId(crops[0].id);
    if (bedId === null && beds[0]) setBedId(beds[0].id);
  }, [cropId, bedId, crops, beds]);

  const crop = crops.find((c) => c.id === cropId);
  const bed = beds.find((b) => b.id === bedId);
  const container = containers.find((c) => c.id === containerId);
  // A corrected crate keeps the weight its containers had when it was weighed, unless the container is changed.
  const tareG = container
    ? editing && editing.containerId === container.id
      ? editing.tareG
      : container.tareG
    : 0;
  const boxes = container ? Math.max(1, count) : 0;
  // Untouched text keeps the stored grams, so opening a crate in another unit and saving changes nothing.
  const grossG = keptWeight(text, unit, editing?.grossG ?? null);
  const netG = grossG === null ? 0 : netGrams(grossG, tareG, boxes);
  const tooHeavy = grossG === null ? text !== '' : grossG > MAX_GRAMS;
  const valid = crop !== undefined && bed !== undefined && grossG !== null && !tooHeavy && netG > 0;

  const chooseCrop = (next: string): void => {
    if (next === cropId) return;
    setCropId(next);
    // A new crate follows the crop to its usual bed. A correction changes only what was tapped.
    if (editing) return;
    const usual = lastBedFor(farm, next);
    if (usual) setBedId(usual);
  };

  const save = (): void => {
    if (!valid || grossG === null) return;
    const pick: Pick = {
      id: editing?.id ?? newId(),
      cropId: crop.id,
      bedId: bed.id,
      day,
      at: editing?.at ?? Date.now(),
      grossG,
      containerId: container?.id ?? null,
      count: boxes,
      tareG,
      // The bed as long as it was when weighed; a corrected crate that stays on its bed keeps what it had.
      bedCm: editing && editing.bedId === bed.id ? (editing.bedCm ?? bed.lengthCm) : bed.lengthCm,
    };
    if (!act((f) => (editing ? savePick(f, pick, t) : addPick(f, pick, t)))) return;
    saved();
    if (editing) {
      back();
      return;
    }
    track('feature_used', { feature: 'crate_weighed' });
    markSaved(pick.id);
    // The next crate is usually the same crop from the same bed: only the number is cleared.
    setText('');
    setFolded(true);
  };

  const remove = (): void => {
    if (!editing) return;
    Alert.alert(
      t.deleteCrateTitle,
      t.leavesLot(formatWeight(netGrams(editing.grossG, editing.tareG, editing.count), unit)),
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.delete,
          style: 'destructive',
          onPress: () => {
            if (act((f) => removePick(f, editing.id, t))) back();
          },
        },
      ],
    );
  };

  const days = harvestWeek(today, day, weeksBack);
  const short = height < 700;
  const packed = container ? `${boxes} × ${container.name}` : t.loose;
  const summary = `${crop?.name ?? t.noCrop} · ${bed?.name ?? t.noBed} · ${packed} · ${dayWords(day, today)}`;

  return (
    <View style={{ flex: 1, backgroundColor: p.paper }}>
      <Stack.Screen
        options={{
          title: editing ? t.correctCrate : t.titleWeigh,
          headerRight: editing
            ? () => (
                <IconButton icon="delete" label={t.deleteCrate} color={p.cull} onPress={remove} />
              )
            : undefined,
        }}
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ ...sides(inset), paddingTop: 8, paddingBottom: 12, gap: 12 }}
        keyboardShouldPersistTaps="handled"
      >
        {editing ? null : <SavedBar />}
        {folded ? (
          <Pressable
            onPress={() => setFolded(false)}
            accessibilityRole="button"
            accessibilityLabel={t.nextCrateSpoken(summary.split(' · ').join(', '))}
            style={({ pressed }) => ({
              minHeight: TARGET + 8,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderWidth: 1,
              borderColor: p.rule,
              borderRadius: CORNER,
              backgroundColor: pressed ? p.press : p.sheet,
            })}
          >
            <Glyph name="tag" size={18} color={p.soil} />
            <Text style={{ flex: 1, color: p.ink, fontSize: 16, fontWeight: '600' }}>
              {summary}
            </Text>
            <Glyph name="edit" size={18} color={p.ink} />
          </Pressable>
        ) : (
          <>
            <View style={{ gap: 6 }}>
              <ColumnHead>{t.crop}</ColumnHead>
              <TagRow
                name={t.crop}
                value={cropId}
                onChange={chooseCrop}
                choices={crops.map((c) => ({ value: c.id, label: c.name }))}
                trailing={
                  <IconButton
                    icon="add"
                    label={t.addCrop}
                    onPress={() => go({ pathname: '/entry', params: { kind: 'crop' } })}
                  />
                }
              />
            </View>
            <View style={{ gap: 6 }}>
              <ColumnHead>{t.bed}</ColumnHead>
              <TagRow
                name={t.bed}
                value={bedId}
                onChange={setBedId}
                choices={beds.map((b) => ({ value: b.id, label: b.name }))}
                trailing={
                  <IconButton
                    icon="add"
                    label={t.addBed}
                    onPress={() => go({ pathname: '/entry', params: { kind: 'bed' } })}
                  />
                }
              />
            </View>
            <View style={{ gap: 6 }}>
              <ColumnHead>{t.inColumn}</ColumnHead>
              <View
                style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}
              >
                <View style={{ flexShrink: 1 }}>
                  <TagRow
                    name={t.container}
                    value={containerId}
                    onChange={setContainerId}
                    choices={[
                      { value: LOOSE, label: t.loose, spoken: t.looseSpoken },
                      ...containers.map((c) => ({
                        value: c.id,
                        label: c.name,
                        spoken: t.containerEachSpoken(c.name, formatWeight(c.tareG, unit)),
                      })),
                    ]}
                    trailing={
                      <IconButton
                        icon="add"
                        label={t.addContainer}
                        onPress={() => go({ pathname: '/entry', params: { kind: 'container' } })}
                      />
                    }
                  />
                </View>
                {container ? (
                  <Stepper
                    name={t.containersStepper}
                    fewer={t.fewerContainers}
                    more={t.moreContainers}
                    value={boxes}
                    min={1}
                    max={MAX_COUNT}
                    onChange={setCount}
                  />
                ) : null}
              </View>
            </View>
            <View style={{ gap: 6 }}>
              <ColumnHead>{t.harvested}</ColumnHead>
              <TagRow
                name={t.harvestDay}
                value={day}
                onChange={(d) => setChosenDay(d === today && !editing ? null : d)}
                choices={days.map((d) => ({ value: d, label: dayWords(d, today) }))}
                trailing={
                  <>
                    <QuietAction
                      icon="chevronLeft"
                      label={t.earlier}
                      spoken={t.earlierSpoken}
                      onPress={() => setWeeksBack((w) => w + 1)}
                    />
                    {weeksBack > 0 ? (
                      <QuietAction
                        icon="chevronRight"
                        label={t.later}
                        spoken={t.laterSpoken}
                        onPress={() => setWeeksBack((w) => w - 1)}
                      />
                    ) : null}
                  </>
                }
              />
            </View>
          </>
        )}
      </ScrollView>

      <View
        style={{
          ...sides(inset),
          paddingTop: 8,
          paddingBottom: inset.bottom + 10,
          gap: 8,
          borderTopWidth: 1,
          borderColor: p.rule,
          backgroundColor: p.paper,
        }}
      >
        <View
          accessible
          accessibilityLiveRegion="polite"
          accessibilityLabel={
            text === ''
              ? t.scaleNothingSpoken(formatWeight(netG, unit))
              : t.scaleShowsSpoken(`${text} ${unit}`, formatWeight(netG, unit))
          }
          style={{
            backgroundColor: p.sheet,
            borderWidth: 1,
            borderColor: tooHeavy ? p.cull : p.rule,
            borderRadius: CORNER,
            paddingHorizontal: 14,
            paddingVertical: short ? 6 : 8,
            gap: 2,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
            <Text style={{ color: p.faded, fontSize: 14, paddingBottom: 8 }}>{t.scale}</Text>
            <Stamp
              size={short ? 36 : 46}
              color={text === '' ? p.faded : p.ink}
              numberOfLines={1}
              adjustsFontSizeToFit
              style={{ flex: 1, textAlign: 'right' }}
            >
              {text === '' ? '0' : text}
            </Stamp>
            <Stamp size={20} color={p.faded} style={{ paddingBottom: 6 }}>
              {unit}
            </Stamp>
          </View>
          <View
            style={{
              borderTopWidth: 1,
              borderColor: p.rule,
              paddingTop: 4,
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Text style={{ color: p.faded, fontSize: 15 }}>
              {container ? t.less(boxes, formatWeight(tareG, unit)) : t.nothingToTakeOff}
            </Text>
            <Text style={{ color: p.faded, fontSize: 15 }}>=</Text>
            <Stamp size={20} color={netG > 0 ? p.leaf : p.faded}>
              {formatWeight(netG, unit)}
            </Stamp>
            <Text style={{ color: p.faded, fontSize: 15 }}>{t.net}</Text>
          </View>
          {tooHeavy ? (
            <Text style={{ color: p.cull, fontSize: 15, fontWeight: '600' }}>
              {t.tooHeavy(formatWeight(MAX_GRAMS, unit))}
            </Text>
          ) : grossG !== null && grossG > 0 && netG === 0 ? (
            <Text style={{ color: p.cull, fontSize: 15, fontWeight: '600' }}>
              {t.containersTooHeavy}
            </Text>
          ) : null}
        </View>
        <Keypad onKey={(key) => setText((was) => pressKey(was, key))} keyHeight={short ? 48 : 54} />
        <MainAction
          label={editing ? t.save : t.saveCrate}
          icon="check"
          onPress={save}
          disabled={!valid}
        />
      </View>
    </View>
  );
}
