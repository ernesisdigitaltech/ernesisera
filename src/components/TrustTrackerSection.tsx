'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2, ArrowRight, LayoutDashboard } from 'lucide-react';

export default function TrustTrackerSection() {
  return (
    <section className="border-t border-slate-200/80 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          
          {/* Left: Copy & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-bold text-indigo-700">
              <LayoutDashboard className="h-3.5 w-3.5" />
              Exclusive Client Dashboard
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Never Guess What Stage Your Project Is In.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Most agencies ghost you after collecting a deposit. We are different. 
              When you build with Ernesisera, you get access to a live, private dashboard 
              where you can see exactly what we are working on.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Live progress percentage and milestone tracking',
                'Direct link to preview your site on our staging server',
                'Transparent balance and payment breakdown',
                'Developer notes so you know exactly what is being coded',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm font-semibold text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-800">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                No Ghosting. No Guessing.
              </div>
              <p className="mt-1 text-xs font-medium text-emerald-700">
                We treat your business like an enterprise client. You get full visibility from day one.
              </p>
            </div>
            
            <div className="mt-8">
              <Link
                href="/support"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-indigo-600"
              >
                Start Your Project Today
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Right: Visual Mockup of the Tracker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Background glow */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-200 to-emerald-200 opacity-30 blur-2xl" />
            
            {/* Tracker Card Mockup */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
              <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">Live Tracker</span>
                    <h3 className="text-sm font-bold text-slate-900">KoraMart E-Commerce</h3>
                  </div>
                  <span className="rounded-lg bg-slate-900 px-2 py-1 text-[10px] font-bold text-white">EDT-2026-42</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-500">Progress</p>
                    <p className="text-2xl font-black text-slate-900">65%</p>
                  </div>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-extrabold text-amber-800 uppercase">
                    Core Build
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-indigo-600" style={{ width: '65%' }} />
                </div>

                {/* Milestones */}
                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Discovery & Scope
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" /> UI Design & Motion
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600">
                    <div className="h-4 w-4 animate-pulse rounded-full border-2 border-indigo-600 bg-indigo-100" /> 
                    Core Build & Database (In Progress)
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                    <div className="h-4 w-4 rounded-full border-2 border-slate-200" /> Mobile QA & Client Review
                  </div>
                </div>

                {/* Staging Link */}
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Staging Preview</p>
                  <p className="mt-0.5 text-xs font-bold text-indigo-600 underline decoration-indigo-300">https://staging.koramart.com</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}