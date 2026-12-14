import { CalendarDates } from './CalendarDates';
import { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import ArrowRight from 'lucide-react-native/icons/arrow-right';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { colors, radius, space, touchTarget } from '@hg/design-tokens';
import { publicApi, areaQuery, programmeFeed } from '@hg/api-client';
import { pilotClock, pilotArea } from '@hg/mocks';
import type { PublicEvent } from '@hg/types';
import { eventCopy, hindi } from '@hg/translations';
import { useTheme } from '../../theme';
import { Button, Feedback, Label, Loader } from '../ui/controls';
import { Overlay } from '../ui/overlay';
import { Page, useArea, useRoot } from './common';

// Display just the artwork region of the supplied 534 x 1288 Stitch reference.
// Keep all labels and actions native, including on large text sizes.
export function GhatArtwork() {
  return (
    <View accessible={false} style={{ width: '100%', aspectRatio: 476 / 261, overflow: 'hidden' }}>
      <Image
        accessible={false}
        source={require('./home-reference.png')}
        resizeMode="stretch"
        style={{
          position: 'absolute',
          width: '112.185%',
          height: '493.487%',
          top: '-103.065%',
          left: '-6.093%',
        }}
      />
    </View>
  );
}

function timeLabel(value: string) {
  const stamp = new Date(Date.parse(value) + 330 * 60000);
  const h = stamp.getUTCHours();
  const part = h < 4 ? 'रात' : h < 12 ? 'सुबह' : h < 16 ? 'दोपहर' : h < 20 ? 'शाम' : 'रात';
  return part + ' ' + (h % 12 || 12) + ':' + String(stamp.getUTCMinutes()).padStart(2, '0') + ' बजे';
}

const weekday = new Intl.DateTimeFormat('hi-IN', { weekday: 'short', timeZone: 'Asia/Kolkata' });
const month = new Intl.DateTimeFormat('hi-IN', { month: 'short', timeZone: 'Asia/Kolkata' });

function Featured({ event, place }: { event: PublicEvent; place: string }) {
  const root = useRoot();
  const copy = eventCopy(event);
  const start = event.startsAt!;
  const white = { color: colors.surface };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={[
        event.title,
        place,
        copy.date,
        copy.status,
        copy.message,
        copy.previous,
        event.source,
        copy.checked,
      ]
        .filter(Boolean)
        .join(', ')}
      onPress={() => root.navigate('Event', { publicId: event.publicId })}
      style={({ pressed }) => ({
        borderRadius: radius.card,
        overflow: 'hidden',
        backgroundColor: colors.primary,
        opacity: pressed ? 0.9 : 1,
      })}
    >
      <GhatArtwork />
      <View style={{ padding: space.xl, gap: space.sm }}>
        <Label variant="title" style={white}>
          {event.title}
        </Label>
        <Label style={white}>{place}</Label>
        <Label style={white}>
          {weekday.format(new Date(start))}, {copy.date}
        </Label>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
          <View style={{ flex: 1, gap: space.sm }}>
            <Label variant="title" style={white}>
              {timeLabel(start)}
            </Label>
            {copy.previous && (
              <Label variant="caption" style={white}>
                {copy.previous}
              </Label>
            )}
            <Label
              variant="caption"
              style={{
                backgroundColor: '#FFE8CD',
                color: colors.changed,
                paddingHorizontal: space.md,
                paddingVertical: space.xs,
                borderRadius: radius.pill,
                alignSelf: 'flex-start',
              }}
            >
              {event.state === 'changed' ? 'समय बदला' : copy.status}
            </Label>
          </View>
          <View
            style={{
              width: touchTarget,
              height: touchTarget,
              borderRadius: radius.pill,
              backgroundColor: colors.accent,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowRight color={colors.ink} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export function ProgrammeRow({ event }: { event: PublicEvent }) {
  const { palette } = useTheme();
  const root = useRoot();
  const copy = eventCopy(event);
  const cancelled = event.state === 'cancelled';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => root.navigate('Event', { publicId: event.publicId })}
      accessibilityLabel={[event.title, copy.date, copy.status, copy.message, event.templeName].join(
        ', ',
      )}
      style={({ pressed }) => ({
        padding: space.md,
        gap: space.md,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: radius.card,
        borderColor: palette.outline,
        borderWidth: 1,
        backgroundColor: palette.surface,
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <View
        style={{
          backgroundColor: palette.paper,
          minWidth: touchTarget,
          alignItems: 'center',
          padding: space.sm,
          borderRadius: radius.control,
        }}
      >
        <Label variant="action" tone="primary">
          {Number(event.localDay.slice(-2))}
        </Label>
        <Label variant="caption">{month.format(new Date(event.localDay))}</Label>
      </View>
      <View style={{ flex: 1 }}>
        <Label variant="action">{event.title}</Label>
        {event.state !== 'confirmed' && (
          <Label tone={cancelled ? 'cancelled' : 'primary'}>{copy.status}</Label>
        )}
        <Label tone="muted" variant="caption">
          {!cancelled && event.startsAt ? timeLabel(event.startsAt) : copy.message} · {event.templeName}
        </Label>
      </View>
      <ChevronRight size={18} color={palette.muted} />
    </Pressable>
  );
}

export function CalendarList() {
  const area = useArea();
  const root = useRoot();
  const [date, select] = useState<string>();
  const [filters, apply] = useState<string[]>([]);
  const [draft, setDraft] = useState<string[]>();
  return (
    <Page>
      <Button
        variant="secondary"
        label={area.locality?.name ?? area.district.name}
        onPress={() => root.navigate('District')}
      />
      <Button
        variant="secondary"
        label={'फ़िल्टर · ' + (filters.length || 'सभी')}
        onPress={() => setDraft(filters)}
      />
      <CalendarDates date={date} select={select} />
      {draft && (
        <Overlay open title="कार्यक्रम का प्रकार" placement="sheet" onClose={() => setDraft(undefined)}>
          {Object.entries({ aarti: 'आरती', music: 'भजन और कीर्तन', fair: 'मेला' }).map(([id, label]) => {
            const checked = draft.includes(id);
            return (
              <Button
                key={id}
                selected={checked}
                variant="secondary"
                label={(checked ? '✓  ' : '') + label}
                onPress={() => setDraft(checked ? draft.filter((v) => v !== id) : [...draft, id])}
              />
            );
          })}
          <Button
            label="लागू करें"
            onPress={() => {
              apply(draft);
              setDraft(undefined);
            }}
          />
          <Button
            variant="secondary"
            label="फ़िल्टर हटाएँ"
            onPress={() => {
              apply([]);
              setDraft(undefined);
            }}
          />
        </Overlay>
      )}
      <Programmes categories={filters} date={date} />
    </Page>
  );
}

export function Programmes({
  date,
  home = false,
  templeId,
  categories,
}: {
  date?: string | undefined;
  home?: boolean;
  templeId?: string;
  categories?: string[];
}) {
  const area = useArea();
  const root = useRoot();
  const scope = areaQuery(templeId ? pilotArea : area);
  const { currentData, isError, refetch } = publicApi.useListEventsQuery({
    ...scope,
    ...(date ? { date } : {}),
    ...(categories?.length ? { categories } : {}),
    ...(templeId ? { templeIds: [templeId] } : {}),
  });
  const directory = publicApi.useSearchTemplesQuery(scope, { skip: !home });
  if (isError)
    return <Feedback error message={hindi.error} action={{ label: hindi.retry, onPress: refetch }} />;
  if (!currentData) return <Loader label="कार्यक्रम आ रहे हैं" />;
  const { upcoming, pending, cancelled } = programmeFeed(currentData.items, pilotClock);
  const first = home ? upcoming[0] : undefined;
  const landmark = directory.currentData?.items
    .find((t) => t.id === first?.templeId)
    ?.landmark?.split(' · ')[0];
  const rows = home ? upcoming.slice(1, 4) : upcoming;
  return (
    <>
      {first && (
        <Featured event={first} place={[first.templeName, landmark].filter(Boolean).join(' · ')} />
      )}
      {home && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: space.sm,
          }}
        >
          <Label variant="action" style={{ flex: 1 }}>
            आने वाले कार्यक्रम
          </Label>
          <Pressable
            accessibilityRole="button"
            style={{ minHeight: touchTarget, justifyContent: 'center' }}
            onPress={() => root.navigate('Main', { screen: 'Tabs', params: { screen: 'Calendar' } })}
          >
            <Label variant="action" tone="primary">
              सभी देखें
            </Label>
          </Pressable>
        </View>
      )}
      {rows.map((row) => (
        <ProgrammeRow key={row.publicId} event={row} />
      ))}
      {!rows.length && !pending.length && !cancelled.length && (
        <Feedback
          message={
            date
              ? 'इस तारीख के लिए कोई कार्यक्रम नहीं मिला।'
              : first
                ? 'इस क्षेत्र में अभी और कार्यक्रम नहीं हैं।'
                : 'अभी कोई नया कार्यक्रम तय नहीं है।'
          }
          {...(!templeId && area.locality
            ? { action: { label: 'क्षेत्र बदलें', onPress: () => root.navigate('District') } }
            : {})}
        />
      )}
      {pending.map((row) => (
        <ProgrammeRow key={row.publicId} event={row} />
      ))}
      {cancelled.length > 0 && <Label variant="action">रद्द हुए कार्यक्रम</Label>}
      {cancelled.map((row) => (
        <ProgrammeRow key={row.publicId} event={row} />
      ))}
    </>
  );
}
