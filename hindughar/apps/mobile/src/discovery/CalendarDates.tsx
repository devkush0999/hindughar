import { useState } from 'react';
import { Pressable, View, ScrollView } from 'react-native';
import { daysFrom, indiaDay } from '@hg/api-client';
import { pilotClock } from '@hg/mocks';
import { space, radius, touchTarget } from '@hg/design-tokens';
import { useTheme } from '../../theme';
import { Label } from '../ui/controls';

const today = indiaDay(pilotClock);
const dateLabel = new Intl.DateTimeFormat('hi-IN', {
  timeZone: 'Asia/Kolkata',
  weekday: 'short',
  day: 'numeric',
  month: 'short',
});
const full = new Intl.DateTimeFormat('hi-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'full' });
export function CalendarDates({
  date,
  select,
}: {
  date: string | undefined;
  select: (day?: string) => void;
}) {
  const [start, setStart] = useState(today);
  const { palette } = useTheme();

  const days = daysFrom(start);
  function move(offset: number) {
    const next = indiaDay(Date.parse(start) + offset * 86400000);
    setStart(next);
    select(next);
  }
  return (
    <>
      <Label variant="heading" accessibilityLiveRegion="polite">
        {date ? full.format(new Date(date)) : 'सभी तारीखें'}
      </Label>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        {['पिछले 7 दिन', 'सभी तारीखें', 'अगले 7 दिन'].map((label, i) => {
          const disabled = i === 0 && start === today;
          return (
            <Pressable
              key={label}
              accessibilityRole="button"
              disabled={disabled}
              accessibilityState={{ disabled }}
              style={{ minHeight: touchTarget, justifyContent: 'center' }}
              onPress={() => {
                if (i === 1) {
                  setStart(today);
                  select();
                } else move((i - 1) * 7);
              }}
            >
              <Label tone={disabled ? 'muted' : 'primary'} variant="action">
                {label}
              </Label>
            </Pressable>
          );
        })}
      </View>
      <ScrollView key={start} horizontal contentContainerStyle={{ gap: space.sm }}>
        {days.map((day) => {
          const chosen = day === date;
          return (
            <Pressable
              key={day}
              accessibilityRole="button"
              accessibilityState={{ selected: chosen }}
              accessibilityLabel={full.format(new Date(day))}
              onPress={() => select(day)}
              style={{
                minHeight: touchTarget,
                padding: space.md,
                borderWidth: 1,
                borderColor: chosen ? palette.primary : palette.outline,
                borderRadius: radius.control,
                backgroundColor: chosen ? palette.primary : palette.surface,
                justifyContent: 'center',
              }}
            >
              <Label variant="action" style={{ color: chosen ? palette.onPrimary : palette.ink }}>
                {day === today ? 'आज · ' : ''}
                {dateLabel.format(new Date(day))}
              </Label>
            </Pressable>
          );
        })}
      </ScrollView>
    </>
  );
}
