'use client';

import React, { useState } from 'react';
import { X, Printer, Plus, Trash2, ShieldCheck } from 'lucide-react';
import { PricingTier, SupportTicket } from '@/lib/supabase';
import { NGN_PER_USD } from '@/lib/formatMoney';

interface LineItem {
  id: string;
  description: string;
  amountNgn: number;
}

interface QuoteInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticket?: SupportTicket | null;
  tiers: PricingTier[];
}

export default function QuoteInvoiceModal({
  isOpen,
  onClose,
  ticket,
  tiers,
}: QuoteInvoiceModalProps) {
  const matchedTier = tiers.find(
    (t) => t.name.toLowerCase() === (ticket?.budget_tier || '').toLowerCase()
  );

  const [docType, setDocType] = useState<'PROJECT QUOTE' | 'INVOICE'>('PROJECT QUOTE');
  const [quoteRef] = useState(
    () => `EDT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [clientName, setClientName] = useState(ticket?.full_name || '');
  const [clientEmail, setClientEmail] = useState(ticket?.email || '');
  const [clientPhone, setClientPhone] = useState(ticket?.phone_whatsapp || '');
  const [clientIndustry, setClientIndustry] = useState(ticket?.industry || 'General Business');
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');
  const [depositPercent, setDepositPercent] = useState<number>(60);
  const [validDays, setValidDays] = useState<number>(14);
  const [notes, setNotes] = useState(
    'Includes responsive mobile-first design, smooth UI transitions, basic SEO setup, and deployment support.'
  );

  const [items, setItems] = useState<LineItem[]>(() => [
    {
      id: '1',
      description: matchedTier
        ? `${matchedTier.name} (${matchedTier.delivery_timeline})`
        : ticket?.budget_tier || 'Custom Website Design & Development',
      amountNgn: matchedTier ? matchedTier.price_ngn : 525000,
    },
  ]);

  if (!isOpen) return null;

  const totalNgn = items.reduce((sum, item) => sum + (Number(item.amountNgn) || 0), 0);
  const depositNgn = Math.round((totalNgn * depositPercent) / 100);
  const balanceNgn = totalNgn - depositNgn;

  function formatDisplay(ngn: number) {
    if (currency === 'NGN') {
      return `₦${Math.round(ngn).toLocaleString('en-NG')}`;
    }
    const usd = ngn / NGN_PER_USD;
    return `$${usd.toLocaleString('en-US', {
      minimumFractionDigits: Number.isInteger(usd) ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  }

  function addLineItem() {
    setItems((prev) => [
      ...prev,
      { id: String(Date.now()), description: 'Additional Feature / Module', amountNgn: 75000 },
    ]);
  }

  function removeLineItem(id: string) {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm print:static print:bg-white print:p-0">
      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl print:max-w-none print:rounded-none print:shadow-none">
        {/* Top Controls Bar (hidden when printing/saving PDF) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-6 py-4 print:hidden">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value as 'PROJECT QUOTE' | 'INVOICE')}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800"
            >
              <option value="PROJECT QUOTE">Project Quote</option>
              <option value="INVOICE">Official Invoice</option>
            </select>

            <button
              type="button"
              onClick={() => setCurrency((c) => (c === 'NGN' ? 'USD' : 'NGN'))}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-50"
            >
              Currency: {currency === 'NGN' ? '₦ NGN' : '$ USD'} (₦1,500=$1)
            </button>

            <select
              value={depositPercent}
              onChange={(e) => setDepositPercent(Number(e.target.value))}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700"
            >
              <option value={50}>50% Upfront Deposit</option>
              <option value={60}>60% Upfront Deposit</option>
              <option value={70}>70% Upfront Deposit</option>
              <option value={100}>100% Full Payment</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
            >
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:text-slate-800"
              aria-label="Close quote modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-8 sm:p-10">
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 sm:flex-row sm:items-start">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                CAC Registered Business
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
                Ernesis Digital Tech
              </h2>
              <p className="text-xs font-semibold text-indigo-600">
                Brand: Ernesisera · Web & App Engineering
              </p>
              <p className="mt-1 text-xs text-slate-500">
                WhatsApp / Direct: +234 816 948 6462
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-xl font-black tracking-wide text-indigo-600">
                {docType}
              </p>
              <p className="mt-1 text-xs font-bold text-slate-700">Ref: {quoteRef}</p>
              <p className="text-xs text-slate-500">
                Date: {new Date().toLocaleDateString('en-GB')}
              </p>
              <p className="text-xs text-slate-500">
                Valid for: {validDays} days · Rate: ₦1,500 = $1
              </p>
            </div>
          </div>

          {/* Client Details */}
          <div className="mt-6 grid gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Prepared For
              </p>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client or Company Name"
                className="mt-1 w-full bg-transparent text-base font-extrabold text-slate-900 outline-none print:border-none"
              />
              <input
                type="text"
                value={clientIndustry}
                onChange={(e) => setClientIndustry(e.target.value)}
                placeholder="Industry / Sector"
                className="w-full bg-transparent text-xs font-medium text-slate-600 outline-none"
              />
            </div>

            <div className="sm:text-right">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Contact Details
              </p>
              <input
                type="text"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="client@email.com"
                className="mt-1 w-full bg-transparent text-xs font-semibold text-slate-700 outline-none sm:text-right"
              />
              <input
                type="text"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="+234..."
                className="w-full bg-transparent text-xs text-slate-600 outline-none sm:text-right"
              />
            </div>
          </div>

          {/* Line Items Table */}
          <div className="mt-8">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="pb-3">Deliverable / Scope</th>
                  <th className="pb-3 text-right">Base (NGN)</th>
                  <th className="pb-3 text-right">Amount ({currency})</th>
                  <th className="w-8 pb-3 print:hidden" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((item, idx) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-3">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => {
                          const copy = [...items];
                          copy[idx] = { ...item, description: e.target.value };
                          setItems(copy);
                        }}
                        className="w-full rounded-lg border border-transparent px-2 py-1 font-semibold text-slate-900 hover:border-slate-200 focus:border-indigo-400 focus:outline-none print:px-0"
                      />
                    </td>
                    <td className="py-3 text-right">
                      <input
                        type="number"
                        value={item.amountNgn}
                        onChange={(e) => {
                          const copy = [...items];
                          copy[idx] = {
                            ...item,
                            amountNgn: Number(e.target.value),
                          };
                          setItems(copy);
                        }}
                        className="w-28 rounded-lg border border-slate-200 px-2 py-1 text-right text-xs font-semibold text-slate-700 print:border-none"
                      />
                    </td>
                    <td className="py-3 text-right font-extrabold text-slate-900">
                      {formatDisplay(item.amountNgn)}
                    </td>
                    <td className="py-3 text-right print:hidden">
                      <button
                        type="button"
                        onClick={() => removeLineItem(item.id)}
                        className="text-slate-400 hover:text-rose-600"
                        title="Remove line"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button
              type="button"
              onClick={addLineItem}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-600 hover:border-indigo-400 hover:text-indigo-600 print:hidden"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Deliverable Line
            </button>
          </div>

          {/* Totals & Payment Split */}
          <div className="mt-8 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Scope & Terms Notes
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-xs leading-relaxed text-slate-600 outline-none print:border-none print:p-0"
              />
              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 print:hidden">
                <span>Validity (days):</span>
                <input
                  type="number"
                  value={validDays}
                  onChange={(e) => setValidDays(Number(e.target.value))}
                  className="w-16 rounded-lg border border-slate-200 px-2 py-1 text-xs"
                />
              </div>
            </div>

            <div className="space-y-2.5 rounded-2xl bg-slate-900 p-5 text-white sm:col-span-5">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Project Total</span>
                <span className="text-base font-black text-white">
                  {formatDisplay(totalNgn)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 text-xs text-emerald-400">
                <span>Upfront Deposit ({depositPercent}%)</span>
                <span className="font-extrabold">{formatDisplay(depositNgn)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>On Completion ({100 - depositPercent}%)</span>
                <span className="font-semibold">{formatDisplay(balanceNgn)}</span>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-[11px] text-slate-400">
            Issued by Ernesis Digital Tech (CAC Registered) · Ernesisera Web Engineering
          </p>
        </div>
      </div>
    </div>
  );
}