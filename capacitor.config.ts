import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cinelux.app',
  appName: 'WatchPick',
  webDir: 'www',
  backgroundColor: '#070B14',
  server: {
    url: 'https://soker1907.github.io/Cinelux-android/www/',
    cleartext: false
  },
  android: {
    backgroundColor: '#070B14'
  }
};

export default config;
