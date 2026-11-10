import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import HomeCTA from "@/components/home/HomeCTA";
import ServiceCard from "@/components/ServiceCard";
import Estimator from "@/components/Estimator";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { articles } from "@/lib/articles";
import { 
  Code2, 
  LayoutDashboard, 
  ShoppingCart, 
  School, 
  Church, 
  GraduationCap 
} from "lucide-react";

export default function Home() {
  const topServices = [
    { icon: <Code2 size={28} />, title: "Web Development", desc: "Fast, responsive, SEO-optimized websites." },
    { icon: <LayoutDashboard size={28} />, title: "Custom Software", desc: "Bespoke web applications and management systems." },
    { icon: <ShoppingCart size={28} />, title: "E-commerce", desc: "Secure online stores with payment integration." },
    { icon: <School size={28} />, title: "School Systems", desc: "Centralized platforms to manage students and staff." },
    { icon: <Church size={28} />, title: "Church Platforms", desc: "Member engagement, giving, and event management." },
    { icon: <GraduationCap size={28} />, title: "Final Year Projects", desc: "Complete project source code, documentation, and defense prep." },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section (Updated with empathetic copy) */}
      <Hero />
      
      {/* 2. Services Preview */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">What We Do</h2>
                <p className="text-slate-600 max-w-2xl">We solve real problems with modern technology.</p>
              </div>
              <Link href="/services" className="text-primary font-semibold hover:underline">
                View all services &rarr;
              </Link>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topServices.map((service, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Estimator Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">How Much Will It Cost?</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">Use our interactive estimator to get a ballpark figure for your project instantly.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <Estimator />
          </Reveal>
        </div>
      </section>

      {/* 4. Why Choose Us (Updated for trust & ownership) */}
      <WhyUs />
      
      {/* 5. Latest Insights (Blog Preview) */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">Latest Insights</h2>
                <p className="text-slate-600 max-w-2xl">Technology advice and pricing guides for Nigerian businesses.</p>
              </div>
              <Link href="/insights" className="text-primary font-semibold hover:underline">
                View all articles &rarr;
              </Link>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.slice(0, 2).map((article, i) => (
              <Reveal key={article.slug} delay={i * 0.1}>
                <Link 
                  href={"/insights/" + article.slug}
                  className="group block h-full p-8 bg-surface rounded-2xl border border-slate-200 hover:shadow-md transition-all duration-300"
                >
                  <div className="text-xs font-bold text-primary mb-3 uppercase tracking-wider">
                    {article.category}
                  </div>
                  <h3 className="text-xl font-bold text-ink mb-3 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-6 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="text-sm font-medium text-primary flex items-center group-hover:translate-x-1 transition-transform">
                    Read Article &rarr;
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action */}
      <HomeCTA />
    </div>
  );
}