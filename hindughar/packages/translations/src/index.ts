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
