import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { AlertCircle, CheckCircle2 } from "lucide-react";

// Revalidate every 10 seconds so admin updates show up quickly
export const revalidate = 10; 

export async function getPageData(slug) {
  const { data } = await supabase
    .from("industry_pages")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (data) {
    return {
      industry: data.category,
      image: data.image_url,
      headline: data.headline,
      subheadline: data.subheadline,
      problemHeading: data.problem_heading,
      pains: data.pains,
      solutionHeading: data.solution_heading,
      solutions: data.solutions,
      faqs: data.faqs,
      slug: data.slug,
    };
  }

  return null;
}

export async function generateMetadata({ params }) {
  const data = await getPageData(params.slug);
  if (!data) return { title: "Solution Not Found" };
  return {
    title: data.industry + " Software | Ernesisera",
    description: data.subheadline,
  };
}

export default async function SolutionPage({ params }) {
  // Await params for Next.js 15 compatibility
  const resolvedParams = await params;
  const data = await getPageData(resolvedParams.slug);

  if (!data) notFound();

  return (
    <div className="bg-surface min-h-screen">
      
      {/* 1. Dark Hero Section */}
      <section className="bg-ink pt-24 pb-48 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <Reveal>
            <div className="inline-block px-4 py-1.5 bg-primary/20 border border-primary/30 text-primary font-semibold text-sm rounded-full mb-6 uppercase tracking-wider">
              {data.industry}
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl mx-auto">
              {data.headline}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              {data.subheadline}
            </p>
            <Button href={"/start-project?type=" + data.slug} variant="accent" className="px-8 py-4 text-lg">
              Start Your Project
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 2. Floating Image Section */}
      {data.image && (
        <section className="relative max-w-5xl mx-auto px-4 sm:px-6 -mt-32 z-20 mb-20">
          <Reveal delay={0.2}>
            <div className="w-full h-[300px] md:h-[450px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
              <img src={data.image} alt={data.industry} className="w-full h-full object-cover" />
            </div>
          </Reveal>
        </section>
      )}

      {/* 3. The Problem */}
      <section className="pb-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">{data.problemHeading}</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.pains.map((pain, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="flex items-start gap-4 p-6 bg-red-50 rounded-2xl border border-red-100 h-full">
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={24} />
                  <p className="text-slate-700 italic">"{pain}"</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The Solution */}
      <section className="py-24 bg-surface border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">{data.solutionHeading}</h2>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.solutions.map((sol, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/30 transition-all h-full">
                  <div className="mb-4 text-primary"><CheckCircle2 size={28} /></div>
                  <h3 className="text-xl font-bold text-ink mb-2">{sol.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{sol.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink mb-10 text-center">Questions we hear often.</h2>
            <div className="space-y-4">
              {data.faqs.map((faq, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="p-6 bg-surface rounded-xl border border-slate-200">
                    <h3 className="font-bold text-ink mb-2 flex items-start gap-2">
                      <span className="text-primary font-black">Q.</span> {faq.q}
                    </h3>
                    <p className="text-slate-600 text-sm pl-6">{faq.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Reveal>
            <h2 className="font-display text-4xl font-bold text-white mb-6">
              Ready to upgrade your operations?
            </h2>
            <p className="text-xl text-white/80 mb-10">
              Let's build a system that helps your business grow.
            </p>
            <Button href={"/start-project?type=" + data.slug} variant="accent" className="px-10 py-4 text-lg">
              Talk to us about your business
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}