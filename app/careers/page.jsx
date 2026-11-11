"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { Briefcase, Handshake, CheckCircle2, Loader2, Send, ArrowRight } from "lucide-react";

export default function CareersPage() {
  const [activeTab, setActiveTab] = useState("job");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Job Form State
  const [jobData, setJobData] = useState({
    name: "", email: "", phone: "", role: "", portfolio_url: "", message: ""
  });

  // Referral Form State
  const [refData, setRefData] = useState({
    name: "", email: "", phone: "", client_name: "", project_type: "", estimated_budget: "", project_details: ""
  });

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const { error: dbError } = await supabase.from("job_applications").insert([jobData]);

    if (dbError) {
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
      return;
    }
    setIsSubmitted(true);
    setIsLoading(false);
  };

  const handleRefSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const { error: dbError } = await supabase.from("contract_referrals").insert([refData]);

    if (dbError) {
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
      return;
    }
    setIsSubmitted(true);
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-dot-grid py-20 px-4 flex items-center justify-center">
        <div className="bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-slate-200 text-center max-w-xl mx-auto">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold text-ink mb-4">Submission Received!</h2>
          <p className="text-slate-600 mb-8">
            Thank you for reaching out to Ernesisera. Our team will review your submission and get back to you within 24-48 hours.
          </p>
          <Button href="/" variant="primary">Return to Homepage</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dot-grid py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-4">Join & Grow With Us</h1>
            <p className="text-lg text-slate-600">
              Whether you are a talented developer looking for contract work, or a well-connected individual with a project to refer, there is a place for you at Ernesisera.
            </p>
          </div>
        </Reveal>

        {/* Toggle Tabs */}
        <Reveal delay={0.1}>
          <div className="flex bg-white p-2 rounded-2xl border border-slate-200 shadow-sm mb-8">
            <button
              onClick={() => { setActiveTab("job"); setError(""); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all ${activeTab === "job" ? "bg-primary text-white shadow-md" : "text-slate-500 hover:bg-slate-50"}`}
            >
              <Briefcase size={18} /> Apply as a Professional
            </button>
            <button
              onClick={() => { setActiveTab("referral"); setError(""); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all ${activeTab === "referral" ? "bg-accent text-ink shadow-md" : "text-slate-500 hover:bg-slate-50"}`}
            >
              <Handshake size={18} /> Refer a Project (Earn %)
            </button>
          </div>
        </Reveal>

        {/* FORMS */}
        <Reveal delay={0.2}>
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200">
            
            {/* JOB APPLICATION FORM */}
            {activeTab === "job" && (
              <form onSubmit={handleJobSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Full Name *</label>
                    <input required value={jobData.name} onChange={(e) => setJobData({...jobData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Email Address *</label>
                    <input required type="email" value={jobData.email} onChange={(e) => setJobData({...jobData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="jane@example.com" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Phone / WhatsApp *</label>
                    <input required value={jobData.phone} onChange={(e) => setJobData({...jobData, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="080 1234 5678" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Field of Expertise *</label>
                    <select required value={jobData.role} onChange={(e) => setJobData({...jobData, role: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none bg-white">
                      <option value="">Select a role...</option>
                      <option value="frontend">Frontend Developer</option>
                      <option value="backend">Backend Developer</option>
                      <option value="fullstack">Fullstack Developer</option>
                      <option value="uiux">UI/UX Designer</option>
                      <option value="writer">Content Writer</option>
                      <option value="marketer">Digital Marketer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Portfolio / GitHub Link</label>
                  <input type="url" value={jobData.portfolio_url} onChange={(e) => setJobData({...jobData, portfolio_url: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="https://github.com/yourusername" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Why should we work with you? *</label>
                  <textarea required rows="4" value={jobData.message} onChange={(e) => setJobData({...jobData, message: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="Tell us a bit about your experience and the value you bring..."></textarea>
                </div>

                {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-200">{error}</div>}

                <Button type="submit" variant="primary" disabled={isLoading} className="w-full py-4 text-lg">
                  {isLoading ? <><Loader2 className="animate-spin mr-2 w-5 h-5" /> Submitting...</> : <>Submit Application <Send className="ml-2 w-5 h-5" /></>}
                </Button>
              </form>
            )}

            {/* REFERRAL FORM */}
            {activeTab === "referral" && (
              <form onSubmit={handleRefSubmit} className="space-y-6">
                <div className="bg-accent/10 border border-accent/20 p-4 rounded-xl mb-4">
                  <p className="text-sm text-ink font-medium">
                    <strong>How it works:</strong> If you know a business that needs a website, app, or software, submit their details here. If we close the deal, you earn a <strong>10% - 15% commission</strong> of the project value.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Your Name *</label>
                    <input required value={refData.name} onChange={(e) => setRefData({...refData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Your Email *</label>
                    <input required type="email" value={refData.email} onChange={(e) => setRefData({...refData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="you@example.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Your Phone *</label>
                    <input required value={refData.phone} onChange={(e) => setRefData({...refData, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="080 1234 5678" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Client / Business Name *</label>
                    <input required value={refData.client_name} onChange={(e) => setRefData({...refData, client_name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="The business you are referring" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Project Type *</label>
                    <select required value={refData.project_type} onChange={(e) => setRefData({...refData, project_type: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none bg-white">
                      <option value="">Select type...</option>
                      <option value="website">Business Website</option>
                      <option value="ecommerce">E-commerce Store</option>
                      <option value="school">School Management System</option>
                      <option value="church">Church Management Platform</option>
                      <option value="custom">Custom Web Application</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Estimated Budget</label>
                    <select value={refData.estimated_budget} onChange={(e) => setRefData({...refData, estimated_budget: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none bg-white">
                      <option value="">Select budget...</option>
                      <option value="under-500k">Under ₦500,000</option>
                      <option value="500k-1m">₦500,000 - ₦1,000,000</option>
                      <option value="over-1m">Over ₦1,000,000</option>
                      <option value="unknown">I don't know yet</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Project Details / How to reach the client *</label>
                  <textarea required rows="4" value={refData.project_details} onChange={(e) => setRefData({...refData, project_details: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none" placeholder="Tell us about the project and how we can contact the client..."></textarea>
                </div>

                {error && <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm border border-red-200">{error}</div>}

                <Button type="submit" variant="primary" disabled={isLoading} className="w-full py-4 text-lg">
                  {isLoading ? <><Loader2 className="animate-spin mr-2 w-5 h-5" /> Submitting...</> : <>Submit Referral <Send className="ml-2 w-5 h-5" /></>}
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}