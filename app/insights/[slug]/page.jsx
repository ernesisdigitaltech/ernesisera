import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/articles";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";

// Generate SEO metadata dynamically for each article
export function generateMetadata({ params }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return { title: "Article Not Found" };
  
  return {
    title: \`\${article.title} | Ernesisera\`,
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
      {/* Article Header */}
      <section className="bg-surface py-20 border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link href="/insights" className="inline-flex items-center text-sm font-medium text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Insights
          </Link>
          <Reveal>
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-semibold text-xs rounded-full mb-6 uppercase tracking-wider">
              {article.category}
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-ink mb-6 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-1.5"><Calendar size={16} /> {article.date}</span>
              <span className="flex items-center gap-1.5"><Clock size={16} /> {article.readTime}</span>
              <span className="flex items-center gap-1.5"><User size={16} /> Ernesisera Team</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Article Body */}
      <section className="py-16 max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal>
          {/* We use dangerouslySetInnerHTML because our content is raw HTML strings in the database */}
          <div 
            className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:text-ink prose-a:text-primary hover:prose-a:text-indigo-700 prose-strong:text-ink"
            dangerouslySetInnerHTML={{ __html: article.content }} 
          />
        </Reveal>

        {/* In-Article CTA */}
        <Reveal delay={0.2}>
          <div className="mt-16 p-8 md:p-12 bg-gradient-to-br from-primary to-indigo-700 rounded-3xl text-center shadow-xl shadow-primary/20">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Need help with your project?
            </h3>
            <p className="text-white/80 mb-8 max-w-md mx-auto">
              We build websites, custom software, and school management systems that help Nigerian businesses grow.
            </p>
            <Button href="/start-project" variant="accent" className="px-8 py-3">
              Start a Project
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}