import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Workspace } from '@hg/web-shell';

const root = document.getElementById('root');
if (!root) throw new Error('Missing root');
createRoot(root).render(<StrictMode><Workspace role="committee" /></StrictMode>);
