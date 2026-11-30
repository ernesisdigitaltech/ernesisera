-- 1. Site content key-value blocks (editable from Admin Dashboard)
create table if not exists public.site_content (
  key text primary key,
  title text not null,
  subtitle text not null,
  body text not null,
  image_url text,
  updated_at timestamptz default now()
);

-- 2. Pricing categories (NGN base; USD calculated at 1500 NGN = $1)
create table if not exists public.pricing_tiers (
  id uuid primary key default gen_random_uuid(),
  category_slug text unique not null,
  name text not null,
  tagline text not null,
  price_ngn integer not null,
  delivery_timeline text not null default '2 - 4 weeks',
  features jsonb not null default '[]'::jsonb,
  is_popular boolean not null default false,
  sort_order integer not null default 0,
  updated_at timestamptz default now()
);

-- 3. Blog posts with images & pagination support
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null,
  content text not null,
  category text not null default 'Engineering',
  cover_image text,
  read_time text not null default '4 min read',
  published boolean not null default true,
  created_at timestamptz default now()
);

-- 4. Support & project inquiries (drives Admin notifications)
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone_whatsapp text,
  industry text not null,
  budget_tier text,
  message text not null,
  status text not null default 'unread', -- 'unread' | 'in_review' | 'resolved'
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.site_content enable row level security;
alter table public.pricing_tiers enable row level security;
alter table public.blog_posts enable row level security;
alter table public.support_tickets enable row level security;

-- Public read policies
create policy "Public read site_content" on public.site_content for select using (true);
create policy "Public read pricing_tiers" on public.pricing_tiers for select using (true);
create policy "Public read published blog_posts" on public.blog_posts for select using (published = true or auth.role() = 'authenticated');

-- Public can submit support tickets; authenticated admin manages everything
create policy "Public insert support_tickets" on public.support_tickets for insert with check (true);
create policy "Auth manage support_tickets" on public.support_tickets for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Auth manage site_content" on public.site_content for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Auth manage pricing_tiers" on public.pricing_tiers for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "Auth manage blog_posts" on public.blog_posts for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Seed initial site content
insert into public.site_content (key, title, subtitle, body, image_url) values
(
  'hero',
  'Websites & Web Apps Built for Every Industry.',
  'Ernesisera · Crafted by Ernesis Digital Tech (CAC)',
  'I am a solo developer building fast, conversational, conversion-ready websites and custom web platforms across fintech, retail, healthcare, real estate, education, and beyond.',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80'
),
(
  'about',
  'One Dedicated Engineer. Zero Agency Bloat.',
  'Ernesis Digital Tech — CAC Registered',
  'When you work with Ernesisera, you talk directly to the developer designing, coding, and shipping your product. Every layout is responsive, animated with purpose, and built to scale.',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80'
)
on conflict (key) do nothing;

-- Seed Nigerian-market pricing tiers (1,500 NGN = $1)
insert into public.pricing_tiers (category_slug, name, tagline, price_ngn, delivery_timeline, features, is_popular, sort_order) values
(
  'starter-landing',
  'Starter & Landing Page',
  'High-impact launch page for campaigns, offers, and personal brands.',
  225000,
  '5 - 10 Days',
  '["Responsive mobile-first UI","Smooth entrance & hover motion","WhatsApp & lead capture form","Basic SEO & speed setup"]'::jsonb,
  false,
  1
),
(
  'corporate-industry',
  'Corporate & Industry Website',
  'Tailored multi-section presence for clinics, real estate, schools & firms.',
  525000,
  '2 - 3 Weeks',
  '["Custom industry-focused pages","Animated service & trust sections","Blog or news publishing module","On-page SEO & analytics ready"]'::jsonb,
  true,
  2
),
(
  'ecommerce-store',
  'E-Commerce & Checkout Store',
  'Sell products online with catalogs, cart flow, and local/global payments.',
  975000,
  '3 - 5 Weeks',
  '["Product catalog & category filters","Shopping cart & order inquiry flow","Paystack / Flutterwave / Card ready","Mobile checkout & WhatsApp alerts"]'::jsonb,
  false,
  3
),
(
  'custom-webapp',
  'Custom Web App & Portals',
  'Bespoke dashboards, booking systems, client portals, and SaaS MVPs.',
  2700000,
  '4 - 8 Weeks',
  '["Custom database schema & auth","Admin & user dashboards","API integrations & workflows","Priority post-launch support"]'::jsonb,
  false,
  4
)
on conflict (category_slug) do nothing;

-- Seed initial blog posts for pagination
insert into public.blog_posts (slug, title, excerpt, content, category, cover_image, read_time) values
(
  'why-solo-engineering-speeds-up-mvp-launches',
  'Why Working With a Solo Engineer Speeds Up Launches',
  'Fewer handoffs between designers, frontend, and backend mean clearer communication and faster iterations.',
  'Most delays in web projects happen in translation—between product briefs, UI mockups, and code handoffs. As a solo developer at Ernesisera under Ernesis Digital Tech, design intent, animations, database structure, and deployment stay aligned from day one.',
  'Workflow',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
  '4 min read'
),
(
  'pricing-websites-in-ngn-and-usd-transparently',
  'How to Budget for a Website in Naira or Dollars Without Surprises',
  'Understanding build scope, hosting, payments, and ongoing support before you commit.',
  'Whether you are pricing in Naira or US Dollars, great websites scale with business goals: a crisp landing page validates an offer fast, while an e-commerce store or custom portal unlocks recurring workflows and payments.',
  'Business',
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
  '5 min read'
),
(
  'micro-interactions-that-make-sites-feel-alive',
  'Micro-Interactions That Make a Website Feel Alive (Without Slowing It Down)',
  'Using GPU-friendly hover states, icon motion, and smooth page transitions that respect mobile users.',
  'Motion should guide attention and confirm actions—never get in the way of reading or tapping on mobile. Subtle hover lifts, colored icon transitions, and clean card feedback build trust immediately.',
  'UI & Motion',
  'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
  '4 min read'
)
on conflict (slug) do nothing;

-- Create public storage bucket for Admin image uploads
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do nothing;

create policy "Public read site-media"
on storage.objects for select
using (bucket_id = 'site-media');

create policy "Auth upload site-media"
on storage.objects for insert
with check (bucket_id = 'site-media' and auth.role() = 'authenticated');