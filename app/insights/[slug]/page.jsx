import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/articles";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";

export function generateMetadata({ params }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return { title: "Article Not Found" };
  
  return {
    title: article.title + " | Ernesisera",
    description: article.excerpt,
  };
}

export default function ArticlePage({ params }) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. Dark Premium Hero Section */}
      <section className="bg-ink pt-20 pb-24 border-b border-slate-800 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <Link href="/insights" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-white transition-colors mb-10">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Insights
          </Link>
          
          <Reveal>
            <div className="inline-block px-3 py-1 bg-primary/20 border border-primary/30 text-primary font-semibold text-xs rounded-full mb-6 uppercase tracking-wider">
              {article.category}
            </div>
            
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-1.5"><User size={16} className="text-primary" /> Ernesisera Team</span>
              <span className="flex items-center gap-1.5"><Calendar size={16} className="text-primary" /> {article.date}</span>
              <span className="flex items-center gap-1.5"><Clock size={16} className="text-primary" /> {article.readTime}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Formatted Article Body */}
      <section className="py-16 md:py-24 max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal>
          {/* The 'prose' classes from @tailwindcss/typography will make this look like a magazine */}
          <div 
            className="prose prose-lg prose-slate max-w-none 
                       prose-headings:font-display prose-headings:font-bold prose-headings:text-ink 
                       prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-2
                       prose-p:leading-relaxed prose-p:text-slate-600 prose-p:mb-6
                       prose-strong:text-ink prose-strong:font-bold
                       prose-ul:bg-surface prose-ul:p-6 prose-ul:rounded-2xl prose-ul:border prose-ul:border-slate-200 prose-ul:list-none
                       prose-li:relative prose-li:pl-6 prose-li:mb-3 prose-li:text-slate-700
                       prose-li:before:content-['✓'] prose-li:before:absolute prose-li:before:left-0 prose-li:before:text-primary prose-li:before:font-bold
                       prose-a:text-primary prose-a:font-semibold hover:prose-a:text-indigo-700 hover:prose-a:underline
                       prose-em:text-slate-500 prose-em:text-sm"
            dangerouslySetInnerHTML={{ __html: article.content }} 
          />
        </Reveal>

        {/* 3. In-Article CTA */}
        <Reveal delay={0.2}>
          <div className="mt-20 p-8 md:p-12 bg-gradient-to-br from-primary to-indigo-700 rounded-3xl text-center shadow-xl shadow-primary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full"></div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">
              Need help with your project?
            </h3>
            <p className="text-white/80 mb-8 max-w-md mx-auto relative z-10">
              We build websites, custom software, and school management systems that help Nigerian businesses grow.
            </p>
            <Button href="/start-project" variant="accent" className="px-8 py-3 relative z-10">
              Start a Project
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}