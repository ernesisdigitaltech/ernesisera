import React from 'react';

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-4xl font-black text-slate-900 mb-6">Terms of Service</h1>
      <p className="text-sm text-slate-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
      
      <div className="space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-2">1. Payment Terms</h2>
          <p>To begin development, a 50% deposit is required. The remaining 50% is due upon project completion and prior to final handover of hosting and domain credentials.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-2">2. Ownership</h2>
          <p>Upon full payment, the client owns the website code, domain, and content. Ernesisera retains the right to display the completed project in our portfolio unless an NDA is signed.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-2">3. Refunds</h2>
          <p>If Ernesisera fails to begin development within 14 days of your deposit, you are entitled to a 100% refund. If the client cancels mid-project, the deposit is non-refundable as it covers engineering hours already spent.</p>
        </section>
      </div>
    </div>
  );
}