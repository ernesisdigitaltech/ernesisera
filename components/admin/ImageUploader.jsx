"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Upload, CheckCircle2, Loader2, Image as ImageIcon } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ImageUploader({ currentImage, onUploadComplete }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(currentImage || "");

  const handleUpload = async (e) => {
    e.preventDefault();
    e.stopPropagation(); // <--- ADD THIS LINE
    if (!file) return;
    setUploading(true);

    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from("site-images")
      .upload(fileName, file);

    if (error) {
      alert("Upload error: " + error.message);
      setUploading(false);
      return;
    }

    const { data: publicUrlData } = supabase.storage
      .from("site-images")
      .getPublicUrl(fileName);

    const newUrl = publicUrlData.publicUrl;
    setPreviewUrl(newUrl);
    setUploading(false);
    setFile(null);
    
    // Pass the URL back to the form instantly
    if (onUploadComplete) onUploadComplete(newUrl);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary/10 text-primary rounded-lg">
          <ImageIcon size={22} />
        </div>
        <h2 className="text-lg font-bold text-ink">Hero Image</h2>
      </div>

      {/* Image Preview */}
      {previewUrl && (
        <div className="mb-6 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
          <img 
            src={previewUrl} 
            alt="Preview" 
            className="w-full h-48 object-cover"
          />
        </div>
      )}

      <form onSubmit={handleUpload} className="space-y-3">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
        />
        <Button
          type="submit"
          variant="primary"
          disabled={!file || uploading}
          className="w-full py-2.5"
        >
          {uploading ? (
            <>
              <Loader2 className="animate-spin mr-2 w-4 h-4" /> Uploading...
            </>
          ) : (
            <>
              <Upload className="mr-2 w-4 h-4" /> Upload & Set Image
            </>
          )}
        </Button>
      </form>
    </div>
  );
}