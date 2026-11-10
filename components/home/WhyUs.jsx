import Reveal from "../Reveal";
import { ShieldCheck, Zap, HeartHandshake } from "lucide-react";

export default function WhyUs() {
  const features = [
    { icon: <Zap size={28} />, title: "Fast & Reliable", desc: "We build high-performance solutions optimized for speed and reliability." },
    { icon: <ShieldCheck size={28} />, title: "Secure by Default", desc: "Your business data and user information are always protected." },
    { icon: <HeartHandshake size={28} />, title: "Dedicated Support", desc: "We don't just build and leave. We support you as your business grows." },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">Why Choose Ernesisera?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We combine technical excellence with deep business understanding to deliver results that matter.</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="p-8 rounded-2xl bg-surface border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4 text-primary">{feature.icon}</div>
                <h3 className="text-xl font-bold text-ink mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}