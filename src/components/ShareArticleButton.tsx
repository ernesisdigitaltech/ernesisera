'use client';

import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import {
  shareNativeOrWeb,
  triggerTapHaptic,
} from '@/components/NativeCapacitorBridge';

interface ShareArticleButtonProps {
  title: string;
  excerpt: string;
  slug: string;
}

export default function ShareArticleButton({
  title,
  excerpt,
  slug,
}: ShareArticleButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied'>('idle');

  async function handleShare() {
    await triggerTapHaptic();

    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL ||
      (typeof window !== 'undefined' ? window.location.origin : 'https://ernesisera.vercel.app');
    const url = `${baseUrl.replace(/\/$/, '')}/blog/${slug}`;

    const result = await shareNativeOrWeb({
      title: `${title} · Ernesisera`,
      text: excerpt,
      url,
    });

    if (result === 'copied') {
      setStatus('copied');
      setTimeout(() => setStatus('idle'), 2200);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-600 active:scale-[0.98]"
    >
      {status === 'copied' ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          <span className="text-emerald-700">Link Copied</span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5 text-indigo-600" />
          <span>Share Article</span>
        </>
      )}
    </button>
  );
}