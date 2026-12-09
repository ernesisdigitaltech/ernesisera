import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SiteContent {
  key: string;
  title: string;
  subtitle: string;
  body: string;
  image_url: string | null;
  updated_at?: string;
}

export interface PricingTier {
  id: string;
  category_slug: string;
  name: string;
  tagline: string;
  price_ngn: number;
  // ADDED: Setup and Retainer Pricing fields
  setup_price_ngn: number | null;
  monthly_retainer_ngn: number | null;
  delivery_timeline: string;
  features: string[];
  is_popular: boolean;
  sort_order: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image: string | null;
  read_time: string;
  published: boolean;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  full_name: string;
  email: string;
  phone_whatsapp: string | null;
  industry: string;
  budget_tier: string | null;
  message: string;
  referral_code: string | null; // <-- ADDED
  status: 'unread' | 'in_review' | 'resolved';
  created_at: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  industry: string;
  summary: string;
  highlight_metric: string;
  live_url: string | null;
  cover_image: string | null;
  featured: boolean;
  created_at: string;
}

export interface ProjectMilestone {
  label: string;
  done: boolean;
}

export interface ClientProject {
  id: string;
  tracking_code: string;
  client_name: string;
  project_title: string;
  industry: string;
  current_stage:
    | 'Discovery'
    | 'UI & Motion'
    | 'Core Build'
    | 'QA & Review'
    | 'Launched';
  progress_percent: number;
  staging_url: string | null;
  balance_ngn: number;
  client_note: string | null;
  milestones: ProjectMilestone[];
  updated_at: string;
  created_at: string;
}