'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Terminal,
  Rocket,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';
import { supabase, SiteContent } from '@/lib/supabase';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Conversational Discovery',
    desc: 'We discuss your industry, target audience, and goals directly—no middlemen or bloated briefs.',
    icon: HeartHandshake,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    step: '02',
    title: 'Interactive UI & Architecture',
    desc: 'I craft mobile-first layouts, smooth transitions, and a clean database structure tailored to your workflow.',
    icon: Terminal,
    color: 'from-violet-500 to-purple-600',
  },
  {
    step: '03',
    title: 'Deployment, APK & Handover',
    desc: 'Your site launches on fast cloud hosting with an admin dashboard so you stay in full control.',
    icon: Rocket,
    color: 'from-emerald-500 to-teal-600',
  },
];

export default function AboutPage() {
  const [about, setAbout] = useState<SiteContent>({
    key: 'about',
    title: 'One Dedicated Engineer. Zero Agency Bloat.',
    subtitle: 'Ernesis Digital Tech — CAC Registered',
    body: 'I founded Ernesisera under Ernesis Digital Tech to give businesses, startups, and founders direct access to senior-level full-stack execution. Whether you need a crisp landing page, an e-commerce store with Nigerian and global payments, or a custom web portal, you work directly with the person writing the code.',
    image_url:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
  });

  useEffect(() => {
    async function loadAbout() {
      const { data } = await supabase
        .from('site_content')
        .select('*')
        .eq('key', 'about')
        .single();
      if (data) setAbout(data);
    }
    loadAbout();
  }, []);

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              {about.subtitle}
            </span>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              {about.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {about.body}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
              <div>
                <p className="text-2xl font-black text-indigo-600">100%</p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Direct Dev Access
                </p>
              </div>
              <div className="border-x border-slate-100">
                <p className="text-2xl font-black text-emerald-600">CAC</p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Registered Entity
                </p>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">All</p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Industries Covered
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/support"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700"
              >
                Work With Me
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 hover:border-indigo-300"
              >
                Explore Pricing
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
              <img
                src={
                  about.image_url ||
                  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80'
                }
                alt="Ernesisera Developer"
                className="h-96 w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* How I Work */}
        <div className="mt-24">
          <h2 className="text-center text-3xl font-black text-slate-900">
            How Every Build Moves From Idea to Live
          </h2>
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-2xl font-black text-slate-200">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}