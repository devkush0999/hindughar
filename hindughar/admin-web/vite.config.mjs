import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const entry = (file) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig({
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: {
        site: entry('index.html'),
        admin: entry('admin/index.html'),
        committee: entry('committee/index.html'),
      },
    },
  },
});
