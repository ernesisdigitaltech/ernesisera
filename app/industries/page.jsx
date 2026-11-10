import Link from "next/link";
import Reveal from "@/components/Reveal";
import { School, Church, Building2, Stethoscope, Home, ShoppingBag, HeartHandshake, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Industries We Serve | Ernesisera",
  description: "We build custom digital solutions for schools, churches, healthcare, real estate, and businesses in Nigeria.",
};

const industries = [
  { slug: "education", icon: <School size={32} />, title: "Education", desc: "School management systems, student portals, and CBT platforms." },
  { slug: "churches", icon: <Church size={32} />, title: "Churches & Religious Orgs", desc: "Member databases, online giving, and event management." },
  { slug: "small-businesses", icon: <Building2 size={32} />, title: "Small Businesses", desc: "Corporate websites, e-commerce, and custom booking systems." },
  { slug: "healthcare", icon: <Stethoscope size={32} />, title: "Healthcare", desc: "Patient records, appointment scheduling, and clinic management." },
  { slug: "real-estate", icon: <Home size={32} />, title: "Real Estate", desc: "Property listing portals, agent dashboards, and CRM systems." },
  { slug: "ecommerce", icon: <ShoppingBag size={32} />, title: "E-commerce", desc: "Scalable online stores with secure payment integration." },
  { slug: "ngos", icon: <HeartHandshake size={32} />, title: "NGOs", desc: "Donor management, project tracking, and volunteer portals." },
];

export default function IndustriesPage() {
  return (
    <div className="bg-surface min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-6">Industries We Serve</h1>
            <p className="text-lg text-slate-600">Every industry has unique challenges. We build software tailored to your specific sector.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, i) => (
            <Reveal key={industry.slug} delay={i * 0.1}>
              <Link 
                href={"/industries/" + industry.slug}
                className="group block h-full p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-glow hover:border-primary/30 transition-all duration-300"
              >
                <div className="mb-6 p-4 w-fit rounded-2xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {industry.icon}
                </div>
                <h2 className="text-xl font-bold text-ink mb-3 group-hover:text-primary transition-colors">
                  {industry.title}
                </h2>
                <p className="text-slate-600 text-sm mb-6">
                  {industry.desc}
                </p>
                <div className="text-sm font-semibold text-primary flex items-center">
                  View Solutions <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}