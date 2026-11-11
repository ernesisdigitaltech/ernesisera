"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Loader2, Plus, Trash2, CheckCircle2, Link as LinkIcon, Image as ImageIcon } from "lucide-react";
import Button from "@/components/ui/Button";

export default function DepartmentCreator({ existingDept, onCancelEdit }) {
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    slug: "",
    name: "",
    description: "",
    image_url: "",
  });

  const [topics, setTopics] = useState([""]);

  useEffect(() => {
    if (existingDept) {
      setFormData({
        slug: existingDept.slug,
        name: existingDept.name,
        description: existingDept.description || "",
        image_url: existingDept.image_url || "",
      });
      setTopics(existingDept.topics || [""]);
      setSuccess(false);
    }
  }, [existingDept]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      slug: formData.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      name: formData.name,
      description: formData.description,
      image_url: formData.image_url,
      topics: topics.filter((t) => t.trim() !== ""),
    };

    let error;
    
    if (existingDept) {
      const { error: updateError } = await supabase
        .from("final_year_departments")
        .update(payload)
        .eq("id", existingDept.id);
      error = updateError;
    } else {
      const { error: insertError } = await supabase
        .from("final_year_departments")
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
        <h3 className="text-xl font-bold text-ink mb-2">{existingDept ? "Department Updated!" : "Department Created!"}</h3>
        <p className="text-slate-600 mb-4 text-sm">Your page is live at:</p>
        <a
          href={`/final-year/${formData.slug}`}
          target="_blank"
          className="text-primary font-mono bg-white px-4 py-2 rounded-lg border border-green-300 inline-block"
        >
          /final-year/{formData.slug}
        </a>
        <div className="mt-6">
          <Button onClick={() => { setSuccess(false); onCancelEdit(); }} variant="primary">
            Back to List
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {existingDept && (
        <div className="flex justify-between items-center bg-yellow-50 border border-yellow-200 p-4 rounded-xl">
          <p className="text-sm font-semibold text-yellow-800">You are editing an existing department.</p>
          <button type="button" onClick={onCancelEdit} className="text-sm font-bold text-yellow-800 underline">Cancel Edit</button>
        </div>
      )}

      <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
        <h3 className="font-bold text-lg text-ink">1. Department Info</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-ink block mb-1">URL Slug *</label>
            <input required name="slug" value={formData.slug} onChange={handleChange} placeholder="e.g. computer-science" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
          <div>
            <label className="text-sm font-medium text-ink block mb-1">Department Name *</label>
            <input required name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Computer Science" className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium text-ink block mb-1">Short Description</label>
          <input name="description" value={formData.description} onChange={handleChange} placeholder="e.g. Explore our curated list of final year projects." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
        </div>
      </div>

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
            <input name="image_url" value={formData.image_url} onChange={handleChange} placeholder="https://images.unsplash.com/..." className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-300 text-sm" />
          </div>
        </div>
        {formData.image_url && (
          <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 relative h-40">
            <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-lg text-ink">3. Project Topics</h3>
          <button type="button" onClick={() => setTopics([...topics, ""])} className="text-primary text-sm font-semibold flex items-center gap-1">
            <Plus size={16} /> Add Topic
          </button>
        </div>
        {topics.map((topic, i) => (
          <div key={i} className="flex gap-2 mb-2">
            <input
              value={topic}
              onChange={(e) => {
                const newTopics = [...topics];
                newTopics[i] = e.target.value;
                setTopics(newTopics);
              }}
              placeholder="e.g. Design and Implementation of a Hospital Management System"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button type="button" onClick={() => setTopics(topics.filter((_, idx) => idx !== i))} className="p-2 text-red-500">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <Button type="submit" variant="primary" disabled={saving} className="w-full py-4 text-lg">
        {saving ? <><Loader2 className="animate-spin mr-2 w-5 h-5" /> Saving...</> : (existingDept ? "Save Changes" : "Publish Department")}
      </Button>
    </form>
  );
}