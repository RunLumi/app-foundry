import { en } from '../i18n/locales/en.ts';
import type { ItemKind, Strings } from '../i18n/types.ts';
import { isDay, seasonOf } from './dates.ts';
import { lotKey, pickNet } from './lots.ts';
import {
  OUTLET_KINDS,
  type Bed,
  type Container,
  type Crop,
  type Dispatch,
  type Farm,
  type Outlet,
  type Pick,
} from './types.ts';
import { MAX_CM, MAX_GRAMS, MIN_CM } from './weight.ts';

export const EMPTY_FARM: Farm = {
  beds: [],
  crops: [],
  containers: [],
  outlets: [],
  picks: [],
  dispatches: [],
};

export const MAX_NAME = 40;
export const MAX_COUNT = 99;
export const MAX_TARE = 50_000;
/** A lot is many scale readings; what is sent from it in one go can be all of them. */
export const MAX_LOT_GRAMS = MAX_GRAMS * 1000;
export const LIMITS = {
  beds: 300,
  crops: 300,
  containers: 40,
  outlets: 100,
  picks: 60_000,
  dispatches: 60_000,
} as const;
export const CODE = /^[A-Z0-9]{3}$/;

function need(ok: boolean, message: string): asserts ok {
  if (!ok) throw new RangeError(message);
}
const whole = (n: unknown, min: number, max: number): n is number =>
  typeof n === 'number' && Number.isInteger(n) && n >= min && n <= max;
const same = (a: string, b: string): boolean => a.trim().toLowerCase() === b.trim().toLowerCase();

interface Named {
  readonly id: string;
  readonly name: string;
  readonly retired: boolean;
}
function checkName<T extends Named>(list: readonly T[], item: T, what: ItemKind, s: Strings): void {
  need(item.id !== '', s.item[what].noId);
  need(item.name.trim() !== '', s.item[what].needName);
  need(item.name.length <= MAX_NAME, s.nameTooLong(MAX_NAME));
  need(
    !list.some((o) => o.id !== item.id && !o.retired && same(o.name, item.name)),
    s.item[what].nameTaken(item.name.trim()),
  );
}
/** Adds the item, or replaces the one with its id, keeping its place in the list. */
function put<T extends Named>(
  list: readonly T[],
  item: T,
  max: number,
  what: ItemKind,
  s: Strings,
): readonly T[] {
  const clean = { ...item, name: item.name.trim() };
  if (list.some((o) => o.id === item.id)) return list.map((o) => (o.id === item.id ? clean : o));
  need(list.length < max, s.item[what].tooMany(max));
  return [...list, clean];
}
/** Something in the records is kept and retired; anything else is removed. */
function drop<T extends Named>(list: readonly T[], id: string, used: boolean): readonly T[] {
  return used
    ? list.map((o) => (o.id === id ? { ...o, retired: true } : o))
    : list.filter((o) => o.id !== id);
}

/**
 * `today` matters when a bed already in the records changes length: crates of the current season take the new
 * length (it is a correction, or the bed as it now is), crates of earlier seasons keep the one they were
 * weighed against.
 */
export function saveBed(farm: Farm, bed: Bed, today?: string, s: Strings = en): Farm {
  checkName(farm.beds, bed, 'bed', s);
  need(whole(bed.lengthCm, MIN_CM, MAX_CM), s.needBedLength);
  const before = farm.beds.find((b) => b.id === bed.id);
  const beds = put(farm.beds, bed, LIMITS.beds, 'bed', s);
  if (!before || before.lengthCm === bed.lengthCm) return { ...farm, beds };
  const season = today === undefined ? null : seasonOf(today);
  const picks = farm.picks.map((p) =>
    p.bedId !== bed.id
      ? p
      : { ...p, bedCm: seasonOf(p.day) === season ? bed.lengthCm : (p.bedCm ?? before.lengthCm) },
  );
  return { ...farm, beds, picks };
}
export function saveCrop(farm: Farm, crop: Crop, s: Strings = en): Farm {
  checkName(farm.crops, crop, 'crop', s);
  need(CODE.test(crop.code), s.codeShape);
  // Retired crops keep their code, so an old crate label never matches a new crop.
  const holder = farm.crops.find((c) => c.id !== crop.id && c.code === crop.code);
  need(
    holder === undefined,
    holder?.retired
      ? s.codeOfDeletedCrop(crop.code, holder.name)
      : s.codeInUse(crop.code, holder?.name ?? s.anotherCrop),
  );
  const before = farm.crops.find((c) => c.id === crop.id);
  // The code is written on crates already in the cooler.
  need(
    !before || before.code === crop.code || !farm.picks.some((p) => p.cropId === crop.id),
    s.codeStays(before?.code ?? ''),
  );
  return { ...farm, crops: put(farm.crops, crop, LIMITS.crops, 'crop', s) };
}
export function saveContainer(farm: Farm, container: Container, s: Strings = en): Farm {
  checkName(farm.containers, container, 'container', s);
  need(whole(container.tareG, 0, MAX_TARE), s.needContainerWeight);
  const containers = put(farm.containers, container, LIMITS.containers, 'container', s);
  return { ...farm, containers };
}
/** Like a bed's length: a changed kind applies to lots of the current season, earlier ones keep theirs. */
export function saveOutlet(farm: Farm, outlet: Outlet, today?: string, s: Strings = en): Farm {
  checkName(farm.outlets, outlet, 'outlet', s);
  need(OUTLET_KINDS.includes(outlet.kind), s.needKind);
  const before = farm.outlets.find((o) => o.id === outlet.id);
  const outlets = put(farm.outlets, outlet, LIMITS.outlets, 'outlet', s);
  if (!before || before.kind === outlet.kind) return { ...farm, outlets };
  const season = today === undefined ? null : seasonOf(today);
  const dispatches = farm.dispatches.map((d) =>
    d.outletId !== outlet.id
      ? d
      : { ...d, kind: seasonOf(d.day) === season ? outlet.kind : (d.kind ?? before.kind) },
  );
  return { ...farm, outlets, dispatches };
}

