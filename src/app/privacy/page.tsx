import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-4xl font-black text-slate-900 mb-6">Privacy Policy</h1>
      <p className="text-sm text-slate-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
      
      <div className="space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-2">1. Information We Collect</h2>
          <p>When you submit a form on Ernesisera, we collect your name, email, phone number, and project details. This data is used strictly to communicate with you about your project and is never sold to third parties.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-2">2. How We Protect Your Data</h2>
          <p>Your data is stored securely using Supabase (PostgreSQL) with strict Row Level Security (RLS) policies. Only authorized administrators can access your submitted project details.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-2">3. Client Project Data</h2>
          <p>For clients using our Live Project Tracker, staging links, progress updates, and credentials are protected by private tracking codes. We do not publicly index your private project data.</p>
        </section>
      </div>
    </div>
  );
}