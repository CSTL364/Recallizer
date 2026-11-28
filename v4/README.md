# Recallizer v4 alpha 1

Isolated Svelte/Capacitor navigation prototype. Legacy app remains at repository root. No progress migration or learning features yet.

Requires Node 20+ and Android Studio/JDK 21 for Capacitor 7.

```sh
cd v4
npm install
npm run dev
```

Android: `npm run build`, `npx cap add android`, `npx cap sync android`, `npx cap open android`. Test hardware Back in a test session and across tabs. The package ID is provisional and differs from existing TWA packages. Export legacy backup before switching; import is not implemented yet.

## Alpha 2
The original learning interface is bundled in a same-origin compatibility frame by predev/prebuild. Native Back is routed to the learning workspace. This is transitional, not a component rewrite. Service worker updates are disabled in this build. Existing browser data is only accessible if the origin matches; use backup/restore for transfer. Restart Vite after changes to legacy source files.
