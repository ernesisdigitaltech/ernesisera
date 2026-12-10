'use client';

import React, { useState } from 'react';
import { GraduationCap, Send, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function FinalYearPage() {
  const [fullName, setFullName] = useState('');
  const [department, setDepartment] = useState('');
  const [projectTopic, setProjectTopic] = useState('');
  const [budget, setBudget] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    // Formatting the message so it looks clean in the admin dashboard
    const formattedMessage = `FINAL YEAR PROJECT REQUEST\n\nTopic: ${projectTopic || 'Requested Free Topics'}\nBudget: ₦${budget}\nDepartment: ${department}`;

    const { error } = await supabase.from('support_tickets').insert([
      {
        full_name: fullName.trim(),
        // The backend requires an email, so we generate a placeholder based on their name
        email: `${fullName.replace(/\s+/g, '').toLowerCase() || 'student'}@placeholder.com`,
        phone_whatsapp: whatsapp.trim(),
        industry: 'Education (Final Year)',
        budget_tier: 'Final Year Project',
        message: formattedMessage,
        status: 'unread',
      },
    ]);

    setSubmitting(false);

    if (error) {
      setErrorMsg('Could not submit right now. Please try again or message directly on WhatsApp.');
      return;
    }

    // Fire background notification to your /api/notify route
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: fullName.trim(),
        email: 'Final Year Form Submission',
        phone_whatsapp: whatsapp.trim(),
        industry: 'Final Year',
        budget_tier: 'Final Year Project',
        message: formattedMessage,
      }),
    }).catch(() => {});

    setSubmitted(true);
  }

  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {submitted ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-lg">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h2 className="mt-6 text-3xl font-black text-slate-900">Request Received!</h2>
            <p className="mt-3 text-slate-600">
              Thanks {fullName}. I've received your project details and will reach out on WhatsApp shortly.
            </p>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700">
                <Sparkles className="h-3.5 w-3.5" />
                Final Year Support
              </span>
              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Ace Your Final Year Project
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Our team offers professional project writing, software implementation, and documentation at student-friendly rates.
              </p>
              
              <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 text-indigo-600" />
                  <p className="text-sm text-slate-700 font-medium">
                    <strong className="text-slate-900 block mb-1">Free Topics</strong>
                    Need ideas? Submit the form with the "Topic" field blank and we'll send you curated topics for your department.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-emerald-600" />
                  <p className="text-sm text-slate-700 font-medium">
                    <strong className="text-slate-900 block mb-1">Confidential</strong>
                    Your details are private. We deliver high-quality, plagiarism-free work.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8 space-y-5">
                
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700">Full Name *</label>
                    <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="e.g. Chinedu Okafor" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700">Department *</label>
                    <input type="text" required value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="e.g. Computer Science" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700">Project Topic (Optional)</label>
                  <input type="text" value={projectTopic} onChange={(e) => setProjectTopic(e.target.value)} placeholder="Leave blank to request free topics" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700">Your Budget (₦) *</label>
                    <input type="text" required value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g. 30,000" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700">WhatsApp Contact *</label>
                    <input type="tel" required value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="+234 800 000 0000" className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500" />
                  </div>
                </div>

                {errorMsg && <p className="text-xs font-bold text-rose-600 bg-rose-50 p-3 rounded-lg">{errorMsg}</p>}

                <button type="submit" disabled={submitting} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-md hover:bg-indigo-700 disabled:opacity-60 transition">
                  <Send className="h-4 w-4" />
                  {submitting ? 'Submitting Request...' : 'Submit Project Request'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}