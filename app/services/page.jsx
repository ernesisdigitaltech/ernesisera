import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import PageHeroImage from "@/components/PageHeroImage";
import { Code2, LayoutDashboard, ShoppingCart, School, Church, Wrench, Briefcase, GraduationCap } from "lucide-react";

export const revalidate = 0; // <-- Forces Next.js to fetch fresh data on every visit

export const metadata = {
  title: "Services | Ernesisera",
  description: "Explore our digital solutions: Web development, custom software, e-commerce, school systems, and more.",
};

export default async function ServicesPage() {
  const allServices = [
    { icon: <Code2 size={28} />, title: "Web Development", desc: "Custom websites built for speed, SEO, and conversions." },
    { icon: <LayoutDashboard size={28} />, title: "Custom Software", desc: "Business management systems and web applications." },
    { icon: <ShoppingCart size={28} />, title: "E-commerce", desc: "Online stores with secure payment gateways." },
    { icon: <School size={28} />, title: "School Management", desc: "Platforms for student records, results, and fees." },
    { icon: <Church size={28} />, title: "Church Management", desc: "Member databases, events, and online giving." },
    { icon: <Wrench size={28} />, title: "Website Maintenance", desc: "Updates, security patches, and performance tuning." },
    { icon: <Briefcase size={28} />, title: "Digital Consulting", desc: "Technology strategy and roadmap planning." },
    { icon: <GraduationCap size={28} />, title: "Final Year Projects", desc: "Complete project development and documentation." },
  ];

  return (
    <div className="min-h-screen bg-dot-grid pb-20">
      <PageHeroImage 
        settingId="services_image" 
        title="Our Services" 
        subtitle="We provide end-to-end digital solutions tailored to your specific needs."
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {allServices.map((service, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}