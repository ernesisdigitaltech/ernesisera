'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Calculator,
  Check,
  MessageCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PricingTier } from '@/lib/supabase';
import { useCurrency } from '@/context/CurrencyContext';
import { formatDualCurrencyHint } from '@/lib/formatMoney';

interface AddOnOption {
  id: string;
  label: string;
  description: string;
  priceNgn: number;
  extraDays: number;
}

const ADD_ONS: AddOnOption[] = [
  {
    id: 'payments',
    label: 'Paystack / Flutterwave / Card Checkout',
    description: 'Accept Naira & global card payments with automated order alerts.',
    priceNgn: 150000,
    extraDays: 4,
  },
  {
    id: 'admin_cms',
    label: 'Custom Admin & Content Manager',
    description: 'Edit listings, products, banners, or bookings from a clean panel.',
    priceNgn: 225000,
    extraDays: 6,
  },
  {
    id: 'blog_seo',
    label: 'Blog Engine + Technical SEO Setup',
    description: 'Publish articles with metadata, sitemap, and search indexing.',
    priceNgn: 90000,
    extraDays: 3,
  },
  {
    id: 'whatsapp_crm',
    label: 'Smart WhatsApp & Lead Pipeline',
    description: 'Structured inquiry routing + instant WhatsApp handoff templates.',
    priceNgn: 75000,
    extraDays: 2,
  },
  {
    id: 'android_apk',
    label: 'Capacitor Android APK Wrapper',
    description: 'Package your web app into an installable Android APK build.',
    priceNgn: 180000,
    extraDays: 5,
  },
];

interface CostEstimatorProps {
  tiers: PricingTier[];
}

export default function CostEstimator({ tiers }: CostEstimatorProps) {
  const { currency, formatPrice } = useCurrency();
  const [selectedTierId, setSelectedTierId] = useState<string>(
    tiers[1]?.id || tiers[0]?.id || ''
  );
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([
    'whatsapp_crm',
  ]);

  const activeTier = useMemo(
    () => tiers.find((t) => t.id === selectedTierId) || tiers[0],
    [tiers, selectedTierId]
  );

  function toggleAddOn(id: string) {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const selectedAddOns = useMemo(
    () => ADD_ONS.filter((a) => selectedAddOnIds.includes(a.id)),
    [selectedAddOnIds]
  );

  const totalNgn = useMemo(() => {
    const base = activeTier?.price_ngn || 0;
    const extras = selectedAddOns.reduce((sum, item) => sum + item.priceNgn, 0);
    return base + extras;
  }, [activeTier, selectedAddOns]);

  const estimatedExtraDays = useMemo(
    () => selectedAddOns.reduce((sum, item) => sum + item.extraDays, 0),
    [selectedAddOns]
  );

  const summaryText = useMemo(() => {
    const addonNames =
      selectedAddOns.length > 0
        ? selectedAddOns.map((a) => a.label).join(', ')
        : 'No extra add-ons';
    return `Package: ${activeTier?.name || 'Custom'} | Add-ons: ${addonNames} | Est. Total: ${formatPrice(
      totalNgn
    )} (${formatDualCurrencyHint(totalNgn, currency)})`;
  }, [activeTier, selectedAddOns, totalNgn, formatPrice, currency]);

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2348169486462';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Ernesisera (Ernesis Digital Tech)! Here is my project scope estimate:\n${summaryText}`
  )}`;

  const supportHref = `/support?tier=${encodeURIComponent(
    activeTier?.name || 'Custom Web App & Portals'
  )}&scope=${encodeURIComponent(summaryText)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      className="mt-20 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700">
            <Calculator className="h-3.5 w-3.5" />
            Interactive Scope & Cost Estimator
          </span>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Build Your Custom Estimate
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select a starting category and toggle add-ons to preview your
            estimated total in Naira or US Dollars.
          </p>
        </div>

        <div className="rounded-2xl bg-indigo-50 px-4 py-3 text-xs font-semibold text-indigo-800">
          Live rate: <strong>₦1,500 = $1 USD</strong>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Base Category + Add-ons */}
        <div className="space-y-8 lg:col-span-7">
          {/* Step 1: Base Category */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              1. Choose Base Website Category
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {tiers.map((tier) => {
                const isSelected = tier.id === activeTier?.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20'
                        : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-extrabold text-slate-900">
                        {tier.name}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                        {tier.tagline}
                      </p>
                    </div>
                    <p className="mt-3 text-sm font-black text-indigo-600">
                      {formatPrice(tier.price_ngn)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Add-ons */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              2. Optional Add-Ons & Capabilities
            </h3>
            <div className="mt-3 space-y-3">
              {ADD_ONS.map((addon) => {
                const checked = selectedAddOnIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition ${
                      checked
                        ? 'border-emerald-500 bg-emerald-50/50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          checked
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {addon.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {addon.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-extrabold text-slate-800">
                      +{formatPrice(addon.priceNgn)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Summary Card */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl bg-slate-950 p-7 text-white shadow-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <Sparkles className="h-4 w-4" />
              Estimated Summary
            </div>

            <div className="mt-5 space-y-3 border-b border-slate-800 pb-5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-300">
                  {activeTier?.name || 'Base Package'}
                </span>
                <span className="font-bold text-white">
                  {formatPrice(activeTier?.price_ngn || 0)}
                </span>
              </div>

              {selectedAddOns.map((addon) => (
                <div
                  key={addon.id}
                  className="flex items-center justify-between gap-2 text-xs text-slate-300"
                >
                  <span>+ {addon.label}</span>
                  <span className="font-semibold text-emerald-400">
                    +{formatPrice(addon.priceNgn)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <p className="text-xs text-slate-400">Estimated Total ({currency})</p>
              <p className="mt-1 text-4xl font-black tracking-tight text-white">
                {formatPrice(totalNgn)}
              </p>
              <p className="mt-1 text-xs font-medium text-emerald-400">
                {formatDualCurrencyHint(totalNgn, currency)}
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Base timeline: <strong>{activeTier?.delivery_timeline || '2 - 3 Weeks'}</strong>
                {estimatedExtraDays > 0
                  ? ` + ~${estimatedExtraDays} days for selected add-ons`
                  : ''}
              </p>
            </div>

            <div className="mt-7 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                Send Estimate on WhatsApp
              </a>

              <Link
                href={supportHref}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-500"
              >
                Continue to Support Form
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              Final pricing may adjust based on exact custom workflows. Issued by
              Ernesis Digital Tech (CAC).
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}