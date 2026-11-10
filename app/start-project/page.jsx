"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

function ProjectForm() {
  const searchParams = useSearchParams();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    projectType: "",
    problem: "",
    budget: "",
    timeline: "",
  });

  useEffect(() => {
    const type = searchParams.get("type");
    const features = searchParams.get("features");
    
    if (type || features) {
      setFormData((prev) => ({
        ...prev,
        projectType: type || "",
        // If they came from the estimator with features, pre-fill the textarea
        problem: features ? `I need these features: ${features.replace(/,/g, ", ")}. My specific problem is: ` : "",
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // If they change the project type, reset the budget field
    // so they don't accidentally submit a business budget for a student project
    if (name === "projectType") {
      setFormData({ ...formData, [name]: value, budget: "" });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const { error: dbError } = await supabase
      .from("project_requests")
      .insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          business_name: formData.businessName || null,
          project_type: formData.projectType,
          problem: formData.problem,
          budget: formData.budget || null,
          timeline: formData.timeline || null,
        },
      ]);

    if (dbError) {
      console.error(dbError);
      setError("Something went wrong. Please try again or contact us on WhatsApp.");
      setIsLoading(false);
      return;
    }

    setIsSubmitted(true);
    setIsLoading(false);
  };

  // Dynamic Budget Options
  const renderBudgetOptions = () => {
    if (formData.projectType === "final-year") {
      return (
        <>
          <option value="">Select package...</option>
          <option value="30k">Source Code Only (₦30,000)</option>
          <option value="60k">Code + Documentation (₦60,000)</option>
          <option value="100k">Complete Package (₦100,000)</option>
          <option value="custom">Custom / Not Sure</option>
        </>
      );
    }
    
    // Default business budgets
    return (
      <>
        <option value="">Select budget...</option>
        <option value="under-200k">Under ₦200,000</option>
        <option value="200k-500k">₦200,000 - ₦500,000</option>
        <option value="500k-1m">₦500,000 - ₦1,000,000</option>
        <option value="over-1m">Over ₦1,000,000</option>
      </>
    );
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-slate-200 text-center max-w-2xl mx-auto">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-3xl font-bold text-ink mb-4">Request Received!</h2>
        <p className="text-slate-600 mb-8">
          Thank you, {formData.name}. We have received your project details and will review them shortly. Expect an email from us within 24 hours.
        </p>
        <Button href="/" variant="primary">Return to Homepage</Button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Full Name *</label>
            <input required name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Email Address *</label>
            <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="john@example.com" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Phone / WhatsApp *</label>
            <input required name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="080 1234 5678" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Business Name (Optional)</label>
            <input name="businessName" value={formData.businessName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="Your Company Ltd" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink mb-2">What are you building? *</label>
          <select required name="projectType" value={formData.projectType} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all bg-white">
            <option value="">Select project type...</option>
            <option value="website">Business Website</option>
            <option value="ecommerce">E-commerce Store</option>
            <option value="school">School Management System</option>
            <option value="church">Church Management Platform</option>
            <option value="custom">Custom Web Application</option>
            <option value="final-year">Final Year Project</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink mb-2">What problem are you trying to solve? *</label>
          <textarea required name="problem" value={formData.problem} onChange={handleChange} rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="Describe your current process, pain points, or what you need this system to do..."></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Estimated Budget</label>
            <select name="budget" value={formData.budget} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all bg-white">
              {/* Renders dynamic options based on projectType */}
              {renderBudgetOptions()}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink mb-2">Preferred Timeline</label>
            <select name="timeline" value={formData.timeline} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all bg-white">
              <option value="">Select timeline...</option>
              <option value="urgent">Urgent (1-2 weeks)</option>
              <option value="standard">Standard (3-6 weeks)</option>
              <option value="flexible">Flexible (2+ months)</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-200">
            {error}
          </div>
        )}

        <Button type="submit" variant="primary" className="w-full py-4 text-lg mt-4 shadow-glow" disabled={isLoading}>
          {isLoading ? <><Loader2 className="animate-spin mr-2 w-5 h-5" /> Submitting...</> : <>Submit Project Request <Send className="ml-2 w-5 h-5" /></>}
        </Button>
      </form>
    </div>
  );
}

export default function StartProjectPage() {
  return (
    <div className="bg-surface min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-4">Start a Project</h1>
            <p className="text-lg text-slate-600">
              Tell us what you need. Fill out the form below and we will get back to you with a custom quote and timeline within 24 hours.
            </p>
          </div>
        </Reveal>

        <Suspense fallback={<div className="text-center text-slate-500">Loading form...</div>}>
          <Reveal delay={0.1}>
            <ProjectForm />
          </Reveal>
        </Suspense>
      </div>
    </div>
  );
}