import { ImageResponse } from 'next/og';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'edge';

export const alt = 'Ernesisera Blog Article';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function BlogPostOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const { data: post } = await supabase
    .from('blog_posts')
    .select('title, category, read_time, excerpt')
    .eq('slug', slug)
    .single();

  const title = post?.title || 'Web Engineering & Digital Growth Notes';
  const category = post?.category || 'Ernesisera Blog';
  const readTime = post?.read_time || '4 min read';
  const excerpt =
    post?.excerpt ||
    'Practical insights from Ernesisera by Ernesis Digital Tech (CAC).';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #064e3b 100%)',
          padding: '56px 64px',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              backgroundColor: 'rgba(99, 102, 241, 0.25)',
              border: '1px solid rgba(165, 180, 252, 0.45)',
              color: '#e0e7ff',
              padding: '8px 18px',
              borderRadius: '999px',
              fontSize: '18px',
              fontWeight: 700,
            }}
          >
            <span>{category}</span>
            <span>·</span>
            <span>{readTime}</span>
          </div>

          <span style={{ fontSize: '20px', fontWeight: 800, color: '#a5b4fc' }}>
            Ernesisera · Ernesis Digital Tech
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '52px',
              fontWeight: 900,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              maxWidth: '1020px',
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '22px',
              color: '#cbd5e1',
              maxWidth: '940px',
              lineHeight: 1.4,
            }}
          >
            {excerpt}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            paddingTop: '22px',
            fontSize: '17px',
            color: '#94a3b8',
          }}
        >
          <span>CAC Registered · ernesisera.vercel.app</span>
          <span style={{ color: '#6ee7b7', fontWeight: 700 }}>
            +234 816 948 6462
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}