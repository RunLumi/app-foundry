/**
 * Sentences for accessibility labels and visible summaries, built from the current language. Each function takes the
 * same inputs as its English twin in src/domain/drying.ts, which stays for the domain tests and the report.
 */
import type { Strings } from './types.ts';
import { daysBetween, type DateKey } from '../domain/dates';
import { equipmentDays, equipmentTotals, type JobSummary, type PointSummary } from '../domain/drying';
import type { Equipment } from '../domain/model';
import { displayTenths } from '../ui/numbers';

export function pointSpoken(summary: PointSummary, t: Strings): string {
  const { point, latest } = summary;
  const where = point.location ? t.pointWhere(point.material, point.location) : point.material;
  const reading = latest ? t.latestReadingOn(displayTenths(latest.tenths), point.mode, latest.date) : t.noReadingsYet;
  const goal = point.goalTenths === null ? t.noGoalSet : t.goalSentence(displayTenths(point.goalTenths));
  return t.pointSpoken(where, reading, goal, t.status[summary.status], t.trend[summary.trend]);
}

/** The arithmetic behind "above goal" for the latest reading, or null when there is no reading or goal. */
export function aboveGoalFormula(summary: PointSummary, t: Strings): string | null {
  const { point, latest } = summary;
  if (!latest || point.goalTenths === null) return null;
  const diff = latest.tenths - point.goalTenths;
  if (diff <= 0) return t.atOrBelowGoalFormula(displayTenths(latest.tenths), displayTenths(point.goalTenths), point.mode);
  return t.aboveGoalFormula(displayTenths(latest.tenths), displayTenths(point.goalTenths), displayTenths(diff), point.mode);
}

export function equipmentLine(item: Equipment, today: DateKey, roomName: string | null, t: Strings): string {
  const name = item.label ? t.equipmentNamed(t.equipment[item.kind], item.label) : t.equipment[item.kind];
  const state = item.removedOn ? t.removedOn(item.removedOn) : t.stillOnSite;
  return t.equipmentSpoken(name, roomName, item.placedOn, state, equipmentDays(item, today));
}

export function equipmentFormulaLine(item: Equipment, today: DateKey, t: Strings): string {
  const end = item.removedOn ?? today;
  const diff = daysBetween(item.placedOn, end);
  if (diff < 0) return t.equipmentPlacedAfterEnd(item.placedOn, item.removedOn !== null);
  return t.equipmentFormula(item.removedOn !== null, end, item.placedOn, diff);
}

export function progressLine(summary: JobSummary, t: Strings): string {
  return summary.pointCount === 0 ? t.noPointsYet : t.jobProgress(summary.atGoal, summary.pointCount);
}

export function dayLine(summary: JobSummary, t: Strings): string {
  const loss = summary.daysSinceLoss === 0 ? t.lossToday : t.lossDaysAgo(summary.daysSinceLoss);
  const drying = summary.dryingDay === null ? t.dryingNotStarted : t.dryingDay(summary.dryingDay);
  return t.joinSentences([loss, drying]);
}

export function equipmentTotalsLine(items: readonly Equipment[], today: DateKey, t: Strings): string {
  return t.joinSentences(equipmentTotals(items, today).map((x) => t.equipmentTotal(t.equipment[x.kind], x.units, x.days)));
}
