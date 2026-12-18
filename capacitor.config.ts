import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.co.dairyhub',
  appName: 'Dairy Hub',
  webDir: 'out',
  server: {
    // Live mode: the app always loads the latest deployed web build, so
    // every Vercel deployment reaches app users automatically without a
    // Play Store update. The bundled webDir is only the offline fallback.
    url: 'https://dairyhub.vercel.app',
    cleartext: false,
    errorPath: 'offline.html',
    allowNavigation: [
      'dairyhub.vercel.app',
      'dhenuguide.firebaseapp.com',
      '*.firebaseapp.com',
      'accounts.google.com',
      '*.google.com',
    ],
  },
  plugins: {
    FirebaseAuthentication: {
      skipNativeAuth: false,
      providers: ["google.com"]
    }
  }
};

export default config;
