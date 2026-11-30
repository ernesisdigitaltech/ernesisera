'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Search,
  CheckCircle2,
  Circle,
  ExternalLink,
  ShieldCheck,
  Clock,
  Wallet,
} from 'lucide-react';
import { supabase, ClientProject } from '@/lib/supabase';
import { useCurrency } from '@/context/CurrencyContext';
import { formatDualCurrencyHint } from '@/lib/formatMoney';

function TrackerContent() {
  const searchParams = useSearchParams();
  const initialCode = (searchParams.get('code') || '').trim().toUpperCase();

  const { currency, formatPrice } = useCurrency();
  const [codeInput, setCodeInput] = useState(initialCode || 'EDT-2026-01');
  const [project, setProject] = useState<ClientProject | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  async function lookupCode(rawCode: string) {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) return;

    setLoading(true);
    setNotFound(false);

    const { data, error } = await supabase
      .from('client_projects')
      .select('*')
      .eq('tracking_code', clean)
      .single();

    setLoading(false);

    if (error || !data) {
      setProject(null);
      setNotFound(true);
      return;
    }

    setProject(data as ClientProject);
  }

  useEffect(() => {
    lookupCode(codeInput);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    lookupCode(codeInput);
  }

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-extrabold text-indigo-700">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            Ernesis Digital Tech · Live Client Tracker
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Track Your Build Progress
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Enter your project tracking code (for example{' '}
            <button
              type="button"
              onClick={() => {
                setCodeInput('EDT-2026-01');
                lookupCode('EDT-2026-01');
              }}
              className="font-bold text-indigo-600 underline"
            >
              EDT-2026-01
            </button>
            ) to view milestones, staging preview, and balance.
          </p>
        </div>

        {/* Lookup Bar */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
              placeholder="Enter tracking code (e.g. EDT-2026-01)"
              className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm font-bold uppercase tracking-wider text-slate-900 shadow-sm outline-none focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? 'Checking...' : 'Check Status'}
          </button>
        </form>

        {notFound && (
          <div className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm font-semibold text-rose-700">
            No project matched code <strong>{codeInput}</strong>. Double-check your
            code or message Ernesisera on WhatsApp (+234 816 948 6462).
          </div>
        )}

        {/* Project Status Card */}
        {project && !notFound && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-9"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-extrabold tracking-wider text-white">
                    {project.tracking_code}
                  </span>
                  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                    Stage: {project.current_stage}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {project.industry}
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-black text-slate-950">
                  {project.project_title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Client: <strong>{project.client_name}</strong>
                </p>
              </div>

              {project.staging_url && (
                <a
                  href={project.staging_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
                >
                  Open Staging Link
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="uppercase tracking-wider text-slate-500">
                  Overall Completion
                </span>
                <span className="text-base font-black text-indigo-600">
                  {project.progress_percent}%
                </span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(0, project.progress_percent))}%` }}
                />
              </div>
            </div>

            {/* Milestones + Balance */}
            <div className="mt-8 grid gap-6 md:grid-cols-12">
              <div className="space-y-3 md:col-span-7">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Milestones
                </h3>
                {(project.milestones || []).map((m, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 rounded-2xl border p-3.5 text-sm ${
                      m.done
                        ? 'border-emerald-200 bg-emerald-50/50 text-slate-900'
                        : 'border-slate-200 bg-slate-50/50 text-slate-600'
                    }`}
                  >
                    {m.done ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <Circle className="h-5 w-5 shrink-0 text-slate-300" />
                    )}
                    <span className={m.done ? 'font-bold' : 'font-medium'}>
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 md:col-span-5">
                <div className="rounded-2xl bg-slate-950 p-5 text-white">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                    <Wallet className="h-4 w-4" />
                    Remaining Balance ({currency})
                  </div>
                  <p className="mt-2 text-3xl font-black">
                    {formatPrice(project.balance_ngn)}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    {formatDualCurrencyHint(project.balance_ngn, currency)}
                  </p>
                </div>

                {project.client_note && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Latest Developer Update
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {project.client_note}
                    </p>
                  </div>
                )}

                <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  Updated {new Date(project.updated_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-slate-500">Loading tracker...</div>}>
      <TrackerContent />
    </Suspense>
  );
}