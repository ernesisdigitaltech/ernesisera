import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowRight, Church, School, Building2 } from "lucide-react";

export const metadata = {
  title: "Our Projects | Ernesisera",
  description: "See the real solutions we've built for churches, schools, and businesses in Nigeria.",
};

const caseStudies = [
  {
    slug: "church-management",
    icon: <Church size={28} />,
    title: "Church Management Platform",
    desc: "A centralized platform for announcements, service schedules, member engagement, and online giving.",
    tags: ["Web App", "Paystack", "Dashboard"],
  },
  {
    slug: "school-system",
    icon: <School size={28} />,
    title: "School Management System",
    desc: "Student records, result processing, and fee tracking for a growing secondary school.",
    tags: ["Education", "Database", "Automation"],
  },
  {
    slug: "business-website",
    icon: <Building2 size={28} />,
    title: "Corporate Business Website",
    desc: "A fast, SEO-optimized website that helped a local consultancy generate 3x more leads.",
    tags: ["Web Design", "SEO", "Lead Gen"],
  }
];

export default function ProjectsPage() {
  return (
    <div className="bg-surface min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-6">See What We Build</h1>
            <p className="text-lg text-slate-600">Real solutions for real businesses. Explore our recent case studies.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <Link 
                href={"/projects/" + project.slug}
                className="group block h-full p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-glow hover:border-primary/30 transition-all duration-300"
              >
                <div className="mb-6 p-3 w-fit rounded-xl bg-gradient-to-br from-primary to-cyan text-white group-hover:scale-110 transition-transform">
                  {project.icon}
                </div>
                <h2 className="text-2xl font-bold text-ink mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h2>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-surface text-xs font-semibold text-slate-600 rounded-full border border-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}