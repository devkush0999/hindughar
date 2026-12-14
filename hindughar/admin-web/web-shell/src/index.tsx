import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { setupListeners } from '@reduxjs/toolkit/query';
import { createAppStore, publicApi } from '@hg/api-client';
import { revisions, mockTransport } from '@hg/mocks';
import { hindi } from '@hg/translations';
import { revisionFilter } from '@hg/validation';
import { Button, Feedback, Loader, Overlay, TextField } from './controls';
import { EventCard } from './event';
import { variables } from './theme';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/noto-sans-devanagari';
import './shell.css';

export * from './controls';
export * from './event';
export { variables };

export function Workspace({role}: {role: 'admin' | 'committee'}) {
  const [store] = useState(() => createAppStore(mockTransport()));
  useEffect(() => setupListeners(store.dispatch),[store]);
  return <Provider store={store}><main style={variables}><Preview role={role}/></main></Provider>;
}

function Preview({role}: {role:'admin' | 'committee'}) {
  const {currentData, isError, refetch} = publicApi.useGetEventQuery('A100');
  const [selected, select] = useState<number>();
  const [panel, show] = useState<'history' | 'source' | null>(null);
  const [query, setQuery] = useState('');
  const event = selected && currentData?.state !== 'cancelled'
    ? revisions.find(row => row.version === selected && row.publicId === currentData?.publicId)
    : currentData;
  const filter = revisionFilter(query);
  const matches = revisions.filter(filter.matches);

  function close() {
    show(null);
    setQuery('');
  }

  if (isError) return <Feedback error message={hindi.error} action={<Button onClick={() => refetch()}>{hindi.retry}</Button>}/>;
  if (!event) return <Loader label="सूचना आ रही है"/>;
  return <>
    <header><strong>HinduGhar</strong><span>{hindi.demo}</span></header>
    <h1>{role === 'admin' ? 'सूचना की जाँच' : 'समिति का सूचना पटल'}</h1>
    <p>{event.templeName} · अयोध्या</p>
    <EventCard event={event}/>
    <nav aria-label="कार्यक्रम की जानकारी">
      <Button variant="primary" onClick={() => show('history')}>संशोधन इतिहास</Button>
      <Button onClick={() => show('source')}>सूचना का स्रोत</Button>
    </nav>
    <Overlay title="संशोधन इतिहास" open={panel === 'history'} placement="sheet" onClose={close}>
      <TextField label="कार्यक्रम आईडी" value={query} maxLength={80} placeholder="A100"
        error={filter.error} onChange={e => setQuery(e.currentTarget.value)}/>
      {!filter.error && (matches.length ? matches.map(row =>
        <Button key={row.version} aria-pressed={row.version === event.version}
          onClick={() => {select(row.version); close();}}>
          {row.version} · {hindi[row.state]}
        </Button>) :
        <Feedback message="कोई सूचना नहीं मिली" action={<Button onClick={() => setQuery('')}>खोज हटाएँ</Button>}/>)}
    </Overlay>
    <Overlay title="सूचना का स्रोत" open={panel === 'source'} placement="dialog" onClose={close}>
      <p>{event.source} · {event.publicId} · संशोधन {event.version}</p>
      <p>{hindi.demo}</p>
    </Overlay>
  </>;
}
