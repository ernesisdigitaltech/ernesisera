'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle, ShieldCheck, Clock } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does the 50/50 payment plan work?',
    answer:
      'To make things easier for your cash flow, we split the project cost. You pay 50% as a deposit to kick off development, and the final 50% is only due when you review the finished project and approve it for launch.',
  },
  {
    question: 'How do I know you won\'t disappear after I pay?',
    answer:
      'Transparency is our biggest selling point. Every client gets access to our exclusive Live Project Tracker. You will receive a private link where you can see exactly what stage your project is in, view the live staging site, and see real-time progress updates.',
  },
  {
    question: 'What is included in the ₦99,000 Business Starter tier?',
    answer:
      'It is perfect for freelancers and local vendors. You get a fast, single-page responsive website with WhatsApp integration, a contact form, and basic SEO. Plus, we bundle a free 1-year .com.ng domain and fast hosting so you don\'t have to buy them separately.',
  },
  {
    question: 'How does NGN and USD pricing work?',
    answer:
      'All base packages are anchored in Naira (NGN) and convert automatically to US Dollars (USD) at a clear studio rate so local and international clients can plan budgets with zero guesswork.',
  },
  {
    question: 'Do I own my website, code, domain, and data after launch?',
    answer:
      'Yes. Once your project balance is settled, you receive full ownership and handover of your deployed site, content, and credentials—with zero lock-in to agency middlemen.',
  },
  {
    question: 'Can I update prices, blog posts, and site sections myself?',
    answer:
      'Yes. Your platform includes a protected Admin Dashboard where you can publish or edit blog posts (including uploading hero images from phone or computer), update copy, and manage pricing tiers.',
  },
  {
    question: 'Can my web app also be packaged as an Android APK?',
    answer:
      'Yes. Using Capacitor and automated GitHub Actions release builds, web applications can be wrapped and signed into an installable Android APK for mobile distribution.',
  },
  {
    question: 'How do I get started or request a custom quote?',
    answer:
      'Use the interactive cost estimator above, fill out the support/project form, or message Ernesis Digital Tech directly on WhatsApp (+234 816 948 6462) with your goals and timeline.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2348169486462';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Ernesisera (Ernesis Digital Tech)! I have a quick question about a project.'
  )}`;

  return (
    <section className="mt-20 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10">
      <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-indigo-700">
            <HelpCircle className="h-4 w-4" />
            Common Questions
          </span>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Clear Answers Before You Kick Off
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Everything you need to know about working with Ernesisera &amp;
            Ernesis Digital Tech.
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-700"
        >
          <MessageCircle className="h-4 w-4" />
          Ask on WhatsApp
        </a>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={item.question} 
              className={`rounded-2xl border transition-colors ${
                isOpen ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200 bg-white hover:border-indigo-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span className="text-sm font-extrabold text-slate-900">
                  {item.question}
                </span>
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-0">
                      <p className="text-sm leading-relaxed text-slate-600">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Trust Strip below FAQ */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-6 rounded-2xl bg-slate-50 p-4 text-xs font-bold text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          50/50 Payment Guarantee
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-indigo-600" />
          Live Project Tracking
        </span>
      </div>
    </section>
  );
}