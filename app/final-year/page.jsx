import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import PageHeroImage from "@/components/PageHeroImage";
import FacultyAccordion from "@/components/FacultyAccordion";
import { supabase } from "@/lib/supabase";
import { Code2, FileText, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Final Year Projects | Ernesisera",
  description: "Browse final year project topics across 13 faculties and 105 departments.",
};

export const revalidate = 10;

export default async function FinalYearPage() {
  // Fetch departments from database
  const { data: depts } = await supabase
    .from("final_year_departments")
    .select("*")
    .eq("is_active", true);

  // Group departments by Faculty
  const facultiesList = [
    "Agriculture",
    "Arts / Humanities",
    "Basic Medical Sciences",
    "Clinical Sciences / Medicine & Surgery",
    "Education",
    "Engineering / Engineering Technology",
    "Environmental Sciences",
    "Law",
    "Management Sciences",
    "Pharmacy",
    "Sciences",
    "Social Sciences",
    "Veterinary Medicine"
  ];

  const groupedDepartments = facultiesList.map(facultyName => ({
    faculty: facultyName,
    departments: depts?.filter(d => d.faculty === facultyName) || []
  }));

  const packages = [
    { title: "Source Code Only", desc: "Full working project code for your chosen topic.", price: "₦30,000", features: ["Complete source code", "Database files", "Setup guide"] },
    { title: "Code + Documentation", desc: "Our most popular package. Everything you need to submit.", price: "₦60,000", features: ["Complete source code", "Chapters 1-5 (Word)", "Database files", "Setup guide"] },
    { title: "Complete Package", desc: "Code, docs, plus 1-on-1 defense preparation.", price: "₦100,000", features: ["Complete source code", "Chapters 1-5 (Word)", "Database files", "Defense preparation slides", "1-hour Zoom walkthrough"] },
  ];

  return (
    <div className="min-h-screen bg-dot-grid pb-20">
      <PageHeroImage 
        settingId="final_year_image" 
        title="Final Year Projects Without the Stress." 
        subtitle="Browse topics across all 13 faculties, or request a custom build tailored to your exact requirements."
      />

      <div className="pt-32">
        
        {/* What We Offer */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <Reveal delay={0.1}>
                <div className="p-8 rounded-2xl bg-surface border border-slate-100">
                  <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6"><Code2 size={32} /></div>
                  <h3 className="text-xl font-bold text-ink mb-3">Working Source Code</h3>
                  <p className="text-slate-600 text-sm">Clean, well-commented code that actually runs. Built with modern tech.</p>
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

        {/* Faculty Accordion Directory */}
        <section className="py-20 bg-surface border-y border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl font-bold text-ink mb-4">Browse by Faculty</h2>
                <p className="text-slate-600">Select your faculty to view the departments and available project topics.</p>
              </div>
            </Reveal>

            <div className="space-y-2">
              {groupedDepartments.map((group, i) => (
                <Reveal key={group.faculty} delay={i * 0.05}>
                  <FacultyAccordion 
                    faculty={group.faculty} 
                    departments={group.departments} 
                  />
                </Reveal>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-600 mb-4">Don't see your department? We cover all faculties.</p>
              <Button href="/final-year/request" variant="outline" className="px-8 py-3">
                Request Custom Topic <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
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
    </div>
  );
}