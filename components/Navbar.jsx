"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Code2, Building2 } from "lucide-react";
import Button from "./ui/Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const pathname = usePathname();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const isActive = (path) => pathname === path || pathname.startsWith(path + "/");

  const links = [
    { name: "Projects", href: "/projects" },
    { name: "Insights", href: "/insights" },
    { name: "Final Year", href: "/final-year" },
    { name: "Careers", href: "/careers" },
  ];

  const services = [
    { name: "Web Development", desc: "Fast, responsive websites", href: "/services/web-development" },
    { name: "Custom Software", desc: "Bespoke business systems", href: "/services/custom-software" },
    { name: "E-commerce", desc: "Secure online stores", href: "/services/ecommerce" },
    { name: "School Systems", desc: "Manage students and staff", href: "/services/school-management" },
  ];

  const industries = [
    { name: "Retail & E-Commerce", href: "/solutions/retail-ecommerce" },
    { name: "Real Estate", href: "/solutions/real-estate" },
    { name: "Churches", href: "/solutions/church-management" },
    { name: "Restaurants", href: "/solutions/restaurants-qsr" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display font-bold text-2xl text-ink tracking-tight">
              Ernesisera<span className="text-primary">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            
            {/* Services Dropdown */}
            <div className="relative group">
              <button className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-slate-50 ${isActive("/services") ? "text-primary" : "text-slate-600"}`}>
                Services <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
              </button>
              
              <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left group-hover:scale-100 scale-95">
                <div className="p-2">
                  {services.map((service) => (
                    <Link key={service.name} href={service.href} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="p-2 bg-primary/10 text-primary rounded-lg mt-0.5">
                        <Code2 size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-ink">{service.name}</p>
                        <p className="text-xs text-slate-500">{service.desc}</p>
                      </div>
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-2 pt-2">
                    <Link href="/services" className="block px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg">
                      View All Services &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Industries Dropdown */}
            <div className="relative group">
              <button className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-lg hover:bg-slate-50 ${isActive("/industries") || isActive("/solutions") ? "text-primary" : "text-slate-600"}`}>
                Industries <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
              </button>
              
              <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left group-hover:scale-100 scale-95">
                <div className="p-2">
                  {industries.map((industry) => (
                    <Link key={industry.name} href={industry.href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                      <div className="p-2 bg-slate-100 text-slate-600 rounded-lg">
                        <Building2 size={16} />
                      </div>
                      <p className="text-sm font-medium text-ink">{industry.name}</p>
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-2 pt-2">
                    <Link href="/industries" className="block px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg">
                      View All Industries &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Standard Links */}
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-slate-50 ${isActive(link.href) ? "text-primary" : "text-slate-600"}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button href="/start-project" variant="primary">
              Start a Project
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 text-ink" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 h-[calc(100vh-5rem)] overflow-y-auto px-4 py-6 shadow-lg">
          <div className="flex flex-col gap-2">
            
            {/* Mobile Services Accordion */}
            <div>
              <button 
                onClick={() => setActiveDropdown(activeDropdown === "services" ? null : "services")}
                className="w-full flex items-center justify-between py-3 text-base font-bold text-ink border-b border-slate-100"
              >
                Services
                <ChevronDown size={18} className={`transition-transform ${activeDropdown === "services" ? "rotate-180" : ""}`} />
              </button>
              {activeDropdown === "services" && (
                <div className="pl-4 py-2 space-y-1 bg-slate-50 rounded-lg my-2">
                  <Link href="/services" className="block py-2 text-sm font-semibold text-primary">All Services</Link>
                  {services.map(s => (
                    <Link key={s.name} href={s.href} className="block py-2 text-sm text-slate-600">{s.name}</Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Industries Accordion */}
            <div>
              <button 
                onClick={() => setActiveDropdown(activeDropdown === "industries" ? null : "industries")}
                className="w-full flex items-center justify-between py-3 text-base font-bold text-ink border-b border-slate-100"
              >
                Industries
                <ChevronDown size={18} className={`transition-transform ${activeDropdown === "industries" ? "rotate-180" : ""}`} />
              </button>
              {activeDropdown === "industries" && (
                <div className="pl-4 py-2 space-y-1 bg-slate-50 rounded-lg my-2">
                  <Link href="/industries" className="block py-2 text-sm font-semibold text-primary">All Industries</Link>
                  {industries.map(i => (
                    <Link key={i.name} href={i.href} className="block py-2 text-sm text-slate-600">{i.name}</Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Standard Links */}
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="py-3 text-base font-bold text-ink border-b border-slate-100"
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-6">
              <Button href="/start-project" variant="primary" className="w-full py-4 text-lg">
                Start a Project
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}