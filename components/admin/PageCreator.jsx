"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Loader2, Plus, Trash2, CheckCircle2, Link as LinkIcon, Image as ImageIcon } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PageCreator({ existingPage, onCancelEdit }) {
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    slug: "",
    category: "",
    headline: "",
    subheadline: "",
    image_url: "",
    problem_heading: "",
    solution_heading: "",
  });

  const [pains, setPains] = useState([""]);
  const [solutions, setSolutions] = useState([{ title: "", desc: "" }]);
  const [faqs, setFaqs] = useState([{ q: "", a: "" }]);

  // Load existing data if editing
  useEffect(() => {
    if (existingPage) {
      setFormData({
        slug: existingPage.slug,
        category: existingPage.category,
        headline: existingPage.headline,
        subheadline: existingPage.subheadline,
        image_url: existingPage.image_url || "",
        problem_heading: existingPage.problem_heading,
        solution_heading: existingPage.solution_heading,
      });
      setPains(existingPage.pains || [""]);
      setSolutions(existingPage.solutions || [{ title: "", desc: "" }]);
      setFaqs(existingPage.faqs || [{ q: "", a: "" }]);
      setSuccess(false);
    }
  }, [existingPage]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      slug: formData.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      category: formData.category,
      headline: formData.headline,
      subheadline: formData.subheadline,
      image_url: formData.image_url,
      problem_heading: formData.problem_heading,
      pains: pains.filter((p) => p.trim() !== ""),
      solution_heading: formData.solution_heading,
      solutions: solutions.filter((s) => s.title.trim() !== ""),
      faqs: faqs.filter((f) => f.q.trim() !== ""),
    };

    let error;
    
    if (existingPage) {
      const { error: updateError } = await supabase
        .from("industry_pages")
        .update(payload)
        .eq("id", existingPage.id);
      error = updateError;
    } else {
      const { error: insertError } = await supabase
        .from("industry_pages")
        .insert([payload]);
      error = insertError;
    }

    if (error) {
      alert("Error: " + error.message);
      setSaving(false);
      return;
    }

    setSuccess(true);
    setSaving(false);
  };

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 p-8 rounded-2xl text-center">
        <CheckCircle2 className="mx-auto text-green-600 mb-4" size={48} />
        <h3 className="text-xl font-bold text-ink mb-2">{existingPage ? "Page Updated!" : "Page Published!"}</h3>
        <p className="text-slate-600 mb-4 text-sm">
          Your page is live at:
        </p>
        <a
          href={`/solutions/${formData.slug}`}
          target="_blank"
          className="text-primary font-mono bg-white px-4 py-2 rounded-lg border border-green-300 inline-block"
        >
          /solutions/{formData.slug}
        </a>
        <div className="mt-6">
          <Button
            onClick={() => {
              setSuccess(false);
              if (onCancelEdit) {
                onCancelEdit();
              } else {
                setFormData({
                  slug: "", category: "", headline: "", subheadline: "",
                  image_url: "", problem_heading: "", solution_heading: "",
                });
                setPains([""]);
                setSolutions([{ title: "", desc: "" }]);
                setFaqs([{ q: "", a: "" }]);
              }
            }}
            variant="primary"
          >
            {existingPage ? "Back to Pages" : "Create Another"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      
      {existingPage && (
        <div className="flex justify-between items-center bg-yellow-50 border border-yellow-200 p-4 rounded-xl">
          <p className="text-sm font-semibold text-yellow-800">You are editing an existing page.</p>
          <button type="button" onClick={onCancelEdit} className="text-sm font-bold text-yellow-800 underline">Cancel Edit</button>
        </div>
      )}

      {/* Basic Info */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
        <h3 className="font-bold text-lg text-ink">1. Basic Info</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-ink block mb-1">URL Slug *</label>
            <input required name="slug" value={formData.slug} onChange={handleChange} placeholder="e.g. healthcare-clinics" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="text-sm font-medium text-ink block mb-1">Category *</label>
            <input required name="category" value={formData.category} onChange={handleChange} placeholder="e.g. Health and People" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-ink block mb-1">Headline *</label>
          <input required name="headline" value={formData.headline} onChange={handleChange} placeholder="e.g. Better patient experiences start here." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        </div>
        <div>
          <label className="text-sm font-medium text-ink block mb-1">Subheadline *</label>
          <textarea required name="subheadline" value={formData.subheadline} onChange={handleChange} rows="2" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        </div>
      </div>

      {/* Hero Image URL Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h3 className="font-bold text-lg text-ink mb-4 flex items-center gap-2">
          <ImageIcon size={20} className="text-primary" /> 2. Hero Image
        </h3>
        <div>
          <label className="text-sm font-medium text-ink block mb-1">Image URL</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LinkIcon size={16} className="text-slate-400" />
            </div>
            <input 
              name="image_url" 
              value={formData.image_url} 
              onChange={handleChange} 
              placeholder="https://images.unsplash.com/photo-..." 
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-300 text-sm" 
            />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Paste the link from the "Upload Image" tab, or any external image URL.
          </p>
        </div>

        {/* Live Image Preview */}
        {formData.image_url && (
          <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 relative h-48">
            <img 
              src={formData.image_url} 
              alt="Preview" 
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = "https://via.placeholder.com/800x400?text=Invalid+Image+URL" }}
            />
            <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
              Preview
            </div>
          </div>
        )}
      </div>

      {/* Pains */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-ink">3. The Pains (Problems)</h3>
          <button type="button" onClick={() => setPains([...pains, ""])} className="text-primary text-sm font-semibold flex items-center gap-1">
            <Plus size={16} /> Add Pain
          </button>
        </div>
        <input
          required
          placeholder="Problem Heading (e.g. Stockouts lose the sale.)"
          name="problem_heading"
          value={formData.problem_heading}
          onChange={handleChange}
          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm mb-3 font-semibold"
        />
        {pains.map((pain, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              value={pain}
              onChange={(e) => {
                const newPains = [...pains];
                newPains[i] = e.target.value;
                setPains(newPains);
              }}
              placeholder="Pain quote or description..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button type="button" onClick={() => setPains(pains.filter((_, idx) => idx !== i))} className="p-2 text-red-500">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Solutions */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-ink">4. Solutions</h3>
          <button type="button" onClick={() => setSolutions([...solutions, { title: "", desc: "" }])} className="text-primary text-sm font-semibold flex items-center gap-1">
            <Plus size={16} /> Add Solution
          </button>
        </div>
        <input
          required
          placeholder="Solution Heading (e.g. What we build for retail)"
          name="solution_heading"
          value={formData.solution_heading}
          onChange={handleChange}
          className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm mb-3 font-semibold"
        />
        {solutions.map((sol, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2 items-start">
            <input
              placeholder="Title"
              value={sol.title}
              onChange={(e) => {
                const newSol = [...solutions];
                newSol[i].title = e.target.value;
                setSolutions(newSol);
              }}
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              placeholder="Description"
              value={sol.desc}
              onChange={(e) => {
                const newSol = [...solutions];
                newSol[i].desc = e.target.value;
                setSolutions(newSol);
              }}
              className="md:col-span-2 px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button type="button" onClick={() => setSolutions(solutions.filter((_, idx) => idx !== i))} className="p-2 text-red-500 col-span-3 text-left">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* FAQs */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-ink">5. FAQs</h3>
          <button type="button" onClick={() => setFaqs([...faqs, { q: "", a: "" }])} className="text-primary text-sm font-semibold flex items-center gap-1">
            <Plus size={16} /> Add FAQ
          </button>
        </div>
        {faqs.map((faq, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-2 items-start">
            <input
              placeholder="Question"
              value={faq.q}
              onChange={(e) => {
                const newFaqs = [...faqs];
                newFaqs[i].q = e.target.value;
                setFaqs(newFaqs);
              }}
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              placeholder="Answer"
              value={faq.a}
              onChange={(e) => {
                const newFaqs = [...faqs];
                newFaqs[i].a = e.target.value;
                setFaqs(newFaqs);
              }}
              className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button type="button" onClick={() => setFaqs(faqs.filter((_, idx) => idx !== i))} className="p-2 text-red-500 col-span-2 text-left">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <Button type="submit" variant="primary" disabled={saving} className="w-full py-4 text-lg">
        {saving ? <><Loader2 className="animate-spin mr-2 w-5 h-5" /> Saving...</> : (existingPage ? "Save Changes" : "Publish Page")}
      </Button>
    </form>
  );
}