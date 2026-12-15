# Daybreak alarm clock

A lightweight alarm clock that runs in a browser. Set a local-time alarm and keep the tab open; when it rings, a gentle chime generated with the Web Audio API continues until dismissed or snoozed for five minutes. Alarm settings are kept in memory and reset when the page reloads.

## Requirements

Node.js 18 or newer. No package installation is required.

## Commands

- `npm test` — run the alarm-time and scheduling tests.
- `npm run build` — syntax-check the JavaScript and copy the static site to `dist/`.
- `npm start` — serve the built site at `http://localhost:3000` (run the build first).

The browser must remain open for the alarm to fire. Sound playback depends on browser audio support and system volume.
