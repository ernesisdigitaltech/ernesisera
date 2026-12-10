'use client';

import React from 'react';
import Link from 'next/link';
import { PhoneCall, ShieldCheck } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      {/* ADDED: pb-28 on mobile to clear the bottom nav and WhatsApp button */}
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-28 sm:px-6 md:pb-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand & CAC */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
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
                  Ernesis Digital Tech · RC: 8973157
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Conversational, high-motion, and mobile-first websites and web
              applications engineered for businesses across every industry.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                CAC Verified Business
              </div>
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

          {/* Direct Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Line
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
              Available Monday - Saturday
            </p>
          </div>
        </div>

        {/* CHANGED: Stacked on mobile, row on desktop */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 md:flex-row md:justify-between">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Ernesisera · Ernesis Digital Tech. All rights reserved.
          </p>
          
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}