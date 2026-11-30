'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Save, Trash2, Copy, Check, MessageSquarePlus } from 'lucide-react'; // <-- ADDED MessageSquarePlus
import { supabase, ClientProject, ProjectMilestone } from '@/lib/supabase';

interface ProjectTrackerManagerProps {
  onNotify: (msg: string) => void;
}

const DEFAULT_MILESTONES: ProjectMilestone[] = [
  { label: 'Discovery & Scope', done: true },
  { label: 'UI Design & Motion', done: false },
  { label: 'Core Build & Database', done: false },
  { label: 'Mobile QA & Client Review', done: false },
  { label: 'Live Launch & Handover', done: false },
];

export default function ProjectTrackerManager({
  onNotify,
}: ProjectTrackerManagerProps) {
  const [projects, setProjects] = useState<ClientProject[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null); // <-- ADDED

  // New project form state
  const [trackingCode, setTrackingCode] = useState(
    `EDT-${new Date().getFullYear()}-${Math.floor(10 + Math.random() * 89)}`
  );
  const [clientName, setClientName] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [industry, setIndustry] = useState('E-Commerce & Retail');
  const [balanceNgn, setBalanceNgn] = useState(150000);
  const [stagingUrl, setStagingUrl] = useState('');

  async function loadProjects() {
    const { data } = await supabase
      .from('client_projects')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setProjects(data as ClientProject[]);
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function createProject(e: React.FormEvent) {
    e.preventDefault();
    const cleanCode = trackingCode.trim().toUpperCase();

    const { error } = await supabase.from('client_projects').insert([
      {
        tracking_code: cleanCode,
        client_name: clientName.trim(),
        project_title: projectTitle.trim(),
        industry,
        current_stage: 'Discovery',
        progress_percent: 20,
        staging_url: stagingUrl.trim() || null,
        balance_ngn: Number(balanceNgn),
        client_note: 'Project kicked off. Initial discovery and layout planning underway.',
        milestones: DEFAULT_MILESTONES,
      },
    ]);

    if (error) {
      onNotify(`Could not create project: ${error.message}`);
      return;
    }

    setClientName('');
    setProjectTitle('');
    setStagingUrl('');
    setTrackingCode(`EDT-${new Date().getFullYear()}-${Math.floor(10 + Math.random() * 89)}`);
    onNotify(`Created tracking code ${cleanCode}`);
    loadProjects();
  }

  async function saveProject(proj: ClientProject) {
    const doneCount = (proj.milestones || []).filter((m) => m.done).length;
    const total = Math.max(1, (proj.milestones || []).length);
    const computedPercent = Math.round((doneCount / total) * 100);

    const { error } = await supabase
      .from('client_projects')
      .update({
        current_stage: proj.current_stage,
        progress_percent: computedPercent,
        staging_url: proj.staging_url,
        balance_ngn: Number(proj.balance_ngn),
        client_note: proj.client_note,
        milestones: proj.milestones,
        updated_at: new Date().toISOString(),
      })
      .eq('id', proj.id);

    if (error) {
      onNotify(`Update failed: ${error.message}`);
      return;
    }

    setProjects((prev) =>
      prev.map((p) =>
        p.id === proj.id ? { ...proj, progress_percent: computedPercent } : p
      )
    );
    onNotify(`Updated ${proj.tracking_code} (${computedPercent}%)`);
  }

  async function deleteProject(id: string) {
    await supabase.from('client_projects').delete().eq('id', id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    onNotify('Removed tracked project');
  }

  function copyShareLink(code: string, id: string) {
    const shareUrl = `${window.location.origin}/track?code=${encodeURIComponent(code)}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopiedId(id);
    onNotify(`Copied tracker link for ${code}`);
    setTimeout(() => setCopiedId(null), 2000);
  }

  // ADDED: 1-click client onboarding message copy
  function copyClientWelcome(proj: ClientProject) {
    const baseUrl =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://ernesisera.vercel.app';
    const trackerUrl = `${baseUrl}/track?code=${encodeURIComponent(
      proj.tracking_code
    )}`;

    const balanceUsd = (proj.balance_ngn / 1500).toLocaleString('en-US', {
      maximumFractionDigits: 2,
    });

    const welcomeText = [
      `Hello ${proj.client_name}, welcome to Ernesisera (Ernesis Digital Tech · CAC)!`,
      `Project: ${proj.project_title}`,
      `Tracking Code: ${proj.tracking_code}`,
      `Live Progress Tracker: ${trackerUrl}`,
      `Current Stage: ${proj.current_stage} (${proj.progress_percent}%)`,
      `Remaining Balance: ₦${proj.balance_ngn.toLocaleString('en-NG')} (≈ $${balanceUsd} USD at ₦1,500 = $1)`,
    ].join('\n');

    navigator.clipboard?.writeText(welcomeText);
    setCopiedMsgId(proj.id);
    onNotify(`Copied onboarding message for ${proj.tracking_code}`);
    setTimeout(() => setCopiedMsgId(null), 2200);
  }

  return (
    <div className="mt-8 space-y-8">
      {/* Create New Tracked Project */}
      <form
        onSubmit={createProject}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h3 className="text-base font-extrabold text-slate-900">
          Create Client Tracking Code
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            required
            value={trackingCode}
            onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
            placeholder="Code (EDT-2026-01)"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold uppercase"
          />
          <input
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Client Name"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            placeholder="Project Title"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="number"
            required
            value={balanceNgn}
            onChange={(e) => setBalanceNgn(Number(e.target.value))}
            placeholder="Balance (NGN)"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="url"
            value={stagingUrl}
            onChange={(e) => setStagingUrl(e.target.value)}
            placeholder="Staging URL (optional)"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700"
          >
            <option>Fintech & Payments</option>
            <option>E-Commerce & Retail</option>
            <option>Healthcare & Clinics</option>
            <option>Real Estate & Construction</option>
            <option>EdTech & Schools</option>
            <option>SaaS / Custom Startups</option>
          </select>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" />
            Generate Tracking Code
          </button>
        </div>
      </form>

      {/* Existing Projects */}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((proj, pIdx) => (
          <div
            key={proj.id}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-extrabold text-white">
                  {proj.tracking_code}
                </span>
                <h4 className="mt-2 text-base font-extrabold text-slate-900">
                  {proj.project_title}
                </h4>
                <p className="text-xs text-slate-500">
                  {proj.client_name} · {proj.progress_percent}% complete
                </p>
              </div>

              <div className="flex items-center gap-1">
                {/* CHANGED: onboarding message copy button added */}
                <button
                  type="button"
                  onClick={() => copyClientWelcome(proj)}
                  title="Copy client welcome & tracker message"
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-emerald-300 hover:text-emerald-600"
                >
                  {copiedMsgId === proj.id ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <MessageSquarePlus className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyShareLink(proj.tracking_code, proj.id)}
                  title="Copy client tracker URL"
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                >
                  {copiedId === proj.id ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => deleteProject(proj.id)}
                  title="Delete project"
                  className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-500">
                  Current Stage
                </label>
                <select
                  value={proj.current_stage}
                  onChange={(e) => {
                    const copy = [...projects];
                    copy[pIdx] = {
                      ...proj,
                      current_stage: e.target.value as ClientProject['current_stage'],
                    };
                    setProjects(copy);
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold"
                >
                  <option>Discovery</option>
                  <option>UI & Motion</option>
                  <option>Core Build</option>
                  <option>QA & Review</option>
                  <option>Launched</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500">
                  Balance Remaining (₦)
                </label>
                <input
                  type="number"
                  value={proj.balance_ngn}
                  onChange={(e) => {
                    const copy = [...projects];
                    copy[pIdx] = {
                      ...proj,
                      balance_ngn: Number(e.target.value),
                    };
                    setProjects(copy);
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold"
                />
              </div>
            </div>

            {/* Milestone Checkboxes */}
            <div className="mt-4 space-y-1.5">
              <p className="text-[11px] font-bold uppercase text-slate-500">
                Milestones (auto-calculates %)
              </p>
              {(proj.milestones || []).map((m, mIdx) => (
                <label
                  key={mIdx}
                  className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700"
                >
                  <input
                    type="checkbox"
                    checked={m.done}
                    onChange={(e) => {
                      const copy = [...projects];
                      const nextMilestones = [...(proj.milestones || [])];
                      nextMilestones[mIdx] = { ...m, done: e.target.checked };
                      copy[pIdx] = { ...proj, milestones: nextMilestones };
                      setProjects(copy);
                    }}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                  />
                  <span>{m.label}</span>
                </label>
              ))}
            </div>

            <div className="mt-4">
              <label className="text-[11px] font-bold text-slate-500">
                Staging URL
              </label>
              <input
                type="url"
                value={proj.staging_url || ''}
                onChange={(e) => {
                  const copy = [...projects];
                  copy[pIdx] = { ...proj, staging_url: e.target.value };
                  setProjects(copy);
                }}
                placeholder="https://..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>

            <div className="mt-3">
              <label className="text-[11px] font-bold text-slate-500">
                Developer Update Note
              </label>
              <textarea
                rows={2}
                value={proj.client_note || ''}
                onChange={(e) => {
                  const copy = [...projects];
                  copy[pIdx] = { ...proj, client_note: e.target.value };
                  setProjects(copy);
                }}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>

            <button
              type="button"
              onClick={() => saveProject(proj)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <Save className="h-3.5 w-3.5" />
              Save Progress
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}