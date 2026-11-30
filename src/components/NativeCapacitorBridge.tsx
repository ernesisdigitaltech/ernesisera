'use client';

import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Share } from '@capacitor/share';

export async function triggerTapHaptic(
  style: ImpactStyle = ImpactStyle.Light
): Promise<void> {
  try {
    if (Capacitor.isNativePlatform()) {
      await Haptics.impact({ style });
    }
  } catch {
    // Ignore on unsupported devices/web
  }
}

export async function triggerSuccessHaptic(): Promise<void> {
  try {
    if (Capacitor.isNativePlatform()) {
      await Haptics.notification({ type: NotificationType.Success });
    }
  } catch {
    // Ignore on unsupported devices/web
  }
}

export async function shareNativeOrWeb(options: {
  title: string;
  text: string;
  url: string;
}): Promise<'shared' | 'copied' | 'cancelled'> {
  try {
    if (Capacitor.isNativePlatform()) {
      await Share.share(options);
      return 'shared';
    }

    if (typeof navigator !== 'undefined' && navigator.share) {
      await navigator.share(options);
      return 'shared';
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(`${options.title} — ${options.url}`);
      return 'copied';
    }
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return 'cancelled';
    }
  }
  return 'cancelled';
}

export default function NativeCapacitorBridge() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    (async () => {
      try {
        await StatusBar.setStyle({ style: Style.Light });
        if (Capacitor.getPlatform() === 'android') {
          await StatusBar.setBackgroundColor({ color: '#ffffff' });
        }
      } catch {
        // Older/newer Android versions may ignore or handle status bar colors natively
      }
    })();
  }, []);

  return null;
}