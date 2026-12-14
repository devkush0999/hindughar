import { publicApi, type SavedEvent } from '@hg/api-client';
import { eventCopy } from '@hg/translations';
import { useRoot } from '../discovery/common';
import { Button, Feedback, Label, Loader } from '../ui/controls';
import { useSaves } from './client';

export function SavedEvents() {
  const rows = useSaves();
  return (
    <>
      <Label variant="title">मेरे कार्यक्रम</Label>
      {rows.length ? (
        rows.map((row) => <SavedRow key={row.publicId} row={row} />)
      ) : (
        <Label tone="muted">अभी कोई कार्यक्रम सेव नहीं है</Label>
      )}
    </>
  );
}
function SavedRow({ row }: { row: SavedEvent }) {
  const root = useRoot();
  const { currentData: event, isError, refetch } = publicApi.useGetEventQuery(row.publicId);
  if (isError)
    return (
      <Feedback
        error
        message="कार्यक्रम नहीं मिला"
        action={{ label: 'फिर कोशिश करें', onPress: refetch }}
      />
    );
  if (!event) return <Loader label="कार्यक्रम आ रहा है" />;
  const copy = eventCopy(event);
  return (
    <Button
      variant="secondary"
      label={[
        event.title,
        event.templeName,
        copy.date,
        copy.status,
        event.state !== 'cancelled' && copy.message,
      ]
        .filter(Boolean)
        .join(' · ')}
      onPress={() => root.navigate('Event', { publicId: row.publicId })}
    />
  );
}
