'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

// Hardcoded industry data with Before/After details
const INDUSTRY_TEMPLATES = [
  {
    id: 'fintech',
    industry: 'Fintech & Payments',
    title: 'Merchant Checkout & Ledger UI',
    frontImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    before: 'Clunky forms, hidden fees, slow load times, and no transaction feedback.',
    after: [
      'Instant transaction status',
      'Smooth card transitions',
      'Sub-second UI feedback',
      'Secure mobile checkout flow',
    ],
  },
  {
    id: 'ecommerce',
    industry: 'E-Commerce & Retail',
    title: 'Multi-Category Storefront',
    frontImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    before: 'Confusing navigation, hard-to-find products, and a 5-step checkout process.',
    after: [
      'Smart category filtering',
      'Direct WhatsApp order flow',
      'Mobile-optimized grids',
      '1-click cart drawer',
    ],
  },
  {
    id: 'healthcare',
    industry: 'Healthcare & Clinics',
    title: 'Patient Appointment Hub',
    frontImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    before: 'Outdated directory, phone-only bookings, and poor mobile experience.',
    after: [
      'Frictionless appointment requests',
      'Clear doctor profiles',
      'Mobile-friendly patient intake',
      'Integrated maps & directions',
    ],
  },
  {
    id: 'realestate',
    industry: 'Real Estate',
    title: 'Property Showcase & Booking',
    frontImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    before: 'Low-quality images, no virtual tours, and buyers have to call for details.',
    after: [
      'High-resolution property cards',
      'Inspection booking requests',
      'Structured listing highlights',
      'Investor-focused data',
    ],
  },
];

export default function PortfolioShowcase() {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [flippedCard, setFlippedCard] = useState<string | null>(null);

  const industries = ['All', ...INDUSTRY_TEMPLATES.map((t) => t.industry)];

  const filtered = selectedIndustry === 'All' 
    ? INDUSTRY_TEMPLATES 
    : INDUSTRY_TEMPLATES.filter((p) => p.industry === selectedIndustry);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              Selected Builds & Concepts
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Crafted Across Real Business Workflows
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Filter by sector to see how our designs solve specific industry problems. <strong className="text-slate-800">Click any card</strong> to flip it and see the "Before & After".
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
                  setFlippedCard(null); // Reset flips when changing filters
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
              <div
                key={project.id}
                className="group relative h-[340px] w-full cursor-pointer select-none"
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
                      className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="rounded-full bg-indigo-500/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                            {project.industry}
                          </span>
                          <h3 className="mt-2 text-xl font-extrabold text-white">
                            {project.title}
                          </h3>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-slate-900">
                          <RotateCcw className="h-5 w-5" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BACK OF CARD (Details) */}
                  <div
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-indigo-200 bg-white p-7 shadow-xl"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <h3 className="text-lg font-black text-slate-900">{project.industry} Template</h3>
                        <span className="text-[10px] font-extrabold uppercase text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">Case Study</span>
                      </div>
                      
                      <div className="mt-4">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-rose-600 mb-1.5">
                          <XCircle className="h-4 w-4" /> The Problem (Before):
                        </p>
                        <p className="text-[13px] text-slate-600 italic leading-snug">"{project.before}"</p>
                      </div>

                      <div className="mt-4">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 mb-2">
                          <CheckCircle2 className="h-4 w-4" /> Our Solution (After):
                        </p>
                        <ul className="grid grid-cols-2 gap-2">
                          {project.after.map((feature, i) => (
                            <li key={i} className="flex items-start gap-1.5 text-[12px] font-semibold text-slate-700">
                              <span className="text-emerald-500 mt-0.5">✓</span> {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 p-3">
                      <p className="text-[10px] font-bold text-slate-500">Want this for your business?</p>
                      <Link
                        href={`/support?tier=${encodeURIComponent(project.industry)}`}
                        onClick={(e) => e.stopPropagation()} // Prevent flip when clicking link
                        className="text-xs font-bold text-indigo-600 hover:underline"
                      >
                        Get a Quote →
                      </Link>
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