import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

// Industry database
const industryData = {
  education: {
    title: "Technology for Education",
    desc: "We build systems that save school administrators time and improve the experience for students and parents.",
    solutions: ["School Management Systems", "Computer-Based Testing (CBT) platforms", "Student Portals & Result Checkers", "Fee Tracking & Payment Integration"]
  },
  churches: {
    title: "Technology for Churches",
    desc: "Help your members stay connected, give seamlessly, and manage church operations without the administrative headache.",
    solutions: ["Church Management Platforms", "Online Giving (Paystack/Flutterwave)", "Event & Service Scheduling", "Member Database & Follow-up Tools"]
  },
  "small-businesses": {
    title: "Technology for Small Businesses",
    desc: "Compete with the big players by establishing a professional online presence and automating your daily operations.",
    solutions: ["Professional Business Websites", "E-commerce Stores", "Appointment Booking Systems", "Custom Inventory & POS"]
  },
  healthcare: {
    title: "Technology for Healthcare",
    desc: "Secure, reliable systems that help clinics and hospitals manage patients and staff more effectively.",
    solutions: ["Electronic Medical Records (EMR)", "Patient Appointment Scheduling", "Pharmacy Inventory Management", "Staff Roster Systems"]
  },
  "real-estate": {
    title: "Technology for Real Estate",
    desc: "Showcase properties beautifully and manage your leads efficiently with a custom real estate platform.",
    solutions: ["Property Listing Portals", "Agent Management Dashboards", "Lead Capture & CRM Systems", "Virtual Tour Integrations"]
  },
  ecommerce: {
    title: "Technology for E-commerce",
    desc: "Turn visitors into buyers with fast, secure, and frictionless online shopping experiences.",
    solutions: ["Custom E-commerce Websites", "Payment Gateway Integration", "Abandoned Cart Recovery", "Inventory & Order Tracking"]
  },
  ngos: {
    title: "Technology for NGOs",
    desc: "Amplify your impact with tools that help you manage donors, track projects, and report transparently.",
    solutions: ["Donor Management Systems", "Project Tracking Dashboards", "Volunteer Portals", "Donation Payment Integration"]
  }
};

export function generateMetadata({ params }) {
  const data = industryData[params.slug];
  if (!data) return { title: "Industry Not Found" };
  return {
    title: data.title + " | Ernesisera",
    description: data.desc,
  };
}

export default function IndustryDetail({ params }) {
  const data = industryData[params.slug];

  if (!data) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-surface py-20 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link href="/industries" className="inline-flex items-center text-sm font-medium text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Industries
          </Link>
          <Reveal>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-6">{data.title}</h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">{data.desc}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal>
          <h2 className="text-2xl font-bold text-ink mb-8">Solutions we build:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.solutions.map((solution, i) => (
              <div key={i} className="flex items-start gap-3 p-5 rounded-xl border border-slate-100 bg-surface hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                <span className="text-slate-700 font-medium">{solution}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-16 p-8 md:p-12 bg-gradient-to-br from-primary to-indigo-700 rounded-3xl text-center shadow-xl shadow-primary/20">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to upgrade your operations?
            </h3>
            <p className="text-white/80 mb-8 max-w-md mx-auto">
              Let's discuss how we can build a custom solution for your specific industry needs.
            </p>
            <Button href="/start-project" variant="accent" className="px-8 py-3">
              Start a Project
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}