export const bedUsed = (farm: Farm, id: string): boolean => farm.picks.some((p) => p.bedId === id);
export const cropUsed = (farm: Farm, id: string): boolean =>
  farm.picks.some((p) => p.cropId === id);
export const containerUsed = (farm: Farm, id: string): boolean =>
  farm.picks.some((p) => p.containerId === id);
export const outletUsed = (farm: Farm, id: string): boolean =>
  farm.dispatches.some((d) => d.outletId === id);

export const removeBed = (farm: Farm, id: string): Farm => ({
  ...farm,
  beds: drop(farm.beds, id, bedUsed(farm, id)),
});
export const removeCrop = (farm: Farm, id: string): Farm => ({
  ...farm,
  crops: drop(farm.crops, id, cropUsed(farm, id)),
});
export const removeContainer = (farm: Farm, id: string): Farm => ({
  ...farm,
  containers: drop(farm.containers, id, containerUsed(farm, id)),
});
export const removeOutlet = (farm: Farm, id: string): Farm => ({
  ...farm,
  outlets: drop(farm.outlets, id, outletUsed(farm, id)),
});

/** Brings a retired item back into use. Refused while something in use has taken its name. */
function revive<T extends Named>(
  list: readonly T[],
  id: string,
  what: ItemKind,
  s: Strings,
): readonly T[] {
  const item = list.find((o) => o.id === id);
  need(item !== undefined, s.item[what].gone);
  checkName(list, { ...item, retired: false }, what, s);
  return list.map((o) => (o.id === id ? { ...o, retired: false } : o));
}
export const restoreBed = (farm: Farm, id: string, s: Strings = en): Farm => ({
  ...farm,
  beds: revive(farm.beds, id, 'bed', s),
});
export const restoreCrop = (farm: Farm, id: string, s: Strings = en): Farm => ({
  ...farm,
  crops: revive(farm.crops, id, 'crop', s),
});
export const restoreContainer = (farm: Farm, id: string, s: Strings = en): Farm => ({
  ...farm,
  containers: revive(farm.containers, id, 'container', s),
});
export const restoreOutlet = (farm: Farm, id: string, s: Strings = en): Farm => ({
  ...farm,
  outlets: revive(farm.outlets, id, 'outlet', s),
});

/** Letters and digits of a name, without accents, in capitals. */
const plain = (name: string): string =>
  name
    .normalize('NFD')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');

/** A code for a new crop: the start of its name, or the nearest thing not yet taken. */
export function suggestCode(name: string, taken: readonly string[]): string {
  const letters = plain(name).padEnd(3, 'X');
  const free = (code: string): boolean => CODE.test(code) && !taken.includes(code);
  const first = letters.slice(0, 3);
  if (free(first)) return first;
  for (let i = 1; i < letters.length; i += 1) {
    for (let j = i + 1; j < letters.length; j += 1) {
      const code = `${letters[0]}${letters[i]}${letters[j]}`;
      if (free(code)) return code;
    }
  }
  for (let n = 2; n <= 99; n += 1) {
    const code = n < 10 ? `${letters.slice(0, 2)}${n}` : `${letters[0]}${n}`;
    if (free(code)) return code;
  }
  return first;
}

