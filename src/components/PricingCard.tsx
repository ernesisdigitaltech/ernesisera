'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Clock, ArrowUpRight, Star, ShieldCheck, Gift } from 'lucide-react'; // <-- ADDED ShieldCheck & Gift
import { useCurrency } from '@/context/CurrencyContext';
import { PricingTier } from '@/lib/supabase';

interface PricingCardProps {
  tier: PricingTier;
  index?: number;
}

export default function PricingCard({ tier, index = 0 }: PricingCardProps) {
  const { currency, formatPrice, rate } = useCurrency();

  // Check if this tier is using the Setup + Retainer model
  const isRetainer = 
    tier.setup_price_ngn !== null && 
    tier.monthly_retainer_ngn !== null;

  const basePrice = isRetainer ? tier.setup_price_ngn! : tier.price_ngn;
  const depositPrice = basePrice / 2;

  // Separate standard features from freebies based on the 🎁 emoji
  const standardFeatures = (tier.features || []).filter((f) => !f.startsWith('🎁'));
  const freebies = (tier.features || []).filter((f) => f.startsWith('🎁'));

  const secondaryLabel =
    currency === 'NGN'
      ? `≈ $${(tier.price_ngn / rate).toLocaleString('en-US', {
          maximumFractionDigits: 2,
        })} USD`
      : `≈ ₦${tier.price_ngn.toLocaleString('en-NG')} NGN`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className={`group relative flex flex-col justify-between rounded-3xl border p-7 transition-all duration-300 ${
        tier.is_popular
          ? 'border-indigo-500 bg-gradient-to-b from-indigo-50/60 via-white to-white shadow-xl shadow-indigo-500/10'
          : 'border-slate-200/90 bg-white shadow-sm hover:border-indigo-300 hover:shadow-xl hover:shadow-slate-900/5'
      }`}
    >
      {tier.is_popular && (
        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
          <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
          Most Requested
        </span>
      )}

      <div>
        <h3 className="mt-3 text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">
          {tier.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {tier.tagline}
        </p>

        <div className="mt-6 border-y border-slate-100 py-5">
          {/* Conditional rendering for Retainer vs One-off pricing */}
          {isRetainer ? (
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black tracking-tight text-slate-950">
                  {formatPrice(tier.setup_price_ngn!)}
                </span>
                <span className="text-xs font-medium text-slate-500">setup</span>
              </div>
              <div className="mt-1 flex items-baseline gap-1 text-sm font-bold text-indigo-600">
                <span>+ {formatPrice(tier.monthly_retainer_ngn!)}/mo</span>
                <span className="text-xs font-medium text-slate-500">retainer</span>
              </div>
            </div>
          ) : (
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black tracking-tight text-slate-950">
                {formatPrice(tier.price_ngn)}
              </span>
              <span className="text-xs font-medium text-slate-500">starting</span>
            </div>
          )}
        
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Clock className="h-3.5 w-3.5 text-indigo-500" />
            Est. delivery: {tier.delivery_timeline}
          </div>
        </div>

        {/* Standard Features */}
        <ul className="mt-6 space-y-3">
          {standardFeatures.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        {/* Bundled Freebies Section */}
        {freebies.length > 0 && (
          <div className="mt-5 rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
            <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              <Gift className="h-4 w-4 text-emerald-600" />
              Included Free (Value: ₦20,000+)
            </h4>
            <ul className="mt-2 space-y-2">
              {freebies.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs font-bold text-emerald-700">
                  <span className="text-emerald-500">✓</span>
                  <span>{feat.replace('🎁 FREE: ', '')}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        {/* 50/50 Payment Trust Banner */}
        <div className="mb-4 mt-6 rounded-xl border border-indigo-100 bg-indigo-50 p-3">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-800">
            <ShieldCheck className="h-4 w-4 text-indigo-600" />
            Flexible Payment Plan
          </div>
          <p className="mt-1 text-[11px] font-medium leading-relaxed text-indigo-700">
            Pay <strong className="font-extrabold">{formatPrice(depositPrice)}</strong> now to start. The remaining 50% is due only when your project is ready to launch.
          </p>
        </div>

        <Link
          href={`/support?tier=${encodeURIComponent(tier.name)}`}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition ${
            tier.is_popular
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-700'
              : 'bg-slate-900 text-white hover:bg-indigo-600'
          }`}
        >
          Select {tier.name.split(' ')[0]}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}