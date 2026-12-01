'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [showTip, setShowTip] = useState(false);

  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2348169486462';
  const defaultMsg = encodeURIComponent(
    'Hello Ernesisera (Ernesis Digital Tech)! I would like to discuss building a website.'
  );
  const whatsappUrl = `https://wa.me/${phone}?text=${defaultMsg}`;

  return (
    // CHANGED: bottom-24 on mobile to clear the bottom nav, md:bottom-5 on desktop
    <div className="fixed bottom-24 right-5 z-50 flex flex-col items-end gap-2 md:bottom-5">
      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="w-64 rounded-2xl border border-emerald-100 bg-white p-3.5 shadow-xl"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-semibold text-slate-900">
                Chat directly with Ernesisera
              </p>
              <button
                type="button"
                onClick={() => setShowTip(false)}
                className="text-slate-400 hover:text-slate-600"
                aria-label="Close prompt"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Have a project idea or quick question? Tap below to message on WhatsApp.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              Open WhatsApp Chat
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-35" />
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowTip(true)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          aria-label="Chat on WhatsApp"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 text-white shadow-lg shadow-emerald-600/30 transition"
        >
          <MessageCircle className="h-7 w-7 fill-white/15" />
        </motion.a>
      </div>
    </div>
  );
}