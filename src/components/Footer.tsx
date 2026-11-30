'use client';

import React from 'react';
import Link from 'next/link';
import { Code2, PhoneCall, ShieldCheck, Radar } from 'lucide-react'; // <-- ADDED Radar
import { useCurrency } from '@/context/CurrencyContext';

export default function Footer() {
  const { currency, setCurrency, rate } = useCurrency();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand & CAC */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 text-white">
                <Code2 className="h-5 w-5" />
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

          {/* Explore */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/pricing" className="hover:text-white transition">
                  Category Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About the Developer
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition">
                  Support & Project Form
                </Link>
              </li>

              {/* ADDED: Client project tracker */}
              <li>
                <Link
                  href="/track"
                  className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition"
                >
                  <Radar className="h-3.5 w-3.5" />
                  Track Your Project
                </Link>
              </li>

              <li>
                <Link href="/admin" className="text-indigo-400 hover:text-indigo-300 transition">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Currency */}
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
            <p className="mt-2 text-xs text-slate-400">
              Conversion rate: ₦{rate.toLocaleString()} = $1 USD
            </p>

            <div className="mt-4 inline-flex rounded-xl border border-slate-800 bg-slate-900 p-1 text-xs font-semibold">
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