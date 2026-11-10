import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { Code2, FileText, ShieldCheck, GraduationCap } from "lucide-react";

export const metadata = {
  title: "Final Year Projects | Ernesisera",
  description: "Get complete final year project source code, documentation, and defense preparation for all departments.",
};

export default function FinalYearPage() {
  const packages = [
    { title: "Source Code Only", desc: "Full working project code for your chosen topic.", price: "₦30,000", features: ["Complete source code", "Database files", "Setup guide"] },
    { title: "Code + Documentation", desc: "Our most popular package. Everything you need to submit.", price: "₦60,000", features: ["Complete source code", "Chapters 1-5 (Word)", "Database files", "Setup guide"] },
    { title: "Complete Package", desc: "Code, docs, plus 1-on-1 defense preparation.", price: "₦100,000", features: ["Complete source code", "Chapters 1-5 (Word)", "Database files", "Defense preparation slides", "1-hour Zoom walkthrough"] },
  ];

  const departments = [
    "Computer Science", "Mass Communication", "Business Administration", 
    "Accounting", "Economics", "Engineering", "Public Admin", "Statistics", 
    "Microbiology", "Biochemistry", "All Other Departments"
  ];

  return (
    <div className="bg-surface min-h-screen">
      
      {/* Hero */}
      <section className="bg-ink pt-24 pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <Reveal>
            <div className="inline-block px-4 py-1.5 bg-primary/20 border border-primary/30 text-primary font-semibold text-sm rounded-full mb-6 uppercase tracking-wider">
              For Students & Researchers
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Final Year Projects <br />
              <span className="text-accent">Without the Stress.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              We provide working source code, high-quality Chapter 1-5 documentation, and defense prep for all departments. Get your project done in days, not months.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* UPDATED LINK HERE */}
              <Button href="/final-year/request" variant="accent" className="px-8 py-4 text-lg">
                Request a Project
              </Button>
              <Button href="#packages" variant="outline" className="px-8 py-4 text-lg text-white border-white hover:bg-white hover:text-ink">
                View Pricing
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Reveal delay={0.1}>
              <div className="p-8 rounded-2xl bg-surface border border-slate-100">
                <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6"><Code2 size={32} /></div>
                <h3 className="text-xl font-bold text-ink mb-3">Working Source Code</h3>
                <p className="text-slate-600 text-sm">Clean, well-commented code that actually runs. Built with modern tech (PHP, Python, React, etc).</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="p-8 rounded-2xl bg-surface border border-slate-100">
                <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6"><FileText size={32} /></div>
                <h3 className="text-xl font-bold text-ink mb-3">Chapter 1-5 Docs</h3>
                <p className="text-slate-600 text-sm">Professionally written documentation formatted to your school's exact requirements.</p>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="p-8 rounded-2xl bg-surface border border-slate-100">
                <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6"><ShieldCheck size={32} /></div>
                <h3 className="text-xl font-bold text-ink mb-3">Defense Prep</h3>
                <p className="text-slate-600 text-sm">We explain the code to you so you can confidently answer any question during your defense.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-surface border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-6">
              <GraduationCap className="text-primary w-8 h-8" />
              <h2 className="font-display text-3xl font-bold text-ink">All Departments Covered</h2>
            </div>
            <p className="text-slate-600 mb-10">We have ready-made topics and custom builds for every faculty.</p>
            <div className="flex flex-wrap justify-center gap-3">
              {departments.map((dept, i) => (
                <span key={i} className="px-4 py-2 bg-white rounded-lg border border-slate-200 text-sm font-medium text-slate-700 shadow-sm hover:border-primary/50 transition-colors">
                  {dept}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-4">Transparent Pricing</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">Choose the package that fits your needs. No hidden fees.</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all bg-white flex flex-col h-full">
                  <h3 className="text-xl font-bold text-ink mb-2">{pkg.title}</h3>
                  <p className="text-sm text-slate-500 mb-6">{pkg.desc}</p>
                  <div className="text-4xl font-display font-bold text-primary mb-6">{pkg.price}</div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {pkg.features.map((feat, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-700">
                        <ShieldCheck size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  {/* UPDATED LINK HERE */}
                  <Button href="/final-year/request" variant={i === 1 ? "primary" : "outline"} className="w-full">
                    Select {pkg.title}
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}