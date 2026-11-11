"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Save, Image as ImageIcon, CheckCircle2, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";

const PAGES = [
  { id: "services_image", label: "Services Page" },
  { id: "projects_image", label: "Projects Page" },
  { id: "insights_image", label: "Insights Page" },
  { id: "final_year_image", label: "Final Year Page" },
  { id: "start_project_image", label: "Start a Project Page" },
];

export default function SiteImageManager() {
  const [images, setImages] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("site_settings").select("*");
    if (!error && data) {
      const imageMap = {};
      data.forEach((row) => {
        imageMap[row.id] = row.image_url || "";
      });
      setImages(imageMap);
    }
    setLoading(false);
  };

  const handleChange = (id, value) => {
    setImages({ ...images, [id]: value });
    setSaved(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);

    const updates = Object.keys(images).map((id) => ({
      id,
      image_url: images[id],
    }));

    const { error } = await supabase
      .from("site_settings")
      .upsert(updates, { onConflict: "id" });

    if (error) {
      alert("Error saving: " + error.message);
      setSaving(false);
    } else {
      setSaved(true);
      setSaving(false);
      
      // Wait 1.5 seconds so you can see the "Saved" message, then reload the page
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-500">
        <Loader2 className="animate-spin mx-auto mb-4" size={32} />
        Loading settings...
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-primary/10 text-primary rounded-lg">
            <ImageIcon size={24} />
          </div>
          <h2 className="text-xl font-bold text-ink">Page Hero Images</h2>
        </div>
        <p className="text-sm text-slate-500 mb-8">
          Upload images in the "Upload Image" tab, then paste the URLs below to assign them to each core page.
        </p>

        <div className="space-y-6">
          {PAGES.map((page) => (
            <div key={page.id} className="border-b border-slate-100 pb-6 last:border-0">
              <label className="block text-sm font-bold text-ink mb-2">{page.label}</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={images[page.id] || ""}
                  onChange={(e) => handleChange(page.id, e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-primary/50 outline-none"
                />
              </div>
              
              {/* Image Preview */}
              {images[page.id] && (
                <div className="mt-3 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 h-32 w-full max-w-sm relative">
                  <img 
                    src={images[page.id]} 
                    alt="Preview" 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                    Preview
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-4">
          <Button onClick={handleSave} disabled={saving} variant="primary" className="px-8 py-3">
            {saving ? (
              <>
                <Loader2 className="animate-spin mr-2 w-4 h-4" /> Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 w-4 h-4" /> Save Images
              </>
            )}
          </Button>
          {saved && (
            <span className="text-green-600 text-sm font-semibold flex items-center gap-1 animate-fade-up">
              <CheckCircle2 size={16} /> Saved! Reloading...
            </span>
          )}
        </div>
      </div>
    </div>
  );
}