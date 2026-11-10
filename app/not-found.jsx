import Link from "next/link";
import Button from "@/components/ui/Button";
import { Ghost } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-8">
        <Ghost size={48} />
      </div>
      <h1 className="font-display text-4xl md:text-6xl font-bold text-ink mb-4">404</h1>
      <h2 className="text-2xl font-bold text-ink mb-4">Page Not Found</h2>
      <p className="text-slate-600 mb-8 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link href="/" className="px-8 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
        Return to Homepage
      </Link>
    </div>
  );
}