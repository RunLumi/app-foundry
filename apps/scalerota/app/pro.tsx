import { useEffect } from 'react';
import { ActivityIndicator, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Icon, type IconName } from '@foundry/icons';
import { useReviewHold } from '@foundry/review-request';
import { usePro } from '../src/state/AppState';
import { s as t } from '../src/i18n';
import { LINKS } from '../src/links';
import { review } from '../src/review';
import { Banner, Body, Button, LampHeader, Screen } from '../src/ui/components';
import { fonts, MIN_TARGET, space, useScaleTheme } from '../src/ui/theme';

const PERKS: readonly (readonly [IconName, string, string])[] = [
  ['animal', ...t.perks.animals],
  ['bell', ...t.perks.reminders],
  ['exportTable', ...t.perks.csv],
  ['backup', ...t.perks.backup],
];

export default function ProScreen() {
  const { p } = useScaleTheme();
  const { reason } = useLocalSearchParams<{ reason?: string }>();
  const pro = usePro();
  // No review request after a purchase or paywall visit.
  useReviewHold(review);

  useEffect(() => {
    if (pro.isPro) {
      const timer = setTimeout(() => router.back(), 900);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [pro.isPro]);

  const monthly = pro.offers.find((o) => o.term === 'monthly');
  const annual = pro.offers.find((o) => o.term === 'annual');

  return (
    <Screen>
      <LampHeader
        icon="pro"
        kicker={t.proKicker}
        title={pro.isPro ? t.proActiveTitle : t.proTitle}
        note={reason === 'animals' ? t.proReasonAnimals : undefined}
      />
      {pro.error ? <Banner tone="error" text={pro.error} onDismiss={pro.clearError} /> : null}

      {!pro.isPro ? (
        <>
          <Body>{t.freePlan}</Body>
          <Button
            kind="quiet"
            label={t.back}
            onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
          />
        </>
      ) : null}

      {PERKS.map(([icon, title, text]) => (
        <View key={title} style={[styles.perk, { borderColor: p.rule }]}>
          <View style={[styles.perkDot, { backgroundColor: p.band }]}>
            <Icon name={icon} size={18} color={p.onBand} />
          </View>
          <View style={styles.perkBody}>
            <Text style={[styles.perkTitle, { color: p.ink }]}>{title}</Text>
            <Text style={[styles.perkText, { color: p.muted }]}>{text}</Text>
          </View>
        </View>
      ))}

      {pro.isPro ? <Body>{t.proThanks}</Body> : null}

      {!pro.isPro && pro.status === 'loading' ? <ActivityIndicator accessibilityLabel={t.loadingPrices} color={p.accent} style={styles.loading} /> : null}
      {!pro.isPro && pro.status !== 'loading' && pro.offers.length === 0 ? (
        <Banner text={pro.status === 'store-unavailable' ? t.storeUnreachable : t.subsUnavailable} />
      ) : null}

      {!pro.isPro && annual ? (
        <Button
          icon="pro"
          label={t.perYear(annual.displayPrice)}
          hint={t.annualHint}
          disabled={pro.busy}
          onPress={() => void pro.purchase('annual')}
        />
      ) : null}
      {!pro.isPro && monthly ? (
        <Button
          kind="quiet"
          icon="calendar"
          label={t.perMonth(monthly.displayPrice)}
          hint={t.monthlyHint}
          disabled={pro.busy}
          onPress={() => void pro.purchase('monthly')}
        />
      ) : null}
      {pro.busy ? <ActivityIndicator accessibilityLabel={t.waitingStore} color={p.accent} style={styles.loading} /> : null}

      <Text style={[styles.legal, { color: p.muted }]}>
        {t.legal(Platform.OS === 'ios' ? t.appleAccount : t.googleAccount)}
      </Text>

      <View style={styles.links}>
        <LinkText label={t.restorePurchases} onPress={() => void pro.restore()} />
        <LinkText label={t.manageSub} onPress={() => void Linking.openURL(Platform.OS === 'ios' ? LINKS.manageIOS : LINKS.manageAndroid)} />
        <LinkText label={t.terms} onPress={() => void Linking.openURL(LINKS.terms)} />
        <LinkText label={t.privacy} onPress={() => void Linking.openURL(LINKS.privacy)} />
      </View>
    </Screen>
  );
}

function LinkText({ label, onPress }: { label: string; onPress: () => void }) {
  const { p } = useScaleTheme();
  return (
    <Pressable accessibilityRole="link" onPress={onPress} style={styles.link}>
      <Text style={[styles.linkText, { color: p.accent }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  perk: { flexDirection: 'row', gap: space.m, borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: space.m },
  perkDot: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  perkBody: { flex: 1 },
  perkTitle: { fontFamily: fonts.display, fontSize: 19, fontWeight: '700' },
  perkText: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, marginTop: 2 },
  loading: { marginVertical: space.l },
  legal: { fontFamily: fonts.body, fontSize: 13, lineHeight: 19, marginTop: space.l },
  links: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space.l, marginTop: space.s },
  link: { minHeight: MIN_TARGET, justifyContent: 'center' },
  linkText: { fontFamily: fonts.body, fontSize: 15, fontWeight: '600', textDecorationLine: 'underline' },
});
