'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, Wifi } from 'lucide-react';
import { triggerTapHaptic } from '@/components/NativeCapacitorBridge';

export default function NetworkStatusBanner() {
  const [isOffline, setIsOffline] = useState(false);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleOffline = () => {
      setShowReconnected(false);
      setIsOffline(true);
      triggerTapHaptic();
    };

    const handleOnline = () => {
      setIsOffline(false);
      setShowReconnected(true);
      const timer = setTimeout(() => setShowReconnected(false), 3000);
      return () => clearTimeout(timer);
    };

    if (!navigator.onLine) {
      setIsOffline(true);
    }

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          initial={{ y: -48, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -48, opacity: 0 }}
          role="status"
          aria-live="polite"
          className="fixed inset-x-0 top-16 z-50 mx-auto flex w-fit max-w-[92vw] items-center gap-2 rounded-full border border-amber-300/80 bg-slate-950/95 px-4 py-2 text-xs font-bold text-amber-300 shadow-lg backdrop-blur-md"
        >
          <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>You&apos;re offline — reconnect to submit forms or load live updates.</span>
        </motion.div>
      )}

      {!isOffline && showReconnected && (
        <motion.div
          initial={{ y: -48, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -48, opacity: 0 }}
          role="status"
          aria-live="polite"
          className="fixed inset-x-0 top-16 z-50 mx-auto flex w-fit max-w-[92vw] items-center gap-2 rounded-full border border-emerald-400/50 bg-slate-950/95 px-4 py-2 text-xs font-bold text-emerald-300 shadow-lg backdrop-blur-md"
        >
          <Wifi className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span>Back online</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}