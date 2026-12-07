'use client';

import React, { useEffect, useState } from 'react';
import { 
  Save, 
  X, 
  Eye, 
  EyeOff, 
  Bold, 
  Italic, 
  Heading, 
  Link as LinkIcon 
} from 'lucide-react';
import { BlogPost, supabase } from '@/lib/supabase';
import BlogHeroUploader from '@/components/BlogHeroUploader';

interface BlogPostEditorProps {
  post: BlogPost;
  onClose: () => void;
  onUpdated: (updated: BlogPost) => void;
  onNotify: (msg: string) => void;
}

export default function BlogPostEditor({
  post,
  onClose,
  onUpdated,
  onNotify,
}: BlogPostEditorProps) {
  const [title, setTitle] = useState(post.title);
  const [category, setCategory] = useState(post.category);
  const [excerpt, setExcerpt] = useState(post.excerpt);
  const [content, setContent] = useState(post.content);
  const [coverImage, setCoverImage] = useState(post.cover_image || '');
  const [published, setPublished] = useState<boolean>(post.published);
  const [saving, setSaving] = useState(false);

  const draftKey = `ernesiser-blog-draft-${post.id}`;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<{
        title: string;
        category: string;
        excerpt: string;
        content: string;
        coverImage: string;
        published: boolean;
      }>;
      if (saved.title !== undefined) setTitle(saved.title);
      if (saved.category !== undefined) setCategory(saved.category);
      if (saved.excerpt !== undefined) setExcerpt(saved.excerpt);
      if (saved.content !== undefined) setContent(saved.content);
      if (saved.coverImage !== undefined) setCoverImage(saved.coverImage);
      if (saved.published !== undefined) setPublished(saved.published);
    } catch {
      // Ignore malformed local draft
    }
  }, [draftKey]);

  useEffect(() => {
    try {
      localStorage.setItem(
        draftKey,
        JSON.stringify({
          title,
          category,
          excerpt,
          content,
          coverImage,
          published,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [draftKey, title, category, excerpt, content, coverImage, published]);

  function insertText(before: string, after: string = '') {
    const textarea = document.getElementById('blog-content') as HTMLTextAreaElement;
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);
    
    const newText = text.substring(0, start) + before + selected + after + text.substring(end);
    setContent(newText);
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, end + before.length);
    }, 0);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();

    if (!coverImage.trim()) {
      onNotify('Please keep or upload a hero image before saving.');
      return;
    }

    setSaving(true);
    const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
    const readTime = `${Math.max(2, Math.ceil(wordCount / 180))} min read`;

    const { data, error } = await supabase
      .from('blog_posts')
      .update({
        title: title.trim(),
        category,
        excerpt: excerpt.trim(),
        content: content.trim(),
        cover_image: coverImage.trim(),
        read_time: readTime,
        published,
      })
      .eq('id', post.id)
      .select()
      .single();

    setSaving(false);

    if (error) {
      onNotify(`Update failed: ${error.message}`);
      return;
    }

    try {
      localStorage.removeItem(draftKey);
    } catch {
      // Ignore storage errors
    }

    if (data) {
      onUpdated(data as BlogPost);
    }
    onNotify('Blog post updated!');
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="my-8 w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
              Edit Existing Post
            </span>
            <h3 className="text-lg font-black text-slate-900">
              Update Blog Article
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 hover:text-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4 p-6">
          <div>
            <label className="text-xs font-bold uppercase text-slate-700">
              Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold uppercase text-slate-700">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
              >
                {/* CHANGED: Updated to 10 categories */}
                <option>UI & Motion</option>
                <option>Development</option>
                <option>Business</option>
                <option>Technology</option>
                <option>AI & Automation</option>
                <option>Tutorials</option>
                <option>Tools & Resources</option>
                <option>Freelancing</option>
                <option>SEO & Performance</option>
                <option>Career & Learning</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-slate-700">
                Visibility
              </label>
              <button
                type="button"
                onClick={() => setPublished((p) => !p)}
                className={`mt-1 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition ${
                  published
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-amber-200 bg-amber-50 text-amber-800'
                }`}
              >
                {published ? (
                  <>
                    <Eye className="h-4 w-4" /> Published (Live)
                  </>
                ) : (
                  <>
                    <EyeOff className="h-4 w-4" /> Draft (Hidden)
                  </>
                )}
              </button>
            </div>
          </div>

          <BlogHeroUploader
            required
            value={coverImage}
            onChange={setCoverImage}
            onNotify={onNotify}
          />

          <div>
            <label className="text-xs font-bold uppercase text-slate-700">
              Excerpt *
            </label>
            <textarea
              rows={2}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold uppercase text-slate-700">
                Full Content (Markdown) *
              </label>
              
              <div className="flex gap-1">
                <button 
                  type="button" 
                  onClick={() => insertText('**', '**')} 
                  title="Bold" 
                  className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
                >
                  <Bold className="h-4 w-4" />
                </button>
                <button 
                  type="button" 
                  onClick={() => insertText('*', '*')} 
                  title="Italic" 
                  className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
                >
                  <Italic className="h-4 w-4" />
                </button>
                <button 
                  type="button" 
                  onClick={() => insertText('## ')} 
                  title="Heading" 
                  className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
                >
                  <Heading className="h-4 w-4" />
                </button>
                <button 
                  type="button" 
                  onClick={() => insertText('[', '](https://)')} 
                  title="Link" 
                  className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition"
                >
                  <LinkIcon className="h-4 w-4" />
                </button>
              </div>
            </div>

            <textarea
              id="blog-content"
              rows={8}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your article here. Use the buttons above to add bold text, headers, or links..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-mono outline-none focus:border-indigo-500 leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving Changes...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}