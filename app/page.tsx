import { ArrowRight, CheckCircle2, Code2, Layers, Smartphone, Zap } from "lucide-react";

const services = [
  { icon: Code2, title: "Web Development", desc: "Fast, modern websites built to convert.", color: "text-blue-600", bg: "bg-blue-100" },
  { icon: Layers, title: "Custom Software", desc: "Business systems tailored to how you work.", color: "text-amber-600", bg: "bg-amber-100" },
  { icon: Smartphone, title: "Mobile-Ready Design", desc: "Every screen looks great on every device.", color: "text-emerald-600", bg: "bg-emerald-100" },
  { icon: Zap, title: "Business Automation", desc: "Save hours with tools that do the work.", color: "text-purple-600", bg: "bg-purple-100" },
];

export default function Home() {
  return (
    <main className="min-h-screen font-sans antialiased bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="/" className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">
            Ernesisera
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-slate-700 md:flex">
            <a href="#services" className="transition-colors hover:text-blue-600">Services</a>
            <a href="#why" className="transition-colors hover:text-blue-600">Why Us</a>
            <a href="#start" className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-4 py-2 text-white transition-all hover:bg-blue-700 hover:shadow-lg">
              Start a Project <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            A product of Ernesis Digital Tech
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
            We build digital solutions that{" "}
            <span className="bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">help businesses grow.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Websites, custom software, school & church platforms, and e-commerce solutions — built for Nigerian businesses that want to win online.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#start" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5">
              Start a Project <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-slate-900 transition-all hover:border-blue-300 hover:text-blue-600 hover:-translate-y-0.5">
              See Services
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="text-center text-3xl font-bold text-slate-900 md:text-4xl">
          What we <span className="bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">deliver</span>
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-slate-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.bg}`}>
                <s.icon className={`h-6 w-6 ${s.color}`} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="bg-slate-900 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Why businesses choose <span className="text-amber-400">Ernesisera</span>
          </h2>
          <div className="mt-10 grid gap-6 text-left sm:grid-cols-2">
            {[
              "Modern, mobile-first websites built to convert",
              "Custom systems that fit how you actually work",
              "Transparent pricing and clear timelines",
              "Ongoing support — we don't disappear after launch",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-xl bg-white/5 p-4 transition-colors hover:bg-white/10">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <p className="text-sm text-slate-100">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="start" className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold md:text-4xl">
          Ready to <span className="bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">start your project?</span>
        </h2>
        <p className="mt-4 text-slate-600">
          Tell us what you're building. We'll get back within 24 hours with next steps.
        </p>
        <a href="mailto:hello@ernesisera.com" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3 text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5">
          Start a Project <ArrowRight className="h-4 w-4" />
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-10">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Ernesisera</p>
          <p className="mt-1">A product of Ernesis Digital Tech</p>
          <p className="mt-4 text-xs text-slate-400">
            © {new Date().getFullYear()} Ernesis Digital Tech. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}