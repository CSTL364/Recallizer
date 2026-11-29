# Recallizer

**v4.0.0-alpha.35 — Public Alpha**

Recallizer is an Android learning and memorization app with recall sessions, mathematics practice, progress tracking and seven appearance modes.

## Release highlights

- Hold to complete groups with persistent undo.
- Two-tap item reset and swipe-dismiss completion notifications.
- Session exits return to Recall or Study.
- Signed OTA updates install on idle dashboards.
- In-app update history in Settings.

## Codebase

- `main`: public Android codebase
- `dev`: upcoming changes
- `legacy-pwa`: archived original web app
- `v4-svelte`: previous development branch

The Android app lives in `v4/` and uses Svelte and Capacitor with the existing web learning engine. Root web assets are still required by the build.

## Build

From `v4/`, run `npm install` and `npm run build`. See [Android setup](v4/README.md).

## Updates

Use the Recallizer OTA workflow on `main`, choosing `dev` or `public`. Public builds use `main`; development builds use `dev`. Existing signed OTA endpoints are unchanged.

This is experimental software. Recovery testing and third-party content licensing review remain pending.
