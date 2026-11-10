import Reveal from "@/components/Reveal";

export default function StartProjectPage() {
  return (
    <div className="py-24 max-w-3xl mx-auto px-4 min-h-screen text-center">
      <Reveal>
        <h1 className="font-display text-4xl font-bold text-ink mb-4">Start a Project</h1>
        <p className="text-slate-600 mb-12">Project request form and cost estimator coming in Phase 4.</p>
        <div className="p-16 border-2 border-dashed border-slate-200 rounded-2xl bg-surface text-slate-400">
          Form Under Construction
        </div>
      </Reveal>
    </div>
  );
}