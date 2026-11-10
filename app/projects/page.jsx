import Reveal from "@/components/Reveal";

export default function ProjectsPage() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-4 min-h-screen text-center">
      <Reveal>
        <h1 className="font-display text-4xl font-bold text-ink mb-4">Our Projects</h1>
        <p className="text-slate-600 mb-12">Case studies and portfolio coming soon in Phase 5.</p>
        <div className="p-16 border-2 border-dashed border-slate-200 rounded-2xl bg-surface text-slate-400">
          Portfolio Under Construction
        </div>
      </Reveal>
    </div>
  );
}