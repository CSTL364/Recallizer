# Recallizer v4 alpha 1

Isolated Svelte/Capacitor navigation prototype. Legacy app remains at repository root. No progress migration or learning features yet.

Requires Node 20+ and Android Studio/JDK 21 for Capacitor 7.

```sh
cd v4
npm install
npm run dev
```

Android: `npm run build`, `npx cap add android`, `npx cap sync android`, `npx cap open android`. Test hardware Back in a test session and across tabs. The package ID is provisional and differs from existing TWA packages. Export legacy backup before switching; import is not implemented yet.
