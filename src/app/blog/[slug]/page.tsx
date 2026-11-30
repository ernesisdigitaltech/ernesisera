'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { supabase, BlogPost } from '@/lib/supabase';
import ShareArticleButton from '@/components/ShareArticleButton'; // <-- ADDED

export default function BlogPostDetailPage() {
  const params = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPost() {
      if (!params?.slug) return;
      const { data } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', params.slug)
        .single();
      setPost((data as BlogPost) || null);
      setLoading(false);
    }
    loadPost();
  }, [params?.slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <div className="h-96 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Article not found</h1>
        <Link
          href="/blog"
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-indigo-600"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all posts
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {post.read_time}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(post.created_at).toLocaleDateString()}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          {post.title}
        </h1>

        {/* ADDED: byline + share row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-6">
          <div className="text-xs font-medium text-slate-500">
            Ernesisera · Ernesis Digital Tech (CAC) · {post.read_time}
          </div>

          <ShareArticleButton
            title={post.title}
            excerpt={post.excerpt}
            slug={post.slug}
          />
        </div>

        {post.cover_image && (
          <img
            src={post.cover_image}
            alt={post.title}
            className="mt-8 h-72 w-full rounded-3xl object-cover shadow-lg sm:h-96"
          />
        )}

        <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-700 sm:text-lg">
          {post.content.split('\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-indigo-100 bg-indigo-50/70 p-7">
          <h3 className="text-lg font-extrabold text-slate-900">
            Want something similar built for your business?
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Reach out directly to Ernesisera (Ernesis Digital Tech) to get started.
          </p>
          <Link
            href="/support"
            className="mt-4 inline-flex items-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </article>
  );
}