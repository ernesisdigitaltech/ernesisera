'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, XCircle, RotateCcw, ShieldCheck, Code2, ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    id: 'aff',
    industry: 'Sports & Community',
    title: 'Abeugo Football Federation',
    frontImage: '/images/aff-preview.png',
    status: 'live',
    liveUrl: 'https://aff-league.vercel.app',
    before: 'No central hub for league fixtures, standings, or player stats.',
    after: [
      'Live league table & fixtures',
      'Player statistics database',
      'Official news & announcements',
      'Fully responsive mobile design',
    ],
  },
  {
    id: 'daytips',
    industry: 'Sports Betting & SaaS',
    title: 'Day Tips Predictions',
    frontImage: '/images/daytips-preview.png',
    status: 'live',
    liveUrl: 'https://getdaytips.com',
    before: 'Tips were scattered across Telegram groups and hard to verify.',
    after: [
      'Daily booking codes dashboard',
      'Coin-based unlock system',
      'Secure admin chat portal',
      'Automated win/loss tracking',
    ],
  },
  {
    id: 'wellsvest',
    industry: 'Fintech & Investment',
    title: 'Wellsvest Holdings',
    frontImage: '/images/wellsvest-preview.png',
    status: 'live',
    liveUrl: 'https://wellsvestholdings.com',
    before: 'Complex investment portfolios were hard to track and manage.',
    after: [
      'Secure user authentication',
      'Real-time portfolio tracking',
      'Deposit & withdrawal logic',
      'Interactive financial charts',
    ],
  },
  {
    id: 'ecommerce',
    industry: 'E-Commerce & Retail',
    title: 'Multi-Category Storefront',
    frontImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    status: 'concept',
    liveUrl: null,
    before: 'Confusing navigation, hard-to-find products, and a 5-step checkout process.',
    after: [
      'Smart category filtering',
      'Direct WhatsApp order flow',
      'Mobile-optimized grids',
      '1-click cart drawer',
    ],
  },
];

export default function PortfolioShowcase() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [flippedCard, setFlippedCard] = useState<string | null>(null);

  const industries = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.industry)))];

  const filtered = selectedIndustry === 'All' 
    ? PROJECTS 
    : PROJECTS.filter((p) => p.industry === selectedIndustry);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              Verified Portfolio
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Real Businesses. Real Results.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              We don't just build concepts. Click any card to flip it, see the engineering challenge, and visit the live site.
            </p>
          </div>

          <Link
            href="/support"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-600"
          >
            Request a Custom Build
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {industries.map((ind) => {
            const active = selectedIndustry === ind;
            return (
              <button
                key={ind}
                type="button"
                onClick={() => {
                  setSelectedIndustry(ind);
                  setFlippedCard(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                }`}
              >
                {ind}
              </button>
            );
          })}
        </div>

        {/* 3D Flip Cards Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {filtered.map((project) => {
            const isFlipped = flippedCard === project.id;
            return (
              // CHANGED: Increased height on mobile (h-[420px]) to fit text, smaller on desktop
              <div
                key={project.id}
                className="group relative h-[420px] w-full cursor-pointer select-none sm:h-[360px]"
                style={{ perspective: '1500px' }}
                onClick={() => setFlippedCard(isFlipped ? null : project.id)}
              >
                <motion.div
                  className="relative h-full w-full"
                  initial={false}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* FRONT OF CARD (Image) */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-900 shadow-sm"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <img
                      src={project.frontImage}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top opacity-90 transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-5 sm:p-6">
                      <div className="flex items-end justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          {/* CHANGED: Smaller, wrapping badges for mobile */}
                          <div className="mb-3 flex flex-wrap gap-1.5">
                            <span className="rounded-full bg-indigo-500/90 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm sm:text-xs">
                              {project.industry}
                            </span>
                            {project.status === 'live' ? (
                              <span className="rounded-full bg-emerald-500/90 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm sm:text-xs">
                                Live Client
                              </span>
                            ) : (
                              <span className="rounded-full bg-blue-500/90 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm sm:text-xs">
                                Concept Build
                              </span>
                            )}
                          </div>
                          {/* CHANGED: Responsive title size */}
                          <h3 className="text-lg font-extrabold leading-tight text-white sm:text-xl">
                            {project.title}
                          </h3>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-slate-900 sm:h-10 sm:w-10">
                          <RotateCcw className="h-4 w-4 sm:h-5 sm:w-5" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BACK OF CARD (Details) */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-indigo-200 bg-white p-5 shadow-xl sm:p-7"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-black text-slate-900 line-clamp-1 sm:text-lg">{project.title}</h3>
                          {project.status === 'live' ? (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-emerald-800 sm:px-2 sm:text-[10px]">
                              <ShieldCheck className="h-3 w-3" /> Verified
                            </span>
                          ) : (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-blue-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-blue-800 sm:px-2 sm:text-[10px]">
                              <Code2 className="h-3 w-3" /> Demo
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-3">
                        <p className="flex items-center gap-1.5 text-[11px] font-bold text-rose-600 mb-1 sm:text-xs">
                          <XCircle className="h-3.5 w-3.5" /> The Problem:
                        </p>
                        <p className="text-[12px] text-slate-600 italic leading-snug sm:text-[13px]">"{project.before}"</p>
                      </div>

                      <div className="mt-3">
                        <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 mb-2 sm:text-xs">
                          <CheckCircle2 className="h-3.5 w-3.5" /> The Solution:
                        </p>
                        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2">
                          {project.after.map((feature, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[11px] font-semibold text-slate-700 sm:text-[12px]">
                              <span className="text-emerald-500 mt-0.5">✓</span> {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Button to visit the live site */}
                    <div className="mt-3 sm:mt-4">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-600 sm:py-3 sm:text-sm"
                        >
                          Visit Live Site <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </a>
                      ) : (
                        <Link
                          href={`/support?tier=${encodeURIComponent(project.industry)}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 sm:py-3 sm:text-sm"
                        >
                          Request This Template
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}