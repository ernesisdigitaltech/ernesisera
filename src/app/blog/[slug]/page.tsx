import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';
import { BlogPost } from '@/lib/supabase';
import BlogPostClient from './BlogPostClient';

// Initialize Supabase for server-side fetching (Edge/Node)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 1. DYNAMIC METADATA FOR SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  
  const { data: post } = await supabase
    .from('blog_posts')
    .select('title, excerpt, cover_image')
    .eq('slug', slug)
    .single();

  if (!post) {
    return { title: 'Article Not Found | Ernesisera' };
  }

  return {
    title: `${post.title} | Ernesisera Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      // Next.js automatically uses the opengraph-image.tsx in this folder, 
      // but passing the cover image here also helps standard crawlers.
      images: [post.cover_image || '/og-fallback.jpg'], 
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.cover_image || '/og-fallback.jpg'],
    },
  };
}

// 2. SERVER COMPONENT
export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  // Fetch the data directly on the server
  const { data: post } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single();

  // If no post is found, trigger Next.js built-in 404 page
  if (!post) {
    notFound();
  }

  // Pass the fetched data to the Client Component for interactive elements (like Share button)
  return <BlogPostClient post={post as BlogPost} />;
}