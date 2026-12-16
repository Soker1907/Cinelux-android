import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.soker.cinelux',
  appName: 'WatchPick',
  webDir: 'www',
  android: {
    backgroundColor: '#070B14'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      backgroundColor: '#070B14',
      showSpinner: false
    }
  }
};

export default config;
