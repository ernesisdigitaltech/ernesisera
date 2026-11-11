import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { Mail, Clock, MessageCircle, Building2, Users, ShieldCheck, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact Us | Ernesisera",
  description: "Get in touch with Ernesisera. Email us, chat on WhatsApp, or learn more about our team of experts.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-dot-grid pb-20">
      
      {/* Hero Section */}
      <section className="bg-ink pt-24 pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <Reveal>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Let's Build Something <span className="text-accent">Exceptional.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Have a project in mind, need support, or just want to say hello? Our team is ready to help you scale your business with technology.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Cards */}
          <Reveal delay={0.1} className="lg:col-span-1 space-y-4">
            
            {/* Email Card */}
            <a href="mailto:ernesisdigitaltech@gmail.com" className="block bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-glow hover:border-primary/30 transition-all group">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-primary/10 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <h3 className="font-bold text-ink">Email Us</h3>
              </div>
              <p className="text-slate-600 font-medium break-all">ernesisdigitaltech@gmail.com</p>
              <p className="text-sm text-slate-400 mt-2">We reply within 24 hours.</p>
            </a>

            {/* WhatsApp Card */}
            <a href="https://wa.me/2348169486462" target="_blank" rel="noopener noreferrer" className="block bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-glow-accent hover:border-green-400 transition-all group">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-green-100 text-green-600 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <MessageCircle size={24} />
                </div>
                <h3 className="font-bold text-ink">WhatsApp Us</h3>
              </div>
              <p className="text-slate-600 font-medium">+234 816 948 6462</p>
              <p className="text-sm text-slate-400 mt-2">Fastest way to reach us.</p>
            </a>

            {/* Hours Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-slate-100 text-slate-600 rounded-xl">
                  <Clock size={24} />
                </div>
                <h3 className="font-bold text-ink">Business Hours</h3>
              </div>
              <p className="text-slate-600 font-medium">Open 24/7</p>
              <p className="text-sm text-slate-400 mt-2">We are always available for you.</p>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Button href="/start-project" variant="primary" className="w-full py-4 text-lg shadow-glow">
                Start a Project Instead
              </Button>
            </div>

          </Reveal>

          {/* About Platform Section */}
          <Reveal delay={0.2} className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm">
            <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-semibold text-sm rounded-full mb-6 uppercase tracking-wider">
              About Ernesisera
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mb-6">
              A Registered Technology Partner You Can Trust.
            </h2>
            
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed mb-10">
              <p>
                Ernesisera is a fully registered digital solutions company powered by a dedicated team of seasoned experts. We don't just write code; we engineer systems that drive business growth.
              </p>
              <p>
                Our team comprises specialists in every facet of the digital ecosystem — from UI/UX designers and software engineers to digital marketers and project managers. This multidisciplinary approach ensures that every project we deliver is technically robust, visually stunning, and strategically aligned with your business goals.
              </p>
              <p>
                Whether you are a startup needing a landing page, an enterprise requiring a complex management system, or a student looking for final year project assistance, our experts are equipped to handle it all with absolute professionalism.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-primary" size={24} />
                <span className="font-semibold text-ink text-sm">Registered Business</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="text-primary" size={24} />
                <span className="font-semibold text-ink text-sm">Expert Team</span>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="text-primary" size={24} />
                <span className="font-semibold text-ink text-sm">Professional Delivery</span>
              </div>
            </div>
          </Reveal>

        </div>
      </section>
    </div>
  );
}