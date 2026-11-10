"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Loader2, Plus, Trash2, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageUploader from "./ImageUploader";

export default function PageCreator() {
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

    const { error } = await supabase.from("industry_pages").insert([payload]);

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
        <h3 className="text-xl font-bold text-ink mb-2">Page Published!</h3>
        <p className="text-slate-600 mb-4 text-sm">
          Your new page is live at:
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
              setFormData({
                slug: "", category: "", headline: "", subheadline: "",
                image_url: "", problem_heading: "", solution_heading: "",
              });
              setPains([""]);
              setSolutions([{ title: "", desc: "" }]);
              setFaqs([{ q: "", a: "" }]);
            }}
            variant="primary"
          >
            Create Another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      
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

      {/* Image */}
      <div>
        <h3 className="font-bold text-lg text-ink mb-3">2. Hero Image</h3>
        <ImageUploader onUploadComplete={(url) => setFormData({ ...formData, image_url: url })} />
        {formData.image_url && (
          <p className="text-xs text-green-700 mt-2">
            ✅ Image attached: <span className="font-mono truncate">{formData.image_url}</span>
          </p>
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
        {saving ? <><Loader2 className="animate-spin mr-2 w-5 h-5" /> Publishing...</> : "Publish Page"}
      </Button>
    </form>
  );
}