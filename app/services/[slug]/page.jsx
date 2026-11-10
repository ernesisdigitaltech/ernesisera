import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// This acts as our database for now
const serviceData = {
  "web-development": {
    title: "Web Development",
    desc: "We build fast, responsive, and SEO-optimized websites that turn visitors into customers.",
    features: ["Mobile-first responsive design", "SEO optimization", "Lightning-fast load times", "Content management system", "Analytics integration"],
  },
  "custom-software": {
    title: "Custom Software",
    desc: "Off-the-shelf software rarely fits perfectly. We build custom applications tailored exactly to your business processes.",
    features: ["Business management systems", "Inventory & POS tracking", "User role management", "Automated reporting", "API integrations"],
  },
  "school-management": {
    title: "School Management Systems",
    desc: "A centralized platform to manage students, staff, grades, and fees efficiently.",
    features: ["Student database", "Result processing", "Fee tracking & payments", "Timetable management", "Parent portal"],
  },
  // Add more here later...
};

export default function ServiceDetail({ params }) {
  const service = serviceData[params.slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-surface py-20 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/services" className="inline-flex items-center text-sm font-medium text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to all services
          </Link>
          <Reveal>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-6">{service.title}</h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">{service.desc}</p>
            <div className="mt-8">
              <Button href="/start-project" variant="primary" className="px-8 py-3">
                Request this Service
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Details */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <Reveal>
          <h2 className="text-2xl font-bold text-ink mb-6">What's included:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.features.map((feature, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 bg-surface">
                <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                <span className="text-slate-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}