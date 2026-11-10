import { Code2, ShoppingCart, School, LayoutDashboard } from "lucide-react";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="w-full relative overflow-hidden bg-gradient-to-br from-primary via-indigo-600 to-cyan animate-gradient text-white py-32 px-4">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Reveal>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              We Build Digital Solutions <br className="hidden md:block"/>
              <span className="text-accent">That Help Businesses Grow.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              From custom software and school management systems to final year projects — Ernesisera is your technology partner in Nigeria.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/start-project" variant="accent" className="px-8 py-4 text-lg">
                Start a Project
              </Button>
              <Button href="/services" variant="outline" className="px-8 py-4 text-lg text-white border-white hover:bg-white hover:text-primary">
                Explore Services
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services Test Section */}
      <section className="w-full max-w-7xl mx-auto px-4 py-24">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">Our Services</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Phase 1 check: These cards use hover-lift, gradient icons, and scroll-reveal.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Reveal delay={0.1}><ServiceCard icon={<Code2 size={28} />} title="Web Development" desc="Fast, responsive, and SEO-optimized websites built for business growth." /></Reveal>
          <Reveal delay={0.2}><ServiceCard icon={<LayoutDashboard size={28} />} title="Custom Software" desc="Bespoke web applications and business management systems." /></Reveal>
          <Reveal delay={0.3}><ServiceCard icon={<ShoppingCart size={28} />} title="E-commerce" desc="Secure online stores with payment integration and order tracking." /></Reveal>
          <Reveal delay={0.4}><ServiceCard icon={<School size={28} />} title="School Systems" desc="Centralized platforms for schools to manage students, staff, and grades." /></Reveal>
        </div>
      </section>

    </div>
  );
}