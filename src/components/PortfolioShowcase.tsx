'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, ArrowRight } from 'lucide-react';
import { supabase, PortfolioProject } from '@/lib/supabase';

const FALLBACK_PROJECTS: PortfolioProject[] = [
  {
    id: 'p1',
    title: 'PayFlow NG — Merchant Checkout & Ledger UI',
    industry: 'Fintech & Payments',
    summary:
      'Responsive payment status portal, transaction history filters, and instant settlement breakdown built with smooth card transitions.',
    highlight_metric: 'Sub-second UI feedback',
    live_url: 'https://ernesisera.vercel.app',
    cover_image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'p2',
    title: 'KoraMart — Multi-Category Retail Storefront',
    industry: 'E-Commerce & Retail',
    summary:
      'Fast mobile shopping catalog with category filtering, cart drawer, and direct WhatsApp order confirmation flow.',
    highlight_metric: 'Mobile-first cart & checkout',
    live_url: 'https://ernesisera.vercel.app',
    cover_image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'p3',
    title: 'CareBridge Clinic — Appointment & Care Hub',
    industry: 'Healthcare & Clinics',
    summary:
      'Patient-friendly service directory, care overview, and frictionless appointment request flow.',
    highlight_metric: 'Streamlined patient intake',
    live_url: 'https://ernesisera.vercel.app',
    cover_image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    created_at: new Date().toISOString(),
  },
  {
    id: 'p4',
    title: 'HavenGrid Estates — Property Showcase',
    industry: 'Real Estate & Construction',
    summary:
      'Visual property cards, inspection booking requests, and structured listing highlights for buyers and investors.',
    highlight_metric: 'High-clarity listing showcase',
    live_url: 'https://ernesisera.vercel.app',
    cover_image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    featured: true,
    created_at: new Date().toISOString(),
  },
];

export default function PortfolioShowcase() {
  const [projects, setProjects] = useState<PortfolioProject[]>(FALLBACK_PROJECTS);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');

  useEffect(() => {
    async function loadProjects() {
      const { data } = await supabase
        .from('portfolio_projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (data && data.length > 0) {
        setProjects(data as PortfolioProject[]);
      }
    }
    loadProjects();
  }, []);

  const industries = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.industry)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedIndustry === 'All') return projects;
    return projects.filter((p) => p.industry === selectedIndustry);
  }, [projects, selectedIndustry]);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              <Sparkles className="h-4 w-4" />
              Selected Builds & Concepts
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Crafted Across Real Business Workflows
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Filter by sector to see how layouts, animations, and customer
              journeys adapt to different industries.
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

        {/* Industry Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {industries.map((ind) => {
            const active = selectedIndustry === ind;
            return (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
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

        {/* Projects Grid */}
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden bg-slate-900">
                <img
                  src={
                    project.cover_image ||
                    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80'
                  }
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                    {project.industry}
                  </span>
                  <span className="rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-bold text-white">
                    {project.highlight_metric}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
                    >
                      Preview
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {project.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}