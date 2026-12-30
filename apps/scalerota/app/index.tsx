import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import type { IconName } from '@foundry/icons';
import { router, useFocusEffect } from 'expo-router';
import { canAddAsset } from '@foundry/pro-access';
import { useReviewAtRest } from '@foundry/review-request';
import type { AnimalSummary, QuickAction } from '../src/domain/roster';
import { caps, locale, s as t } from '../src/i18n';
import { day, dayRelative, grams, nextFeed, sinceMeal } from '../src/i18n/format';
import { review } from '../src/review';
import { PRO_PLAN, usePro, useRecords } from '../src/state/AppState';
import {
  AnimalTile, Banner, Body, Button, EmptyState, IconButton, LampHeader, Screen, SectionLabel, UndoSnackbar, type QuickActionSpec,
} from '../src/ui/components';
import { useScaleTheme } from '../src/ui/theme';

const QUICK_SPOKEN: Readonly<Record<QuickAction, (name: string) => string>> = {
  fed: t.logFedSpoken, refused: t.logRefusedSpoken, shed: t.logShedSpoken,
};
const QUICK_LOGGED: Readonly<Record<QuickAction, (name: string) => string>> = {
  fed: t.fedLogged, refused: t.refusedLogged, shed: t.shedLogged,
};
const QUICK_ICON: Readonly<Record<QuickAction, IconName>> = { fed: 'feed', refused: 'refuse', shed: 'shed' };

interface Undoable { readonly token: string; readonly eventId: string; readonly message: string; readonly feed: boolean }

function subtitle(s: AnimalSummary): string {
  const a = s.animal;
  return [a.species, a.morph, a.sex === 'unknown' ? '' : t.sex[a.sex]].filter(Boolean).join(' · ');
}

function extraLine(s: AnimalSummary, today: string): string | null {
  const parts: string[] = [];
  if (s.refusals > 0) parts.push(t.refusedLast(s.refusals));
  if (s.lastShed) parts.push(t.lastShedWhen(dayRelative(s.lastShed.date, today, t, locale)));
  if (s.trend) parts.push(t.lastWeightIs(grams(s.trend.latest.grams, t, locale)));
  return parts.length ? parts.join(' · ') : null;
}

export default function Roster() {
  const { p } = useScaleTheme();
  const { loading, error, summaries, today, quickLog, undo } = useRecords();
  const pro = usePro();
  const [pending, setPending] = useState<Undoable | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  // Never ask while an error banner shows or a save is running.
  useReviewAtRest(review, () => !error && !message);
  const here = useRef(true);
  const countedToken = useRef<string | null>(null);
  // Each quick-logged feeding counts once, when it can no longer be undone.
  const countFeed = (u: Undoable | null) => {
    if (!u?.feed || countedToken.current === u.token) return false;
    countedToken.current = u.token;
    review.completed();
    return true;
  };
  const calm = useRef(true);
  useEffect(() => {
    calm.current = !error && !message && !busy;
  });
  useFocusEffect(useCallback(() => {
    here.current = true;
    return () => {
      here.current = false;
    };
  }, []));

  const addAnimal = () => {
    const gate = canAddAsset(PRO_PLAN, summaries.length, pro.isPro);
    router.push(gate.allowed ? '/animal-form' : { pathname: '/pro', params: { reason: 'animals' } });
  };

  const log = async (s: AnimalSummary, action: QuickAction) => {
    setBusy(true);
    setMessage(null);
    try {
      const event = await quickLog(s, action);
      countFeed(pending);
      setPending({ token: event.id, eventId: event.id, message: QUICK_LOGGED[action](s.animal.name), feed: action !== 'shed' });
    } catch {
      setMessage(t.entrySaveFailed);
    } finally {
      setBusy(false);
    }
  };

  const undoPending = async () => {
    if (!pending) return;
    const current = pending;
    setPending(null);
    try {
      await undo(current.eventId);
    } catch {
      setMessage(t.entryRemoveFailed);
    }
  };

  const actionsFor = (s: AnimalSummary): QuickActionSpec[] => [
    ...(['fed', 'refused', 'shed'] as const).map((action) => ({
      key: action,
      label: caps(t.quick[action]),
      icon: QUICK_ICON[action],
      a11y: QUICK_SPOKEN[action](s.animal.name),
      onPress: () => void log(s, action),
    })),
    {
      key: 'weigh',
      label: caps(t.quick.weigh),
      icon: 'weight' as const,
      a11y: t.logWeightSpoken(s.animal.name),
      onPress: () => router.push({ pathname: '/event-form', params: { animalId: s.animal.id, kind: 'weight' } }),
    },
  ];

  const pastDay = summaries.filter((s) => s.feedStatus === 'overdue').length;
  const feedToday = summaries.filter((s) => s.feedStatus === 'today').length;
  const tally = summaries.length
    ? [
      t.animalsCount(summaries.length),
      feedToday ? t.feedingToday(feedToday) : '',
      pastDay ? t.pastFeeding(pastDay) : '',
    ].filter(Boolean).join(' · ')
    : undefined;

  const settings = <IconButton icon="settings" label={t.settings} onPress={() => router.push('/settings')} />;

  return (
    <Screen
      footer={summaries.length ? <Button icon="add" label={t.addAnimal} onPress={addAnimal} /> : undefined}
      overlay={pending ? (
        <UndoSnackbar token={pending.token} message={pending.message} onUndo={() => void undoPending()} onTimeout={() => {
          if (countFeed(pending)) review.atRest(() => here.current && calm.current);
          setPending(null);
        }} />
      ) : null}
    >
      <LampHeader icon="animal" kicker={t.rosterKicker(day(today, today, locale))} title={t.yourAnimals} note={tally} right={settings} />
      {error ? <Banner tone="error" text={t.recordsOpenFailed(error)} /> : null}
      {message ? <Banner tone="error" text={message} onDismiss={() => setMessage(null)} /> : null}
      {loading ? <ActivityIndicator accessibilityLabel={t.loadingRecords} color={p.accent} /> : null}

      {!loading && summaries.length === 0 ? (
        <EmptyState icon="animal" title={t.emptyTitle}>
          <Body muted>{t.emptyBody}</Body>
          <Button icon="add" label={t.addAnimal} onPress={addAnimal} />
        </EmptyState>
      ) : null}

      {summaries.map((s) => {
        const d = s.daysSinceMeal;
        return (
          <AnimalTile
            key={s.animal.id}
            name={s.animal.name}
            code={s.animal.enclosure || s.animal.species || t.noEnclosure}
            subtitle={subtitle(s)}
            status={s.feedStatus}
            mealFigure={d === null ? '—' : d < 0 ? '?' : t.mealFigure(d)}
            mealCaption={d === null ? t.noMealCaption : t.sinceMealCaption}
            mealA11y={sinceMeal(s, t)}
            feedLine={nextFeed(s, t)}
            extra={extraLine(s, today)}
            actions={actionsFor(s)}
            disabled={busy}
            onOpen={() => router.push({ pathname: '/animal/[id]', params: { id: s.animal.id } })}
          />
        );
      })}

      {summaries.length > 0 ? (
        <>
          <SectionLabel icon="info">{t.aboutNumbers}</SectionLabel>
          <Body muted>{t.aboutNumbersBody}</Body>
        </>
      ) : null}

      {!pro.isPro && summaries.length >= PRO_PLAN.freeAssetLimit ? (
        <Body muted>{t.freeLimitNote}</Body>
      ) : null}
    </Screen>
  );
}
