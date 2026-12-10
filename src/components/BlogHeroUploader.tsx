'use client';

import React, { useId, useState } from 'react';
import { ImagePlus, UploadCloud, X, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface BlogHeroUploaderProps {
  value: string;
  onChange: (url: string) => void;
  onNotify?: (msg: string) => void;
  required?: boolean;
}

const MAX_DIMENSION = 1600;
const TARGET_MAX_BYTES = 1.4 * 1024 * 1024; // ~1.4MB for snappy mobile uploads

async function optimizeImageForUpload(file: File): Promise<File> {
  if (!file.type.startsWith('image/') || file.type === 'image/gif') {
    return file;
  }

  if (file.size <= TARGET_MAX_BYTES) {
    return file;
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let { width, height } = img;
      if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
        if (width >= height) {
          height = Math.round((height * MAX_DIMENSION) / width);
          width = MAX_DIMENSION;
        } else {
          width = Math.round((width * MAX_DIMENSION) / height);
          height = MAX_DIMENSION;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }
          const nextName = file.name.replace(/\.[^.]+$/, '.jpg');
          resolve(new File([blob], nextName, { type: 'image/jpeg' }));
        },
        'image/jpeg',
        0.84
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

export default function BlogHeroUploader({
  value,
  onChange,
  onNotify,
  required = true,
}: BlogHeroUploaderProps) {
  const inputId = useId();
  const [uploading, setUploading] = useState(false);
  const [localError, setLocalError] = useState('');

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const rawFile = e.target.files?.[0];
    e.target.value = '';
    if (!rawFile) return;

    setLocalError('');

    if (!rawFile.type.startsWith('image/')) {
      setLocalError('Please choose a valid image file (JPG, PNG, WebP).');
      return;
    }

    setUploading(true);
    try {
      const fileToUpload = await optimizeImageForUpload(rawFile);
      const safeName = fileToUpload.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const filePath = `blog-heroes/${Date.now()}-${safeName}`;

      // CHANGED: Uploading to 'blog-media' bucket
      const { error } = await supabase.storage
        .from('blog-media')
        .upload(filePath, fileToUpload, {
          cacheControl: '3600',
          upsert: false,
          contentType: fileToUpload.type || 'image/jpeg',
        });

      if (error) {
        setLocalError(`Upload failed: ${error.message}`);
        onNotify?.(`Upload failed: ${error.message}`);
        return;
      }

      // CHANGED: Getting URL from 'blog-media' bucket
      const { data } = supabase.storage
        .from('blog-media')
        .getPublicUrl(filePath);

      onChange(data.publicUrl);
      onNotify?.('Blog hero image uploaded!');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor={inputId}
          className="text-xs font-extrabold uppercase tracking-wider text-slate-700"
        >
          Hero Image {required ? '*' : '(Optional)'}
        </label>
        {value && !uploading && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Ready
          </span>
        )}
      </div>

      {/* Hidden input works on both mobile gallery/camera and desktop local files */}
      <input
        id={inputId}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        disabled={uploading}
        className="sr-only"
      />

      {/* Tap / Click Dropzone */}
      <label
        htmlFor={inputId}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition ${
          uploading
            ? 'cursor-wait border-indigo-300 bg-indigo-50/40'
            : 'border-slate-300 bg-slate-50/80 hover:border-indigo-500 hover:bg-indigo-50/50 active:scale-[0.99]'
        }`}
      >
        {uploading ? (
          <>
            <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
            <p className="mt-2 text-xs font-bold text-indigo-700">
              Uploading hero image to Supabase...
            </p>
          </>
        ) : (
          <>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              {value ? (
                <UploadCloud className="h-5 w-5" />
              ) : (
                <ImagePlus className="h-5 w-5" />
              )}
            </div>
            <p className="mt-2.5 text-xs font-extrabold text-slate-900">
              {value
                ? 'Tap to replace hero image from phone or device'
                : 'Tap to upload hero image from phone or local storage'}
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              JPG, PNG, or WebP · Large mobile photos auto-optimized
            </p>
          </>
        )}
      </label>

      {/* Keep URL synced + allow manual override if needed */}
      <div className="flex items-center gap-2">
        <input
          type="url"
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Uploaded image URL appears here automatically..."
          className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-700 outline-none focus:border-indigo-500"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            title="Clear hero image"
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:border-rose-300 hover:text-rose-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {localError && (
        <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
          {localError}
        </p>
      )}

      {/* Live Hero Preview */}
      {value && (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
          <img
            src={value}
            alt="Blog hero preview"
            className="h-44 w-full object-cover"
          />
        </div>
      )}
    </div>
  );
}