/** Throws unless every lot still holds at least what was sent from it. */
function checkLots(farm: Farm, keys: readonly string[], short: string): void {
  for (const key of new Set(keys)) {
    const net = farm.picks.reduce(
      (sum, p) => (lotKey(p.cropId, p.day) === key ? sum + pickNet(p) : sum),
      0,
    );
    const sent = farm.dispatches.reduce(
      (sum, d) => (lotKey(d.cropId, d.day) === key ? sum + d.grams : sum),
      0,
    );
    need(sent <= net, short);
  }
}

function checkPick(farm: Farm, pick: Pick, before: Pick | null, s: Strings): void {
  need(pick.id !== '', s.crateNoId);
  need(isDay(pick.day), s.needHarvestDay);
  const crop = farm.crops.find((c) => c.id === pick.cropId);
  need(crop !== undefined && (!crop.retired || before?.cropId === crop.id), s.needCrop);
  const bed = farm.beds.find((b) => b.id === pick.bedId);
  need(bed !== undefined && (!bed.retired || before?.bedId === bed.id), s.needBed);
  need(whole(pick.grossG, 1, MAX_GRAMS), s.needScale);
  need(whole(pick.count, 0, MAX_COUNT) && whole(pick.tareG, 0, MAX_TARE), s.checkContainers);
  need(
    pick.containerId === null || farm.containers.some((c) => c.id === pick.containerId),
    s.needContainer,
  );
  need(pick.containerId !== null || pick.tareG === 0, s.checkContainers);
  need(typeof pick.at === 'number' && Number.isFinite(pick.at) && pick.at >= 0, s.checkTime);
  need(pickNet(pick) > 0, s.containersWeighAll);
  need(pick.bedCm === undefined || whole(pick.bedCm, MIN_CM, MAX_CM), s.checkBedLength);
}

export function addPick(farm: Farm, pick: Pick, s: Strings = en): Farm {
  need(!farm.picks.some((p) => p.id === pick.id), s.crateAlreadySaved);
  need(farm.picks.length < LIMITS.picks, s.logFull);
  checkPick(farm, pick, null, s);
  return { ...farm, picks: [...farm.picks, pick] };
}
/** Corrects a crate. Refused if its old or new lot would hold less than was sent from it. */
export function savePick(farm: Farm, pick: Pick, s: Strings = en): Farm {
  const before = farm.picks.find((p) => p.id === pick.id);
  need(before !== undefined, s.crateGone);
  checkPick(farm, pick, before, s);
  const next = { ...farm, picks: farm.picks.map((p) => (p.id === pick.id ? pick : p)) };
  checkLots(
    next,
    [lotKey(before.cropId, before.day), lotKey(pick.cropId, pick.day)],
    s.alreadySent,
  );
  return next;
}
export function removePick(farm: Farm, id: string, s: Strings = en): Farm {
  const before = farm.picks.find((p) => p.id === id);
  if (!before) return farm;
  const next = { ...farm, picks: farm.picks.filter((p) => p.id !== id) };
  checkLots(next, [lotKey(before.cropId, before.day)], s.alreadySent);
  return next;
}

function checkDispatch(farm: Farm, d: Dispatch, before: Dispatch | null, s: Strings): void {
  need(d.id !== '', s.entryNoId);
  need(
    farm.picks.some((p) => p.cropId === d.cropId && p.day === d.day),
    s.lotMissing,
  );
  const outlet = farm.outlets.find((o) => o.id === d.outletId);
  need(
    outlet !== undefined && (!outlet.retired || before?.outletId === outlet.id),
    s.needDestination,
  );
  need(whole(d.grams, 1, MAX_LOT_GRAMS), s.needWeight);
  need(typeof d.at === 'number' && Number.isFinite(d.at) && d.at >= 0, s.checkTime);
  need(d.kind === undefined || OUTLET_KINDS.includes(d.kind), s.needDestination);
}
export function addDispatch(farm: Farm, d: Dispatch, s: Strings = en): Farm {
  need(!farm.dispatches.some((o) => o.id === d.id), s.alreadySaved);
  need(farm.dispatches.length < LIMITS.dispatches, s.logFull);
  checkDispatch(farm, d, null, s);
  const next = { ...farm, dispatches: [...farm.dispatches, d] };
  checkLots(next, [lotKey(d.cropId, d.day)], s.lessLeft);
  return next;
}
export function saveDispatch(farm: Farm, d: Dispatch, s: Strings = en): Farm {
  const before = farm.dispatches.find((o) => o.id === d.id);
  need(before !== undefined, s.entryGone);
  checkDispatch(farm, d, before, s);
  const next = { ...farm, dispatches: farm.dispatches.map((o) => (o.id === d.id ? d : o)) };
  checkLots(next, [lotKey(d.cropId, d.day)], s.lessLeft);
  return next;
}
export const removeDispatch = (farm: Farm, id: string): Farm => ({
  ...farm,
  dispatches: farm.dispatches.filter((d) => d.id !== id),
});
