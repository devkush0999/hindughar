import '@fontsource-variable/noto-sans-devanagari';
import { districtId, mockTransport } from '@hg/mocks';
import { eventCopy } from '@hg/translations';
import { isPublicEvent } from '@hg/validation';

async function showNotices(container: HTMLElement) {
  const response = await mockTransport()({
    operation: 'listEvents',
    query: { districtId },
    signal: new AbortController().signal,
  });
  const data = response.data;
  if (!data || typeof data !== 'object' || !('items' in data) || !Array.isArray(data.items)) {
    container.textContent = 'सूचनाएँ लोड नहीं हुईं।';
    return;
  }
  const events = data.items.filter(isPublicEvent).sort((a,b) => a.localDay.localeCompare(b.localDay));
  container.replaceChildren();
  if (!events.length) container.textContent = 'अभी कोई कार्यक्रम उपलब्ध नहीं है।';
  for (const event of events) {
    const copy = eventCopy(event);
    const notice = document.createElement('details');
    const label = document.createElement('summary');
    label.textContent = [copy.date, event.title, copy.status].join(' · ');
    notice.append(label);
    for (const line of [event.templeName + ' · ' + event.venue, copy.message, copy.previous,
      event.source + ' · ' + copy.checked]) {
      if (!line) continue;
      const text = document.createElement('p');
      text.textContent = line;
      notice.append(text);
    }
    container.append(notice);
  }
}

const notices = document.getElementById('notices');
if (notices) void showNotices(notices);
