import { router, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, Text, View } from 'react-native';
import { PARIHARA_LABELS, activeStays, colorForTemple, t } from '@temple/core';
import { getCircuit, getTemple, getTemples } from '@temple/content';
import { asLocale } from '@/lib/locale';
import { useTheme } from '@/lib/theme';
import {
  Body,
  Card,
  Chip,
  Hero,
  Lead,
  Muted,
  NativeName,
  Screen,
  SectionHeading,
  Tile,
} from '@/components/ui';
import { AudioStoryCard, VideoStoryCard } from '@/components/media';
import { SaveButton } from '@/components/SaveButton';
import { CircuitMap } from '@/components/CircuitMap';

export default function TempleDetailScreen() {
  const params = useLocalSearchParams<{ locale: string; id: string }>();
  const locale = asLocale(params.locale);
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const ui = t(locale);
  const { colors } = useTheme();
  const temple = id ? getTemple(locale, id) : undefined;

  if (!temple) {
    return (
      <Screen>
        <Muted>Not found.</Muted>
      </Screen>
    );
  }

  const memberCircuits = temple.circuits
    .map((c) => getCircuit(locale, c))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const related = getTemples(locale)
    .filter((o) => o.id !== temple.id)
    .filter(
      (o) =>
        o.circuits.some((c) => temple.circuits.includes(c)) ||
        o.dynasty === temple.dynasty
    )
    .slice(0, 4);

  const sections: { label: string; body: string }[] = [
    { label: ui.sections.history, body: temple.sections.history },
    { label: ui.sections.architecture, body: temple.sections.architecture },
    { label: ui.sections.legends, body: temple.sections.legends },
    { label: ui.sections.festivals, body: temple.sections.festivals },
    { label: ui.sections.experience, body: temple.sections.experience },
  ];

  const orient: { k: string; v: string }[] = [
    { k: ui.labels.deity, v: temple.deity },
    { k: ui.labels.dynasty, v: temple.dynasty },
    { k: ui.labels.period, v: temple.period },
    { k: ui.labels.style, v: temple.style },
  ];

  const visit: { k: string; v: string }[] = [
    { k: ui.visit.timings, v: temple.visit.timings },
    { k: ui.visit.dressCode, v: temple.visit.dressCode },
    { k: ui.visit.photography, v: temple.visit.photography },
    { k: ui.visit.gettingThere, v: temple.visit.gettingThere },
  ];

  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={{ paddingVertical: 8 }}>
        <Text style={{ color: colors.accentVermilion, fontSize: 16 }}>‹ {ui.tabs.discover}</Text>
      </Pressable>

      <Hero color={colorForTemple(temple.id)} imageUri={temple.hero?.src}>
        {temple.unesco && (
          <Text style={{ color: '#fff', opacity: 0.9, fontSize: 12, letterSpacing: 1 }}>
            {ui.labels.unesco.toUpperCase()}
          </Text>
        )}
        <Text style={{ color: '#fff', fontSize: 24, fontWeight: '700', marginTop: 6 }}>
          {temple.name}
        </Text>
        <Text style={{ color: '#fff', opacity: 0.95, marginTop: 4 }}>
          {temple.nativeName}
        </Text>
      </Hero>

      <SaveButton locale={locale} id={temple.id} />

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          marginTop: 12,
          backgroundColor: colors.bgRaised,
          borderColor: colors.line,
          borderWidth: 0.5,
          borderRadius: 12,
          padding: 14,
        }}
      >
        {orient.map((o) => (
          <View key={o.k} style={{ width: '50%', paddingVertical: 6 }}>
            <Text style={{ color: colors.inkMuted, fontSize: 12 }}>{o.k}</Text>
            <Text style={{ color: colors.inkStrong, fontSize: 15 }}>{o.v}</Text>
          </View>
        ))}
      </View>

      {memberCircuits.length > 0 && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
          {memberCircuits.map((c) => (
            <Pressable key={c.id} onPress={() => router.push(`/${locale}/yatra/${c.id}`)}>
              <Chip accent>{c.name}</Chip>
            </Pressable>
          ))}
        </View>
      )}

      {/* Parihara (remedy) — the doshas/concerns this temple is traditionally
          sought for. Devotee-direct, with a disclaimer (traditional belief). */}
      {temple.parihara && temple.parihara.length > 0 && (
        <View
          style={{
            marginTop: 14,
            padding: 14,
            borderWidth: 1,
            borderColor: colors.accentTurmeric,
            borderRadius: 12,
            backgroundColor: colors.bgRaised,
          }}
        >
          <Text style={{ color: colors.inkStrong, fontWeight: '700', fontSize: 15 }}>
            🪔 {PARIHARA_LABELS[locale].heading}
          </Text>
          <Text style={{ color: colors.inkBody, fontSize: 14, marginTop: 4 }}>
            {PARIHARA_LABELS[locale].intro}:
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
            {temple.parihara.map((k) => (
              <View
                key={k}
                style={{
                  borderWidth: 1,
                  borderColor: colors.accentTurmeric,
                  borderRadius: 999,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  marginRight: 6,
                  marginBottom: 6,
                }}
              >
                <Text style={{ color: colors.inkStrong, fontSize: 12, fontWeight: '600' }}>
                  {PARIHARA_LABELS[locale].purposes[k]}
                </Text>
              </View>
            ))}
          </View>
          <Text style={{ color: colors.inkMuted, fontSize: 12, lineHeight: 18, marginTop: 6 }}>
            {PARIHARA_LABELS[locale].note}
          </Text>
        </View>
      )}

      {/* Locator map — where this temple sits, with state context. */}
      <CircuitMap
        temples={[temple]}
        locale={locale}
        title={ui.labels.routeMap}
        circuitName={`${temple.location.city}, ${temple.location.state}`}
        note=""
        orderLabel={ui.labels.drivingOrder}
        routeTotalLabel={ui.labels.routeTotal}
        routeEstimateLabel={ui.labels.routeEstimate}
        units={{ km: ui.labels.unitKm, hr: ui.labels.unitHr, min: ui.labels.unitMin }}
        minSpan={2.5}
      />

      <AudioStoryCard temple={temple} ui={ui} />
      <VideoStoryCard temple={temple} ui={ui} />

      <SectionHeading>{ui.labels.whyItMatters}</SectionHeading>
      <Lead>{temple.summary}</Lead>

      <SectionHeading>{ui.visit.heading}</SectionHeading>
      {visit.map((v) => (
        <Tile key={v.k} label={v.k} value={v.v} />
      ))}

      {activeStays(temple.stay).length > 0 && (
        <>
          <SectionHeading>{ui.labels.stayNearby}</SectionHeading>
          {activeStays(temple.stay).map((s) => (
            <Card key={s.url} onPress={() => Linking.openURL(s.url)}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ color: colors.inkStrong, fontSize: 16, fontWeight: '600', flexShrink: 1 }}>
                  {s.featured ? (
                    <Text style={{ color: colors.accentTurmeric }}>★ </Text>
                  ) : null}
                  {s.name}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 8 }}>
                  {s.sponsored ? (
                    <Text style={{ color: colors.inkMuted, fontSize: 10, fontWeight: '700', textTransform: 'uppercase', marginRight: 8 }}>
                      {ui.labels.sponsored}
                    </Text>
                  ) : null}
                  <Text style={{ color: colors.accentVermilion, fontSize: 16, fontWeight: '700' }}>↗</Text>
                </View>
              </View>
              {s.note ? <Muted>{s.note}</Muted> : null}
            </Card>
          ))}
          <Muted>{ui.labels.stayNote}</Muted>
          <Pressable onPress={() => Linking.openURL('https://temples.dsquaregee.com/advertise/')} style={{ paddingVertical: 8 }}>
            <Text style={{ color: colors.accentVermilion, fontWeight: '600' }}>{ui.labels.listYourStay} →</Text>
          </Pressable>
        </>
      )}

      {sections.map((s) => (
        <View key={s.label}>
          <SectionHeading>{s.label}</SectionHeading>
          <Body>{s.body}</Body>
        </View>
      ))}

      {related.length > 0 && (
        <>
          <SectionHeading>{ui.labels.relatedTemples}</SectionHeading>
          {related.map((o) => (
            <Card key={o.id} onPress={() => router.push(`/${locale}/temples/${o.id}`)}>
              <Text style={{ color: colors.inkStrong, fontSize: 18, fontWeight: '600' }}>
                {o.name}
              </Text>
              <NativeName>{o.nativeName}</NativeName>
              <Muted>
                {o.location.city}, {o.location.state}
              </Muted>
            </Card>
          ))}
        </>
      )}
    </Screen>
  );
}
