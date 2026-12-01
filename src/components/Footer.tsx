'use client';

import React from 'react';
import Link from 'next/link';
import { PhoneCall, ShieldCheck } from 'lucide-react'; // Removed Code2
import { useCurrency } from '@/context/CurrencyContext';

export default function Footer() {
  const { currency, setCurrency } = useCurrency();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand & CAC */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              {/* CHANGED: Replaced Code2 with logo.png */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                <img
                  src="/images/logo.png"
                  alt="Ernesisera Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <span className="text-lg font-extrabold text-white">
                  Ernesis<span className="text-indigo-400">era</span>
                </span>
                <span className="block text-xs text-slate-400">
                  Operated by Ernesis Digital Tech (CAC Registered)
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Conversational, high-motion, and mobile-first websites and web
              applications engineered for businesses across every industry.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              Ernesis Digital Tech · CAC Verified Business
            </div>
          </div>

          {/* Explore - SHORTENED TEXTS */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/pricing" className="hover:text-white transition">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/final-year" className="text-indigo-400 hover:text-indigo-300 transition">
                  Final Year
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition">
                  Support Form
                </Link>
              </li>
              <li>
                <Link href="/track" className="text-emerald-400 hover:text-emerald-300 transition">
                  Track Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Currency - SPACED OUT */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Line & Currency
            </h4>
            <a
              href="https://wa.me/2348169486462"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
            >
              <PhoneCall className="h-4 w-4" />
              +234 816 948 6462
            </a>

            {/* Added mt-6 to step down the switcher */}
            <div className="mt-6 inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCurrency('NGN')}
                className={`rounded-lg px-3 py-1.5 transition ${
                  currency === 'NGN'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Naira (₦)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`rounded-lg px-3 py-1.5 transition ${
                  currency === 'USD'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Dollar ($)
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ernesisera · Ernesis Digital Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}