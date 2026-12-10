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
  Users,
  Briefcase,
  Sparkles,
  Quote,
  CheckCircle2
} from 'lucide-react';
import { supabase, SiteContent } from '@/lib/supabase';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Conversational Discovery',
    desc: 'We discuss your industry, target audience, and goals directly with our lead engineer—no middlemen or bloated briefs.',
    icon: HeartHandshake,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    step: '02',
    title: 'Interactive UI & Architecture',
    desc: 'Our team crafts mobile-first layouts, smooth transitions, and a clean digital structure tailored to your workflow.',
    icon: Terminal,
    color: 'from-violet-500 to-purple-600',
  },
  {
    step: '03',
    title: 'Deployment & Handover',
    desc: 'Your project launches on fast, secure hosting with a custom dashboard so your team stays in full control.',
    icon: Rocket,
    color: 'from-emerald-500 to-teal-600',
  },
];

const TEAM_VALUES = [
  {
    title: 'Direct Communication',
    desc: 'No account managers. You speak directly with the engineers building your product.',
    icon: Users,
  },
  {
    title: 'Engineering Excellence',
    desc: 'Clean architecture, scalable databases, and modern frameworks that grow with your business.',
    icon: Briefcase,
  },
  {
    title: 'Motion & Craft',
    desc: 'We believe software should feel alive. Every interaction is crafted for a premium feel.',
    icon: Sparkles,
  },
];

export default function AboutPage() {
  const [about, setAbout] = useState<SiteContent>({
    key: 'about',
    title: 'A Dedicated Tech Team. Zero Agency Bloat.',
    subtitle: 'Ernesis Digital Tech — Registered',
    body: 'We founded Ernesisera under Ernesis Digital Tech to give businesses, startups, and founders direct access to senior-level digital execution. Led by our founder and lead engineer, our lean team is built to deliver high-quality digital products without the overhead of a traditional agency. Whether you need a crisp landing page, an e-commerce store with local and global payments, or a custom web portal, you work directly with the people writing the code.',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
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
        
        {/* Hero Section */}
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
                <p className="mt-1 text-xs font-medium text-slate-500">Direct Team Access</p>
              </div>
              <div className="border-x border-slate-100">
                <p className="text-2xl font-black text-emerald-600">CAC</p>
                <p className="mt-1 text-xs font-medium text-slate-500">Registered Entity</p>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">All</p>
                <p className="mt-1 text-xs font-medium text-slate-500">Industries Covered</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/support" className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700">
                Work With Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 hover:border-indigo-300">
                Explore Pricing
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-xl">
              <img
                src={about.image_url || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80'}
                alt="Ernesisera Engineering Team"
                loading="eager"
                decoding="async"
                className="h-96 w-full object-cover opacity-90"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Lean Engineering Team</p>
                <p className="mt-1 text-lg font-bold">Building reliable software with a personal touch.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* About the Founder Section */}
        <div className="mt-24 border-t border-slate-200 pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            
            {/* Founder Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 shadow-xl">
                <img
                  src="/images/founder.jpg"
                  alt="Dominic Ernest - Founder & Lead Engineer"
                  loading="lazy"
                  decoding="async"
                  className="h-[450px] w-full object-cover object-top"
                />
                {/* Overlay quote */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent p-6 text-white">
                  <Quote className="h-8 w-8 text-indigo-400 mb-2" />
                  <p className="text-sm font-medium italic">
                    "If we wouldn't use it for our own business, we won't build it for yours."
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Founder Bio */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                Meet the Founder
              </span>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Dominic Ernest
              </h2>
              <p className="mt-1 text-sm font-semibold text-slate-500">
                Founder & Lead Engineer
              </p>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  We started Ernesisera because we saw too many businesses getting burned by 
                  slow agencies, disappearing freelancers, and bloated processes. 
                  We wanted to build a studio that values transparency, speed, and 
                  direct communication above everything else.
                </p>
                <p>
                  As a lean team, we handle the entire lifecycle—from design and 
                  architecture to deploying your live platform and packaging your 
                  digital assets. We don't hand your project off to junior developers. 
                  You work directly with our core engineering team.
                </p>
                <p>
                  Whether we're building a live project tracker, a premium online store, 
                  or a custom portal, our goal is always the same: 
                  engineering software that feels premium, loads instantly, and makes you money.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'Direct access to the engineering team',
                  'Live project tracking portal',
                  'Transparent payment structure',
                  'Post-launch technical support',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-3">
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-600"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>

        {/* The Ernesisera Standard */}
        <div className="mt-24 border-t border-slate-200 pt-16">
          <div className="text-center">
            <h2 className="text-3xl font-black text-slate-900">
              The Ernesisera Standard
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
              We may be a lean team, but our standards are enterprise-grade. Here is what you get when you partner with Ernesis Digital Tech.
            </p>
          </div>
          
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {TEAM_VALUES.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {value.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* How We Work */}
        <div className="mt-20">
          <div className="text-center">
            <h2 className="text-3xl font-black text-slate-900">
              How Every Build Moves From Idea to Live
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
              A streamlined, transparent process designed to get you to market faster.
            </p>
          </div>
          
          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-md`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-2xl font-black text-slate-200">{item.step}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}