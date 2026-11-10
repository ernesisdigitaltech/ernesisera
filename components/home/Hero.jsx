import Button from "../ui/Button";
import Reveal from "../Reveal";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-indigo-600 to-cyan animate-gradient text-white py-32 md:py-40 px-4">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <Reveal>
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            We Build Digital Solutions <br className="hidden md:block" />
            <span className="text-accent">That Help Businesses Grow.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            From custom software and school management systems to final year projects — Ernesisera is your technology partner in Nigeria.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button href="/start-project" variant="accent" className="px-8 py-4 text-lg w-full sm:w-auto">
              Start a Project <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button href="/services" variant="outline" className="px-8 py-4 text-lg text-white border-white hover:bg-white hover:text-primary w-full sm:w-auto">
              Explore Services
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}