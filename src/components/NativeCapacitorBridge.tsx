'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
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
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let isMounted = true;
    const listenerHandles: Array<{ remove: () => Promise<void> }> = [];

    (async () => {
      try {
        await StatusBar.setStyle({ style: Style.Light });
        if (Capacitor.getPlatform() === 'android') {
          await StatusBar.setBackgroundColor({ color: '#ffffff' });
        }
      } catch {
        // Ignore on unsupported Android versions
      }

      if (Capacitor.getPlatform() === 'android') {
        const backHandle = await App.addListener('backButton', ({ canGoBack }) => {
          if (canGoBack && window.history.length > 1) {
            window.history.back();
          } else if (pathname && pathname !== '/') {
            router.push('/');
          } else {
            App.exitApp();
          }
        });
        if (isMounted) {
          listenerHandles.push(backHandle);
        } else {
          await backHandle.remove();
        }
      }

      const urlOpenHandle = await App.addListener('appUrlOpen', ({ url }) => {
        try {
          const parsed = new URL(url);
          const targetPath = `${parsed.pathname}${parsed.search}`;
          if (targetPath) {
            router.replace(targetPath);
          }
        } catch {
          // Ignore malformed deep links
        }
      });

      if (isMounted) {
        listenerHandles.push(urlOpenHandle);
      } else {
        await urlOpenHandle.remove();
      }
    })();

    return () => {
      isMounted = false;
      listenerHandles.forEach((h) => {
        h.remove().catch(() => {});
      });
    };
  }, [pathname, router]);

  return null;
}