import { copyFile, mkdir } from 'node:fs/promises';

// Serve direct visits and refreshes even when the host ignores the SPA fallback.
const routes = [
  'features', 'how-it-works', 'pricing', 'demo', 'table-finder',
  'login', 'signup', 'forgot-password', 'dashboard',
  ...[
    'events', 'guests', 'families', 'seating', 'venue', 'constraints',
    'optimization', 'rsvp', 'check-in', 'reports', 'settings', 'profile',
  ].map((page) => `dashboard/${page}`),
];

for (const route of routes) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile('dist/index.html', `dist/${route}/index.html`);
}
