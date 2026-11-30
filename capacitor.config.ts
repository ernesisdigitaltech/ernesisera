import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.ernesisdigital.ernesisera',
  appName: 'Ernesisera',
  webDir: 'public',
  server: {
    url: process.env.CAPACITOR_SERVER_URL || 'https://ernesisera.vercel.app',
    cleartext: false,
  },
};

export default config;