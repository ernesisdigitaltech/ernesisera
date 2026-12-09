'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeftRight, HelpCircle, ShieldCheck, GraduationCap } from 'lucide-react';
import { supabase, PricingTier } from '@/lib/supabase';
import PricingCard from '@/components/PricingCard';
import CostEstimator from '@/components/CostEstimator';
import FaqAccordion from '@/components/FaqAccordion';
import { useCurrency } from '@/context/CurrencyContext';

const DEFAULT_TIERS: PricingTier[] = [
  {
    id: '1',
    category_slug: 'starter-sme',
    name: 'Business Starter',
    tagline: 'Perfect for freelancers, local vendors, and personal brands needing a fast online presence.',
    price_ngn: 99000,
    setup_price_ngn: null,
    monthly_retainer_ngn: null,
    delivery_timeline: '2 - 4 Days',
    features: [
      'Single-page responsive website',
      'WhatsApp chat integration',
      'Contact form & social links',
      'Basic SEO setup',
      '🎁 FREE: 1-Year .com.ng Domain',
      '🎁 FREE: 1-Year Fast Hosting',
    ],
    is_popular: false,
    sort_order: 1,
  },
  {
    id: '2',
    category_slug: 'corporate-industry',
    name: 'Corporate & SME',
    tagline: 'Tailored multi-section presence for clinics, real estate, schools & firms.',
    price_ngn: 225000,
    setup_price_ngn: null,
    monthly_retainer_ngn: null,
    delivery_timeline: '1 - 2 Weeks',
    features: [
      'Up to 5 custom pages',
      'Animated service & trust sections',
      'Blog or news publishing module',
      'On-page SEO & analytics ready',
      '🎁 FREE: 1-Year .com Domain & Hosting',
      '🎁 FREE: 1-Hour Admin Training Call',
      '🎁 FREE: WhatsApp Catalog Setup',
    ],
    is_popular: true,
    sort_order: 2,
  },
  {
    id: '3',
    category_slug: 'ecommerce-store',
    name: 'E-Commerce Store',
    tagline: 'Sell products online with catalogs, cart flow, and local/global payments.',
    price_ngn: 450000,
    setup_price_ngn: null,
    monthly_retainer_ngn: null,
    delivery_timeline: '2 - 4 Weeks',
    features: [
      'Product catalog & category filters',
      'Shopping cart & order inquiry flow',
      'Paystack / Flutterwave / Card ready',
      'Mobile checkout & WhatsApp alerts',
      '🎁 FREE: 1-Year Premium Domain & Hosting',
      '🎁 FREE: 50 Product Uploads',
      '🎁 FREE: 3 Months Priority Support',
    ],
    is_popular: false,
    sort_order: 3,
  },
  {
    id: '4',
    category_slug: 'custom-webapp',
    name: 'Custom Web App & Portals',
    tagline: 'Bespoke dashboards, booking systems, client portals, and SaaS MVPs.',
    price_ngn: 1500000,
    setup_price_ngn: null,
    monthly_retainer_ngn: null,
    delivery_timeline: '4 - 8 Weeks',
    features: [
      'Custom database schema & auth',
      'Admin & user dashboards',
      'API integrations & workflows',
      'Priority post-launch support',
      '🎁 FREE: 1-Year Cloud Infrastructure',
      '🎁 FREE: Dedicated Client Tracker Portal',
      '🎁 FREE: 6 Months Maintenance',
    ],
    is_popular: false,
    sort_order: 4,
  },
];

export default function PricingPage() {
  const { currency, toggleCurrency, rate } = useCurrency();
  const [tiers, setTiers] = useState<PricingTier[]>(DEFAULT_TIERS);

  useEffect(() => {
    async function fetchTiers() {
      const { data } = await supabase
        .from('pricing_tiers')
        .select('*')
        .order('sort_order', { ascending: true });
      if (data && data.length > 0) {
        setTiers(data as PricingTier[]);
      }
    }
    fetchTiers();
  }, []);

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700">
            Ernesisera · Transparent Packages
          </span>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Website Pricing by Category
          </h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Clear starting rates tailored to your industry and scope. Switch
            between Naira and US Dollars anytime at ₦{rate.toLocaleString()} = $1.
          </p>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={toggleCurrency}
              className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 shadow-sm transition hover:border-indigo-400"
            >
              <span className={currency === 'NGN' ? 'text-emerald-600' : 'text-slate-400'}>
                ₦ NGN
              </span>
              <ArrowLeftRight className="h-4 w-4 text-indigo-600" />
              <span className={currency === 'USD' ? 'text-indigo-600' : 'text-slate-400'}>
                $ USD
              </span>
              <span className="ml-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                1 USD = ₦{rate.toLocaleString()}
              </span>
            </button>
          </div>
        </motion.div>

        {/* 1. Global 50/50 Payment Banner */}
        <div className="mx-auto mt-10 max-w-4xl">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Need to spread the cost? We offer a 50/50 payment plan.
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Pay 50% to begin development. The final 50% is only due once you approve the finished project.
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 rounded-xl border border-indigo-100 bg-white px-4 py-2 text-xs font-bold text-indigo-600 shadow-sm">
              0% Interest
            </span>
          </div>
        </div>

        {/* 2. Student & Startup Discount Banner */}
        <div className="mx-auto mt-4 max-w-4xl">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  Are you a Student or a New Startup?
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  We offer a 15% discount on all packages if you provide a valid Student ID or a CAC certificate (under 1 year old).
                </p>
              </div>
            </div>
            <Link
              href="/support?tier=Student%20%26%20Startup%20Discount"
              className="inline-flex shrink-0 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-amber-600 transition"
            >
              Claim Discount
            </Link>
          </div>
        </div>

        {/* 3. Pricing Grid (4 Tiers) */}
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier, idx) => (
            <PricingCard key={tier.id} tier={tier} index={idx} />
          ))}
        </div>

        {/* 4. Cost Estimator */}
        <CostEstimator tiers={tiers} />

        {/* 5. FAQ accordion */}
        <FaqAccordion />

        {/* 6. Custom Quote Callout */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:flex sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <HelpCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Not sure which category fits your project?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Tell us what you want your customers to do on the site, and we'll
                send a clear breakdown in Naira or Dollars.
              </p>
            </div>
          </div>
          <Link
            href="/support"
            className="mt-5 inline-flex shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700 sm:mt-0"
          >
            Get Custom Estimate
          </Link>
        </div>
      </div>
    </div>
  );
}