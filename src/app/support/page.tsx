'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Send,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Ticket, // <-- ADDED
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

function SupportFormContent() {
  const searchParams = useSearchParams();
  const preselectedTier = searchParams.get('tier') || 'Corporate & Industry Website';

  // Read ?scope= from URL
  const scopeParam = searchParams.get('scope') || '';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneWhatsapp, setPhoneWhatsapp] = useState('');
  const [industry, setIndustry] = useState('E-Commerce & Retail');
  const [budgetTier, setBudgetTier] = useState(preselectedTier);

  // ADDED: Referral Code state
  const [referralCode, setReferralCode] = useState('');

  // Initialize message from scopeParam (falls back to '')
  const [message, setMessage] = useState(
    scopeParam ? `Selected Scope:\n${scopeParam}\n\nAdditional notes:\n` : ''
  );

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    const { error } = await supabase.from('support_tickets').insert([
      {
        full_name: fullName.trim(),
        email: email.trim(),
        phone_whatsapp: phoneWhatsapp.trim() || null,
        industry,
        budget_tier: budgetTier,
        message: message.trim(),
        referral_code: referralCode.trim() || null, // <-- ADDED
        status: 'unread',
      },
    ]);

    setSubmitting(false);

    if (error) {
      setErrorMsg(
        'Could not submit right now—please check your connection or message directly on WhatsApp.'
      );
      return;
    }

    // Non-blocking alert to /api/notify — ticket is already saved in Supabase
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: fullName.trim(),
        email: email.trim(),
        phone_whatsapp: phoneWhatsapp.trim() || null,
        industry,
        budget_tier: budgetTier,
        message: message.trim(),
      }),
    }).catch(() => {
      // Ignore non-critical alert network hiccups
    });

    setSubmitted(true);
  }

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left conversational info */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              Easy Support & Project Desk
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Tell Us What You Need Built
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Fill out this quick form—takes under 60 seconds. Your message goes
              straight to our Ernesisera admin inbox so our team can review and reply
              promptly.
            </p>

            <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
                Ernesis Digital Tech
              </div>
              <p className="text-sm text-slate-600">
                Prefer instant messaging? You can also tap below to chat
                directly on WhatsApp.
              </p>
              <a
                href="https://wa.me/2348169486462"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg sm:p-9"
            >
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h2 className="mt-5 text-2xl font-black text-slate-900">
                    Message Received!
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Thanks, <span className="font-semibold">{fullName}</span>. We’ve
                    received your inquiry and will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Chinedu Okafor"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        WhatsApp / Phone
                      </label>
                      <input
                        type="tel"
                        value={phoneWhatsapp}
                        onChange={(e) => setPhoneWhatsapp(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                        Your Industry
                      </label>
                      <select
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                      >
                        <option>Fintech & Payments</option>
                        <option>E-Commerce & Retail</option>
                        <option>Healthcare & Clinics</option>
                        <option>Real Estate & Construction</option>
                        <option>EdTech & Schools</option>
                        <option>Hospitality & Food</option>
                        <option>Logistics & Mobility</option>
                        <option>SaaS / Startup / Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Website Category / Package
                    </label>
                    <select
                      value={budgetTier}
                      onChange={(e) => setBudgetTier(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    >
                      <option>Business Starter</option>
                      <option>Corporate & SME</option>
                      <option>E-Commerce Store</option>
                      <option>Custom Web App & Portals</option>
                      <option>Student & Startup Discount</option>
                      <option>Support / Existing Site Upgrade</option>
                    </select>
                  </div>

                  {/* ADDED: Referral Code Input */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Referral Code (Optional)
                    </label>
                    <div className="relative mt-1.5">
                      <Ticket className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={referralCode}
                        onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                        placeholder="e.g. FRIEND-SAM-10"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-bold uppercase tracking-wider text-slate-800 outline-none focus:border-indigo-500 focus:bg-white"
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Have a code from a friend? Enter it here to unlock your discount.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Project Details or Question *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the pages, features, or problem you want solved..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-md shadow-indigo-600/25 transition hover:bg-indigo-700 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Sending...' : 'Send Message to Ernesisera'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SupportPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm text-slate-500">Loading support form...</div>}>
      <SupportFormContent />
    </Suspense>
  );
}