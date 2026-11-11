import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { AlertCircle, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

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
      midImage: data.mid_image_url,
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
  const resolvedParams = await params;
  const data = await getPageData(resolvedParams.slug);

  if (!data) notFound();

  return (
    <div className="min-h-screen bg-dot-grid pb-24">
      
      {/* 1. Dark Hero Section */}
      <section className="bg-ink pt-24 pb-48 relative overflow-hidden">
        {/* Advanced glowing gradients */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/30 blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan/20 blur-[100px] rounded-full pointer-events-none mix-blend-screen"></div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <Reveal>
            <div className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-sm rounded-full mb-6 uppercase tracking-wider">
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

      {/* 2. Floating Hero Image with Glass Badge */}
      {data.image && (
        <section className="relative max-w-5xl mx-auto px-4 sm:px-6 -mt-32 z-20 mb-24">
          <Reveal delay={0.2}>
            <div className="relative w-full h-[300px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-slate-200 group">
              <img src={data.image} alt={data.industry} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              
              {/* Glassmorphism Floating Badge */}
              <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 bg-white/80 backdrop-blur-md border border-white/40 p-4 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="p-3 bg-primary text-white rounded-xl shadow-glow">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Enterprise Grade</p>
                  <p className="text-sm font-bold text-ink">Secure & Scalable</p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* 3. The Problem */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">{data.problemHeading}</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.pains.map((pain, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="flex items-start gap-4 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-red-100 shadow-sm h-full">
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={24} />
                  <p className="text-slate-700 italic">"{pain}"</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mid-Page Image (Split Layout) */}
      {data.midImage && (
        <section className="py-24 bg-ink relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <Reveal>
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full"></div>
                  <div className="relative w-full h-[400px] rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
                    <img src={data.midImage} alt="Secondary" className="w-full h-full object-cover" />
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Built for the future of your industry.</h2>
                  <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                    We don't just build software; we build growth engines. Our systems are designed to scale with your business, handle high traffic, and provide actionable insights.
                  </p>
                  <ul className="space-y-4">
                    {["Real-time data syncing", "Bank-grade security", "Automated workflows"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-white font-medium">
                        <div className="p-1 bg-accent text-ink rounded-full"><CheckCircle2 size={16} /></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 5. The Solutions */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">{data.solutionHeading}</h2>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.solutions.map((sol, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/40 transition-all duration-300 h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full group-hover:bg-primary/10 transition-colors"></div>
                  <div className="mb-5 p-3 bg-surface w-fit rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Zap size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-ink mb-3">{sol.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{sol.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink mb-10 text-center">Questions we hear often.</h2>
            <div className="space-y-4">
              {data.faqs.map((faq, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="p-6 bg-surface rounded-2xl border border-slate-200 hover:border-primary/30 transition-colors">
                    <h3 className="font-bold text-ink mb-2 flex items-start gap-2">
                      <span className="text-primary font-black">Q.</span> {faq.q}
                    </h3>
                    <p className="text-slate-600 text-sm pl-6 leading-relaxed">{faq.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-indigo-900"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan/20 blur-[100px] rounded-full mix-blend-screen pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to upgrade your operations?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Let's build a system that puts you years ahead of your competitors.
            </p>
            <Button href={"/start-project?type=" + data.slug} variant="accent" className="px-10 py-4 text-lg">
              Start Your Project
            </Button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}