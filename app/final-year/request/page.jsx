"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { Send, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function StudentRequestPage() {
  const router = useRouter();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    topic: "",
    deadline: "",
    budget: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const { error: dbError } = await supabase
      .from("student_requests")
      .insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          department: formData.department,
          topic: formData.topic || "Need help choosing",
          deadline: formData.deadline || null,
          budget: formData.budget || null,
        },
      ]);

    if (dbError) {
      console.error(dbError);
      setError("Something went wrong. Please try again or reach us on WhatsApp.");
      setIsLoading(false);
      return;
    }

    setIsSubmitted(true);
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <div className="bg-surface min-h-screen flex items-center justify-center px-4">
        <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-slate-200 text-center max-w-2xl mx-auto">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold text-ink mb-4">Request Received!</h2>
          <p className="text-slate-600 mb-8">
            Thank you, {formData.name}. We have received your final year project request and will review it shortly. Expect a response from us within 24 hours.
          </p>
          <Button href="/final-year" variant="primary">Back to Final Year Page</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal>
          <Link href="/final-year" className="inline-flex items-center text-sm font-medium text-primary hover:underline mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Final Year Page
          </Link>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-4">Request a Final Year Project</h1>
            <p className="text-lg text-slate-600">
              Fill out the form below. We will review your requirements and send you a quote and timeline within 24 hours.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Full Name *</label>
                  <input required name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Email Address *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="jane@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Phone / WhatsApp *</label>
                  <input required name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="080 1234 5678" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Department *</label>
                  <input required name="department" value={formData.department} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="Computer Science" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-ink mb-2">Project Topic (Leave blank if you need help choosing)</label>
                <input name="topic" value={formData.topic} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="e.g. Design and Implementation of a School Management System" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Deadline / Submission Date</label>
                  <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Package Preference</label>
                  <select name="budget" value={formData.budget} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all bg-white">
                    <option value="">Select a package...</option>
                    <option value="code-only">Source Code Only (₦30,000)</option>
                    <option value="code-docs">Code + Documentation (₦60,000)</option>
                    <option value="complete">Complete Package (₦100,000)</option>
                    <option value="custom">Custom / Not Sure</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-200">
                  {error}
                </div>
              )}

              <Button type="submit" variant="primary" className="w-full py-4 text-lg mt-4 shadow-glow" disabled={isLoading}>
                {isLoading ? <><Loader2 className="animate-spin mr-2 w-5 h-5" /> Submitting...</> : <>Submit Request <Send className="ml-2 w-5 h-5" /></>}
              </Button>
            </form>
          </div>
        </Reveal>
      </div>
    </div>
  );
}