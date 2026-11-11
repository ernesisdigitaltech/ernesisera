import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHeroImage from "@/components/PageHeroImage";
import { articles } from "@/lib/articles";
import { ArrowRight, BookOpen } from "lucide-react";

export const revalidate = 0; // <-- Forces Next.js to fetch fresh data on every visit

export const metadata = {
  title: "Insights & Articles | Ernesisera",
  description: "Technology insights, software pricing guides, and digital growth strategies for Nigerian businesses.",
};

export default async function InsightsPage() {
  return (
    <div className="min-h-screen bg-dot-grid pb-20">
      <PageHeroImage 
        settingId="insights_image" 
        title="Ernesisera Insights" 
        subtitle="Actionable advice on technology, software pricing, and digital growth for businesses."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article, i) => (
            <Reveal key={article.slug} delay={i * 0.1}>
              <Link 
                href={"/insights/" + article.slug}
                className="group block h-full p-8 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-glow hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-4">
                  <BookOpen size={16} />
                  {article.category}
                </div>
                <h2 className="text-2xl font-bold text-ink mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h2>
                <p className="text-slate-600 mb-6 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-slate-500 mt-auto pt-4 border-t border-slate-100">
                  <span>{article.date} • {article.readTime}</span>
                  <span className="text-primary font-medium flex items-center group-hover:translate-x-1 transition-transform">
                    Read <ArrowRight size={16} className="ml-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}