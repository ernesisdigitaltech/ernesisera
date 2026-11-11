import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="font-display font-bold text-2xl text-white">
              Ernesisera<span className="text-primary">.</span>
            </Link>
            <p className="mt-4 text-sm max-w-xs">
              Software, Digital Solutions & Technology Insights. We build digital solutions that help businesses grow.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-accent transition-colors">Web Development</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Custom Software</Link></li>
              <li><Link href="/final-year" className="hover:text-accent transition-colors">Final Year Projects</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/projects" className="hover:text-accent transition-colors">Projects</Link></li>
              <li><Link href="/insights" className="hover:text-accent transition-colors">Insights</Link></li>
              <li><Link href="/careers" className="hover:text-accent transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-sm text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Ernesisera. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Made in Nigeria 🇳🇬</p>
        </div>
      </div>
    </footer>
  );
}