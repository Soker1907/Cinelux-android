import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cinelux.app',
  appName: 'WatchPick',
  webDir: 'www',
  backgroundColor: '#070B14',
  server: {
    url: 'https://soker1907.github.io/Cinelux-android/www/',
    cleartext: false,
    androidScheme: 'https',
    allowNavigation: [
      'soker1907.github.io',
      '*.github.io'
    ]
  },
  android: {
    backgroundColor: '#070B14',
    allowMixedContent: true
  }
};

export default config;
