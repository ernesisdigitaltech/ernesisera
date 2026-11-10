import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import HomeCTA from "@/components/home/HomeCTA";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { Code2, LayoutDashboard, ShoppingCart, School, Church, Wrench, Briefcase, GraduationCap } from "lucide-react";
import Link from "next/link";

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
      <Hero />
      
      {/* Services Preview */}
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

      <WhyUs />
      
      {/* Featured Projects Placeholder */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">Recent Work</h2>
            <p className="text-slate-600 mb-12">Real solutions for real businesses.</p>
            <div className="p-12 border-2 border-dashed border-slate-200 rounded-2xl bg-surface text-slate-400">
              Portfolio case studies coming soon...
            </div>
          </Reveal>
        </div>
      </section>

      <HomeCTA />
    </div>
  );
}