import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { BookOpen, CheckCircle2, ArrowRight } from "lucide-react";

export const revalidate = 10;

export async function getDeptData(slug) {
  const { data } = await supabase
    .from("final_year_departments")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  return data || null;
}

export async function generateMetadata({ params }) {
  const data = await getDeptData(params.slug);
  if (!data) return { title: "Department Not Found" };
  return {
    title: `Final Year ${data.name} Projects | Ernesisera`,
    description: data.description || `Browse project topics for ${data.name}.`,
  };
}

export default async function DepartmentTopicsPage({ params }) {
  const data = await getDeptData(params.slug);
  if (!data) notFound();

  return (
    <div className="min-h-screen bg-dot-grid pb-20">
      
      {/* Hero */}
      <section className="bg-ink pt-24 pb-48 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <Reveal>
            <div className="inline-block px-4 py-1.5 bg-primary/20 border border-primary/30 text-primary font-semibold text-sm rounded-full mb-6 uppercase tracking-wider">
              Department of {data.name}
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl mx-auto">
              Final Year Project Topics
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              {data.description || `Explore our curated list of approved project topics for ${data.name}.`}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Image */}
      {data.image_url && (
        <section className="relative max-w-5xl mx-auto px-4 sm:px-6 -mt-32 z-20 mb-20">
          <Reveal delay={0.2}>
            <div className="w-full h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
              <img src={data.image_url} alt={data.name} className="w-full h-full object-cover" />
            </div>
          </Reveal>
        </section>
      )}

      {/* Topics List */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <BookOpen size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-ink">Available Topics</h2>
                <p className="text-slate-500 text-sm">Choose a topic below or request a custom build.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.topics.map((topic, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-slate-100 hover:border-primary/30 transition-colors group">
                  <CheckCircle2 size={20} className="text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-slate-700 font-medium text-sm leading-relaxed group-hover:text-ink">{topic}</p>
                </div>
              ))}
            </div>

            {data.topics.length === 0 && (
              <p className="text-slate-500 text-center py-8">No specific topics listed yet. Request a custom topic!</p>
            )}

            <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-bold text-ink text-lg mb-1">Don't see what you're looking for?</h3>
                <p className="text-sm text-slate-600">We can build a custom project and write the documentation for any topic.</p>
              </div>
              <Button href="/final-year/request" variant="primary" className="whitespace-nowrap">
                Request Custom Project <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}