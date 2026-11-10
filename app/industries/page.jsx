import Reveal from "@/components/Reveal";
import IndustryAccordion from "@/components/IndustryAccordion";
import { ShoppingBag, Stethoscope, Factory, HeartHandshake } from "lucide-react";

export const metadata = {
  title: "Industries We Serve | Ernesisera",
  description: "We build custom digital solutions for schools, churches, healthcare, e-commerce, and businesses in Nigeria.",
};

const industryCategories = [
  {
    title: "Commerce and Consumer",
    desc: "Better experiences for the people who buy, book and do business with you.",
    icon: <ShoppingBag size={32} />,
    sectors: [
      { name: "Retail & E-Commerce", link: "/solutions/retail-ecommerce" },
      { name: "Restaurants & QSR", link: "/solutions/restaurants-qsr" }, 
      { name: "Hospitality & Short-Lets", link: "/solutions/hospitality-short-lets" }, 
      { name: "Real Estate", link: "/solutions/real-estate" }, 
      { name: "Automotive", link: "/solutions/automotive" }, 
      { name: "Events & Weddings", link: "/solutions/events-weddings" }, 
      { name: "Media & Entertainment", link: "/solutions/media-entertainment" }
    ]
  },
  {
    title: "Health and People",
    desc: "Thoughtful systems for care, learning, and the services people rely on.",
    icon: <Stethoscope size={32} />,
    sectors: [
      { name: "Healthcare & Clinics", link: "/solutions/healthcare" }, 
      { name: "Education & EdTech", link: "/solutions/education" }, 
      { name: "Fitness, Beauty & Wellness", link: "/solutions/fitness-wellness" }, 
      { name: "Professional Services", link: "/solutions/professional-services" }, 
      { name: "Insurance", link: "/solutions/insurance" }
    ]
  },
  {
    title: "Operations and Assets",
    desc: "Connect the people, resources, and information that keep your business moving.",
    icon: <Factory size={32} />,
    sectors: [
      { name: "Logistics & Supply Chain", link: "/solutions/logistics" }, 
      { name: "Manufacturing", link: "/solutions/manufacturing" }, 
      { name: "Construction & Engineering", link: "/solutions/construction" }, 
      { name: "Agriculture & Agritech", link: "/solutions/agriculture" }, 
      { name: "Financial Services & Fintech", link: "/solutions/fintech" }
    ]
  },
  {
    title: "Public and Purpose",
    desc: "Make essential services easier to access, manage, and deliver.",
    icon: <HeartHandshake size={32} />,
    sectors: [
      { name: "Government & Public Sector", link: "/solutions/government" }, 
      { name: "NGOs & Non-Profits", link: "/solutions/ngos" }, 
      { name: "Churches & Religious Organizations", link: "/solutions/church-management" }
    ]
  }
];

export default function IndustriesPage() {
  return (
    <div className="bg-surface min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-6">Industries We Serve</h1>
            <p className="text-lg text-slate-600">Every industry has unique challenges. Explore the sectors we build for, or talk to us about yours.</p>
          </div>
        </Reveal>

        <div className="space-y-2">
          {industryCategories.map((category, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <IndustryAccordion 
                title={category.title} 
                desc={category.desc} 
                icon={category.icon} 
                sectors={category.sectors} 
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4}>
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-ink mb-4">Every industry is welcome.</h3>
            <p className="text-slate-600 mb-8">Don't see your sector listed? We build custom solutions for businesses of all types.</p>
            <a href="/start-project" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-glow">
              Tell us about your industry
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}