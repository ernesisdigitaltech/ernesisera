"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Upload, Copy, CheckCircle2, Loader2, Image as ImageIcon } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ImageUploader({ onUploadComplete }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setUploadedUrl("");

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

    setUploadedUrl(publicUrlData.publicUrl);
    setUploading(false);
    setFile(null);
    
    // If parent wants to know the URL
    if (onUploadComplete) onUploadComplete(publicUrlData.publicUrl);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(uploadedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-primary/10 text-primary rounded-lg">
          <ImageIcon size={22} />
        </div>
        <h2 className="text-lg font-bold text-ink">Upload Image</h2>
      </div>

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
              <Upload className="mr-2 w-4 h-4" /> Upload to Supabase
            </>
          )}
        </Button>
      </form>

      {uploadedUrl && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl">
          <p className="text-xs font-semibold text-green-800 mb-2 flex items-center gap-1.5">
            <CheckCircle2 size={14} /> Upload successful. Copy URL:
          </p>
          <div className="flex items-center gap-2">
            <input
              readOnly
              value={uploadedUrl}
              className="w-full px-2 py-1.5 bg-white rounded text-xs text-slate-600 border border-green-300"
            />
            <button
              type="button"
              onClick={copyToClipboard}
              className="p-1.5 bg-green-600 text-white rounded hover:bg-green-700 shrink-0"
            >
              {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}