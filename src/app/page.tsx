'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageSquareHeart,
  Layers,
  Zap,
  ShieldCheck,
  BookOpen,
  GraduationCap,
} from 'lucide-react';
import { supabase, PricingTier, BlogPost, SiteContent } from '@/lib/supabase';
import AnimatedIndustryGrid from '@/components/AnimatedIndustryIcon';
import PricingCard from '@/components/PricingCard';
import PortfolioShowcase from '@/components/PortfolioShowcase';
import TrustTrackerSection from '@/components/TrustTrackerSection'; // <-- ADDED
import { useCurrency } from '@/context/CurrencyContext';

const FALLBACK_TIERS: PricingTier[] = [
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
];

export default function HomePage() {
  const { currency, toggleCurrency, rate } = useCurrency();
  const [hero, setHero] = useState<SiteContent>({
    key: 'hero',
    title: 'Websites & Web Apps Built for Every Industry.',
    subtitle: 'Ernesisera · Crafted by Ernesis Digital Tech',
    body: "Tell us what you're building and we'll turn it into a fast, responsive, motion-rich web experience. A dedicated engineering team from concept to launch—with zero agency runaround.",
    image_url:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80',
  });
  const [tiers, setTiers] = useState<PricingTier[]>(FALLBACK_TIERS);
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    async function loadHomeData() {
      const { data: heroRow } = await supabase
        .from('site_content')
        .select('*')
        .eq('key', 'hero')
        .single();
      if (heroRow) setHero(heroRow);

      const { data: pricingRows } = await supabase
        .from('pricing_tiers')
        .select('*')
        .order('sort_order', { ascending: true })
        .limit(3);
      if (pricingRows && pricingRows.length > 0) {
        setTiers(pricingRows as PricingTier[]);
      }

      const { data: blogRows } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
        .limit(3);
      if (blogRows && blogRows.length > 0) {
        setPosts(blogRows as BlogPost[]);
      }
    }
    loadHomeData();
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 pt-12 pb-16 sm:pt-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {hero.body}
            </p>

            <div className="mt-7 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
                <MessageSquareHeart className="h-4 w-4" />
                Let’s talk about your idea
              </div>
              <p className="mt-1.5 text-sm text-slate-700">
                Need a store, clinic booking site, fintech dashboard, or custom
                web app? Pick a category or message our team directly on WhatsApp.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-700"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-indigo-300 hover:bg-white"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Ernesis Digital Tech
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-amber-500" />
                Mobile-First & Fast Motion
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-indigo-600" />
                Pay in ₦ NGN or $ USD
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-2xl">
              <img
                src={
                  hero.image_url ||
                  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80'
                }
                alt="Ernesisera engineering workspace"
                loading="eager"
                decoding="async"
                className="h-80 w-full object-cover opacity-90 sm:h-96"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Lean Engineering Team · Multi-Industry Ready
                </p>
                <p className="mt-1 text-lg font-bold">
                  From sleek landing pages to full-stack web apps
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
              All Industries Welcome
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Tailored Digital Solutions Across Every Sector
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every business has unique customer journeys. Hover any industry card
              to explore how our team adapts layouts, flows, and features to your niche.
            </p>
          </div>
          <div className="mt-10">
            <AnimatedIndustryGrid />
          </div>
        </div>
      </section>

      <PortfolioShowcase />

      {/* ADDED: The Client Tracker Sales Pitch */}
      <TrustTrackerSection />

      <section className="border-t border-slate-200/80 bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-indigo-100 bg-white p-8 shadow-sm sm:p-12 lg:flex lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700">
                <GraduationCap className="h-4 w-4" />
                Final Year Students
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900">
                Need Help With Your Final Year Project?
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Get professional project writing, technical documentation, and implementation for your final year work at a student-friendly cost from our team. Request free project topics today.
              </p>
            </div>
            <div className="mt-8 shrink-0 lg:mt-0 lg:ml-8">
              <Link
                href="/final-year"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
              >
                Get Project Help
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                Transparent Category Pricing
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Packages That Grow With You
              </h2>
            </div>

            <button
              type="button"
              onClick={toggleCurrency}
              className="w-fit rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50"
            >
              Showing {currency} · Switch to {currency === 'NGN' ? '$ USD' : '₦ NGN'}
            </button>
          </div>

          <div className="mt-8 grid gap-7 lg:grid-cols-3">
            {tiers.map((tier, index) => (
              <PricingCard key={tier.id} tier={tier} index={index} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700"
            >
              Compare all categories & custom web app pricing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                  <BookOpen className="h-4 w-4" />
                  From the Blog
                </span>
                <h2 className="mt-1 text-3xl font-black text-slate-900">
                  Notes on Web Craft & Growth
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-sm font-bold text-indigo-600 hover:underline"
              >
                All posts →
              </Link>
            </div>

            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <img
                    src={
                      post.cover_image ||
                      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1000&q=80'
                    }
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="p-5">
                    <span className="text-xs font-bold text-indigo-600">
                      {post.category} · {post.read_time}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-indigo-600">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}