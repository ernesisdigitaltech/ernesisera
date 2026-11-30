'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does NGN and USD pricing work at Ernesisera?',
    answer:
      'All base packages and add-ons are anchored in Naira (NGN) and convert automatically to US Dollars (USD) at a clear fixed studio rate of ₦1,500 = $1 USD so local and international clients can plan budgets with zero guesswork.',
  },
  {
    question: 'How are payments and milestones structured?',
    answer:
      'Projects begin with an upfront milestone deposit (typically 50%–70%, configurable on your official Ernesis Digital Tech quote) followed by progress milestones and final handover balance upon completion.',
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
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
            <HelpCircle className="h-4 w-4" />
            Common Questions
          </span>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Clear Answers Before You Kick Off
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Everything you need to know about working with Ernesisera &amp;
            Ernesis Digital Tech (CAC).
          </p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <MessageCircle className="h-4 w-4" />
          Ask on WhatsApp
        </a>
      </div>

      <div className="mt-6 divide-y divide-slate-100">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="py-4 first:pt-2 last:pb-2">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="text-sm font-extrabold text-slate-900 sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-indigo-600 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 pr-8 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}