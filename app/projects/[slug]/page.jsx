import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { ArrowLeft, CheckCircle2, TrendingUp, AlertCircle, Lightbulb } from "lucide-react";

// Simple local database for case studies
const projectData = {
  "church-management": {
    title: "Church Management Platform",
    category: "Web App",
    problem: "The church was managing member records, event schedules, and financial giving across three different spreadsheets and a WhatsApp group. It caused massive administrative delays.",
    solution: "We built a centralized web application where admins can easily track members, schedule events, and integrate Paystack for seamless online giving.",
    features: ["Member Database & Directory", "Event Scheduling System", "Online Giving (Paystack)", "Admin Dashboard & Analytics"],
    result: "Reduced administrative workload by 60% and increased online giving participation by 40% within the first three months."
  },
  "school-system": {
    title: "School Management System",
    category: "Custom Software",
    problem: "A growing secondary school was struggling with manual result processing, leading to errors and delayed report cards for over 500 students.",
    solution: "We developed a custom system that automates grading, allows teachers to upload scores from their phones, and generates printable report cards instantly.",
    features: ["Automated Grade Calculation", "Student Portal", "Fee Tracking & Receipts", "Teacher Dashboard"],
    result: "Report card processing time reduced from 3 weeks to 2 days, with zero calculation errors."
  },
  "business-website": {
    title: "Corporate Business Website",
    category: "Web Development",
    problem: "A local consultancy firm had no online presence and was losing potential clients to competitors who appeared first on Google.",
    solution: "We designed a fast, modern, SEO-optimized website that clearly highlighted their services and included a lead capture form.",
    features: ["SEO Optimization", "Responsive Design", "Lead Capture Forms", "Blog Integration"],
    result: "Achieved first-page ranking for 5 local keywords and generated 3x more inbound leads in 60 days."
  }
};

export function generateMetadata({ params }) {
  const project = projectData[params.slug];
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title + " | Ernesisera Projects",
    description: project.problem,
  };
}

export default function ProjectDetail({ params }) {
  const project = projectData[params.slug];

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-surface py-20 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link href="/projects" className="inline-flex items-center text-sm font-medium text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all projects
          </Link>
          <Reveal>
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-semibold text-xs rounded-full mb-6 uppercase tracking-wider">
              {project.category}
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-6">{project.title}</h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
              A deep dive into how we solved a real business problem.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Details */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* The Problem */}
        <Reveal>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-xl shrink-0"><AlertCircle size={24} /></div>
            <div>
              <h2 className="text-2xl font-bold text-ink mb-3">The Problem</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{project.problem}</p>
            </div>
          </div>
        </Reveal>

        {/* The Solution */}
        <Reveal>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl shrink-0"><Lightbulb size={24} /></div>
            <div>
              <h2 className="text-2xl font-bold text-ink mb-3">The Solution</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{project.solution}</p>
            </div>
          </div>
        </Reveal>

        {/* Features */}
        <Reveal>
          <h2 className="text-2xl font-bold text-ink mb-6 border-b border-slate-100 pb-2">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-slate-100">
                <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                <span className="text-slate-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* The Result */}
        <Reveal>
          <div className="flex items-start gap-4 p-8 bg-green-50 rounded-2xl border border-green-100">
            <div className="p-3 bg-green-200 text-green-700 rounded-xl shrink-0"><TrendingUp size={24} /></div>
            <div>
              <h2 className="text-2xl font-bold text-green-900 mb-3">The Result</h2>
              <p className="text-green-800 text-lg leading-relaxed font-medium">{project.result}</p>
            </div>
          </div>
        </Reveal>

        <div className="text-center pt-8">
          <Button href="/start-project" variant="primary" className="px-8 py-3">
            Build Something Similar
          </Button>
        </div>
      </section>
    </div>
  );
}