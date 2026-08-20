# AISurv Command

Standalone Electron/React UI for the AISurv Edge service.

## Run

```bash
npm install
npm run dev
```

To run the desktop shell instead of the browser renderer:

```bash
npm run electron:dev
```

Start the Java backend separately from its own IntelliJ project before wiring live data. The renderer only talks to the narrow preload bridge; Edge REST/SSE work belongs in the Electron main process. Configure the loopback endpoint with `AISURV_EDGE_BASE_URI`.

## Current UI surface

The current build includes the glassmorphism app shell, dashboard, live monitor, event log, incident review, camera management, AI settings, audit log, users and roles, system health, settings, reports, and capability-aware placeholder pages. Local fixture data keeps the presentation layer usable before the fixed backend contract is connected.
