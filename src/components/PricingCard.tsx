'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Clock, ArrowUpRight, Star } from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';
import { PricingTier } from '@/lib/supabase';

interface PricingCardProps {
  tier: PricingTier;
  index?: number;
}

export default function PricingCard({ tier, index = 0 }: PricingCardProps) {
  const { currency, formatPrice, rate } = useCurrency();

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
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black tracking-tight text-slate-950">
              {formatPrice(tier.price_ngn)}
            </span>
            <span className="text-xs font-medium text-slate-500">starting</span>
          </div>
          <p className="mt-1 text-xs font-medium text-emerald-700">
            {secondaryLabel} · Rate: ₦1,500 = $1
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Clock className="h-3.5 w-3.5 text-indigo-500" />
            Est. delivery: {tier.delivery_timeline}
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          {(tier.features || []).map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={`/support?tier=${encodeURIComponent(tier.name)}`}
        className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition ${
          tier.is_popular
            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-700'
            : 'bg-slate-900 text-white hover:bg-indigo-600'
        }`}
      >
        Select {tier.name.split(' ')[0]}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </motion.div>
  );
}