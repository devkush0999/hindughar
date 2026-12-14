export const hindi = {
  confirmed: 'कार्यक्रम तय है', changed: 'समय बदला है', cancelled: 'कार्यक्रम रद्द हुआ',
  unknown: 'समय की पुष्टि बाकी है', demo: 'अभ्यास के लिए काल्पनिक सूचना',
  error: 'सूचना नहीं मिली', retry: 'फिर कोशिश करें'
} as const;

export function formatTime(value: string) {
  return new Intl.DateTimeFormat('hi-IN', {
    timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true
  }).format(new Date(value));
}

const day = new Intl.DateTimeFormat('hi-IN', {
  timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric',
});

export function eventCopy(event: {
  state: 'confirmed' | 'changed' | 'cancelled';
  localDay: string;
  confirmedAt: string;
  startsAt?: string;
  previousStart?: string;
  reason?: string;
}) {
  const date = day.format(new Date(event.localDay + 'T00:00:00+05:30'));
  const checked = day.format(new Date(event.confirmedAt)) + ' · ' + formatTime(event.confirmedAt) + ' IST';
  const status = hindi[event.state];
  if (event.state === 'cancelled') {
    return { status, date, checked, message: event.reason || status, previous: null };
  }
  const previous = event.state === 'changed' && event.previousStart
    ? 'पहले ' + day.format(new Date(event.previousStart)) + ' · ' + formatTime(event.previousStart) + ' IST था'
    : null;
  return { status, date, checked, message: event.startsAt ? formatTime(event.startsAt) + ' IST' : hindi.unknown, previous };
}
