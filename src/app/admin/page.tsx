'use client';

import React, { useEffect, useState } from 'react';
import {
  Bell,
  FileText,
  DollarSign,
  Image as ImageIcon,
  LogOut,
  Plus,
  Save,
  Trash2,
  CheckCircle2,
  Lock,
  UploadCloud,
  MessageCircle,
  FileSpreadsheet,
  Briefcase,
  ExternalLink,
  Pencil,
  FolderKanban,
  Search,
  Bold,
  Italic,
  Heading,
  Link as LinkIcon,
} from 'lucide-react';
import {
  supabase,
  SiteContent,
  PricingTier,
  BlogPost,
  SupportTicket,
  PortfolioProject,
} from '@/lib/supabase';
import QuoteInvoiceModal from '@/components/QuoteInvoiceModal';
import BlogHeroUploader from '@/components/BlogHeroUploader';
import BlogPostEditor from '@/components/BlogPostEditor';
import ProjectTrackerManager from '@/components/ProjectTrackerManager';

type AdminTab = 'support' | 'content' | 'pricing' | 'blog' | 'portfolio' | 'tracker';

function buildWhatsAppReplyUrl(ticket: SupportTicket, tiers: PricingTier[]) {
  const rawPhone = (ticket.phone_whatsapp || '').replace(/\D/g, '');
  let normalized = rawPhone;
  if (rawPhone.startsWith('0') && rawPhone.length === 11) {
    normalized = `234${rawPhone.slice(1)}`;
  }

  const matched = tiers.find(
    (t) => t.name.toLowerCase() === (ticket.budget_tier || '').toLowerCase()
  );

  const priceHint = matched
    ? ` (starting at ₦${matched.price_ngn.toLocaleString('en-NG')} / $${(
        matched.price_ngn / 1500
      ).toLocaleString('en-US', { maximumFractionDigits: 2 })})`
    : '';

  const text = encodeURIComponent(
    `Hello ${ticket.full_name}, thank you for reaching out to Ernesisera (Ernesis Digital Tech) regarding your ${ticket.industry} project${
      ticket.budget_tier ? ` — ${ticket.budget_tier}${priceHint}` : ''
    }. I have reviewed your brief and would love to discuss the next steps with you.`
  );

  return normalized
    ? `https://wa.me/${normalized}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export default function AdminDashboardPage() {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('support');
  const [toast, setToast] = useState('');

  // Inquiry search & status filters
  const [ticketSearch, setTicketSearch] = useState('');
  const [ticketStatusFilter, setTicketStatusFilter] = useState<
    'all' | 'unread' | 'in_review' | 'resolved'
  >('all');

  // Pagination for Support Tickets
  const [ticketPage, setTicketPage] = useState(0);
  const [totalTickets, setTotalTickets] = useState(0);
  const TICKETS_PER_PAGE = 10;

  // Quote modal state
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedTicketForQuote, setSelectedTicketForQuote] =
    useState<SupportTicket | null>(null);

  // Blog post editor state
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Data states
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [contents, setContents] = useState<SiteContent[]>([]);
  const [tiers, setTiers] = useState<PricingTier[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);

  // New blog post state
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('Engineering');
  const [newPostExcerpt, setNewPostExcerpt] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState('');

  // New pricing tier state
  const [newTierName, setNewTierName] = useState('');
  const [newTierTagline, setNewTierTagline] = useState('');
  const [newTierPriceNgn, setNewTierPriceNgn] = useState(350000);
  const [newTierTimeline, setNewTierTimeline] = useState('1 - 2 Weeks');
  const [newTierFeatures, setNewTierFeatures] = useState(
    'Responsive layout, WhatsApp integration, Basic SEO'
  );

  // New portfolio project state
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectIndustry, setNewProjectIndustry] = useState('');
  const [newProjectSummary, setNewProjectSummary] = useState('');
  const [newProjectMetric, setNewProjectMetric] = useState('');
  const [newProjectLiveUrl, setNewProjectLiveUrl] = useState('');
  const [newProjectCover, setNewProjectCover] = useState('');
  const [newProjectFeatured, setNewProjectFeatured] = useState(false);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user?.email ?? null);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setSessionEmail(session?.user?.email ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!sessionEmail) return;
    loadAllAdminData();

    const channel = supabase
      .channel('admin-support-alerts')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'support_tickets' },
        (payload) => {
          if (ticketPage === 0) {
            setTickets((prev) => [payload.new as SupportTicket, ...prev].slice(0, TICKETS_PER_PAGE));
            setTotalTickets((prev) => prev + 1);
          }
          notify(`New inquiry from ${(payload.new as SupportTicket).full_name}!`);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionEmail, ticketPage]);

  async function loadAllAdminData() {
    const { count } = await supabase
      .from('support_tickets')
      .select('*', { count: 'exact', head: true });
    
    if (count !== null) setTotalTickets(count);

    const start = ticketPage * TICKETS_PER_PAGE;
    const end = start + TICKETS_PER_PAGE - 1;

    const [tRes, cRes, pRes, bRes, pfRes] = await Promise.all([
      supabase
        .from('support_tickets')
        .select('*')
        .order('created_at', { ascending: false })
        .range(start, end),
      supabase.from('site_content').select('*'),
      supabase.from('pricing_tiers').select('*').order('sort_order', { ascending: true }),
      supabase.from('blog_posts').select('*').order('created_at', { ascending: false }),
      supabase
        .from('portfolio_projects')
        .select('*')
        .order('created_at', { ascending: false }),
    ]);

    if (tRes.data) setTickets(tRes.data as SupportTicket[]);
    if (cRes.data) setContents(cRes.data as SiteContent[]);
    if (pRes.data) setTiers(pRes.data as PricingTier[]);
    if (bRes.data) setPosts(bRes.data as BlogPost[]);
    if (pfRes.data) setProjects(pfRes.data as PortfolioProject[]);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });
    if (error) setAuthError(error.message);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  async function uploadImageFile(file: File): Promise<string | null> {
    const cleanName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const { error } = await supabase.storage
      .from('site-media')
      .upload(cleanName, file, { upsert: true });

    if (error) {
      notify(`Upload failed: ${error.message}`);
      return null;
    }

    const { data } = supabase.storage.from('site-media').getPublicUrl(cleanName);
    return data.publicUrl;
  }

  async function saveContentBlock(block: SiteContent) {
    const { error } = await supabase
      .from('site_content')
      .upsert({ ...block, updated_at: new Date().toISOString() });
    if (error) return notify(error.message);
    notify(`Saved "${block.key}" section`);
  }

  async function savePricingTier(tier: PricingTier) {
    const { error } = await supabase
      .from('pricing_tiers')
      .update({
        name: tier.name,
        tagline: tier.tagline,
        price_ngn: Number(tier.price_ngn),
        delivery_timeline: tier.delivery_timeline,
        features: tier.features,
        is_popular: tier.is_popular,
        updated_at: new Date().toISOString(),
      })
      .eq('id', tier.id);

    if (error) return notify(error.message);
    notify(`Updated "${tier.name}" pricing`);
  }

  async function createPricingTier(e: React.FormEvent) {
    e.preventDefault();
    const slug = newTierName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const { error } = await supabase.from('pricing_tiers').insert([
      {
        category_slug: `${slug}-${Date.now().toString().slice(-4)}`,
        name: newTierName.trim(),
        tagline: newTierTagline.trim(),
        price_ngn: Number(newTierPriceNgn),
        delivery_timeline: newTierTimeline.trim(),
        features: newTierFeatures
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        is_popular: false,
        sort_order: tiers.length + 1,
      },
    ]);

    if (error) return notify(error.message);
    setNewTierName('');
    setNewTierTagline('');
    notify('Added new pricing category');
    loadAllAdminData();
  }

  async function deletePricingTier(id: string) {
    await supabase.from('pricing_tiers').delete().eq('id', id);
    setTiers((prev) => prev.filter((t) => t.id !== id));
    notify('Removed pricing category');
  }

  function insertMarkdown(before: string, after: string = '') {
    const textarea = document.getElementById('new-post-content') as HTMLTextAreaElement;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selected = text.substring(start, end);
    const newText = text.substring(0, start) + before + selected + after + text.substring(end);
    setNewPostContent(newText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, end + before.length);
    }, 0);
  }

  async function createBlogPost(e: React.FormEvent) {
    e.preventDefault();

    if (!newPostImage.trim()) {
      return notify('Please upload a hero image for the blog post first.');
    }

    const slug = newPostTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const { error } = await supabase.from('blog_posts').insert([
      {
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        title: newPostTitle.trim(),
        category: newPostCategory,
        excerpt: newPostExcerpt.trim(),
        content: newPostContent.trim(),
        cover_image: newPostImage.trim() || null,
        read_time: `${Math.max(2, Math.ceil(newPostContent.split(' ').length / 180))} min read`,
        published: true,
      },
    ]);

    if (error) return notify(error.message);
    setNewPostTitle('');
    setNewPostExcerpt('');
    setNewPostContent('');
    setNewPostImage('');
    notify('Published new blog post');
    loadAllAdminData();
  }

  async function deleteBlogPost(id: string) {
    await supabase.from('blog_posts').delete().eq('id', id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
    notify('Deleted blog post');
  }

  async function updateTicketStatus(
    id: string,
    status: 'unread' | 'in_review' | 'resolved'
  ) {
    await supabase.from('support_tickets').update({ status }).eq('id', id);
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
    notify(`Ticket marked as ${status.replace('_', ' ')}`);
  }

  // ===== Portfolio handlers =====
  async function createPortfolioProject(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabase.from('portfolio_projects').insert([
      {
        title: newProjectTitle.trim(),
        industry: newProjectIndustry.trim(),
        summary: newProjectSummary.trim(),
        highlight_metric: newProjectMetric.trim(),
        live_url: newProjectLiveUrl.trim() || null,
        cover_image: newProjectCover.trim() || null,
        featured: newProjectFeatured,
      },
    ]);

    if (error) return notify(error.message);

    setNewProjectTitle('');
    setNewProjectIndustry('');
    setNewProjectSummary('');
    setNewProjectMetric('');
    setNewProjectLiveUrl('');
    setNewProjectCover('');
    setNewProjectFeatured(false);
    notify('Added portfolio project');
    loadAllAdminData();
  }

  async function deletePortfolioProject(id: string) {
    await supabase.from('portfolio_projects').delete().eq('id', id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    notify('Removed portfolio project');
  }

  async function toggleProjectFeatured(project: PortfolioProject) {
    const next = !project.featured;
    const { error } = await supabase
      .from('portfolio_projects')
      .update({ featured: next })
      .eq('id', project.id);

    if (error) return notify(error.message);

    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, featured: next } : p))
    );
    notify(next ? 'Marked as featured' : 'Unfeatured');
  }
  // ===== END portfolio handlers =====

  const unreadCount = tickets.filter((t) => t.status === 'unread').length;
  const start = ticketPage * TICKETS_PER_PAGE;

  const filteredTickets = tickets.filter((t) => {
    const matchesStatus =
      ticketStatusFilter === 'all' ? true : t.status === ticketStatusFilter;
    const q = ticketSearch.trim().toLowerCase();
    if (!q) return matchesStatus;

    const haystack = [
      t.full_name,
      t.email,
      t.phone_whatsapp || '',
      t.industry || '',
      t.budget_tier || '',
      t.message || '',
    ]
      .join(' ')
      .toLowerCase();

    return matchesStatus && haystack.includes(q);
  });

  if (authLoading) {
    return (
      <div className="p-20 text-center text-sm text-slate-500">
        Checking admin session...
      </div>
    );
  }

  if (!sessionEmail) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-center text-2xl font-black text-slate-900">
            Ernesisera Admin
          </h1>
          <p className="mt-1 text-center text-xs text-slate-500">
            Ernesis Digital Tech · Authorized Access Only
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            {authError && (
              <p className="rounded-lg bg-rose-50 p-2.5 text-xs font-semibold text-rose-700">
                {authError}
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white hover:bg-indigo-700"
            >
              Sign In to Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-black text-slate-950">
              Ernesisera Control Center
            </h1>
            <p className="text-xs text-slate-500">
              Signed in as {sessionEmail} · Ernesis Digital Tech
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSelectedTicketForQuote(null);
                setQuoteModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
            >
              <FileSpreadsheet className="h-4 w-4" />
              New Quote / Invoice PDF
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        {toast && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-md">
            <CheckCircle2 className="h-4 w-4" />
            {toast}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('support')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === 'support'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            <Bell className="h-4 w-4" />
            Support Alerts
            {unreadCount > 0 && (
              <span className="rounded-full bg-rose-500 px-2 py-0.5 text-xs font-extrabold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('content')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === 'content'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            Site Copy & Images
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pricing')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === 'pricing'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            <DollarSign className="h-4 w-4" />
            Pricing (NGN / USD)
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('blog')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === 'blog'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            <FileText className="h-4 w-4" />
            Blog Posts
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('portfolio')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === 'portfolio'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            <Briefcase className="h-4 w-4" />
            Portfolio
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tracker')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === 'tracker'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700'
            }`}
          >
            <FolderKanban className="h-4 w-4" />
            Client Tracker
          </button>
        </div>

        {/* TAB 1: SUPPORT NOTIFICATIONS */}
        {activeTab === 'support' && (
          <div className="mt-8 space-y-4">
            {/* Search + status filter bar */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={ticketSearch}
                  onChange={(e) => setTicketSearch(e.target.value)}
                  placeholder="Search by client name, email, industry, or message..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['all', 'unread', 'in_review', 'resolved'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setTicketStatusFilter(st)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${
                      ticketStatusFilter === st
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between px-1">
              <p className="text-xs font-medium text-slate-500">
                Showing {start + 1}–{Math.min(start + TICKETS_PER_PAGE, totalTickets)} of {totalTickets} inquiries
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={ticketPage === 0}
                  onClick={() => setTicketPage((p) => p - 1)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={start + TICKETS_PER_PAGE >= totalTickets}
                  onClick={() => setTicketPage((p) => p + 1)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>

            {filteredTickets.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                {tickets.length === 0
                  ? 'No support inquiries yet.'
                  : 'No inquiries match your search or filter.'}
              </div>
            ) : (
              filteredTickets.map((t) => (
                <div
                  key={t.id}
                  className={`rounded-2xl border p-6 shadow-sm ${
                    t.status === 'unread'
                      ? 'border-indigo-300 bg-indigo-50/40'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-extrabold text-slate-900">
                          {t.full_name}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${
                            t.status === 'unread'
                              ? 'bg-rose-100 text-rose-700'
                              : t.status === 'in_review'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {t.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        {t.email} · WhatsApp: {t.phone_whatsapp || 'N/A'} ·{' '}
                        <strong>{t.industry}</strong> ({t.budget_tier})
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={buildWhatsAppReplyUrl(t, tiers)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          if (t.status === 'unread') updateTicketStatus(t.id, 'in_review');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Reply on WhatsApp
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTicketForQuote(t);
                          setQuoteModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
                      >
                        <FileSpreadsheet className="h-3.5 w-3.5" />
                        Generate Quote
                      </button>

                      <button
                        type="button"
                        onClick={() => updateTicketStatus(t.id, 'in_review')}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        In Review
                      </button>
                      <button
                        type="button"
                        onClick={() => updateTicketStatus(t.id, 'resolved')}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Resolve
                      </button>
                    </div>
                  </div>
                  <p className="mt-4 rounded-xl bg-white/80 p-4 text-sm text-slate-800">
                    {t.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: SITE CONTENT & IMAGE UPLOADS */}
        {activeTab === 'content' && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {contents.map((item, idx) => (
              <div
                key={item.key}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-extrabold uppercase text-indigo-700">
                  Section: {item.key}
                </span>

                <div className="mt-4 space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700">Headline</label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const copy = [...contents];
                        copy[idx] = { ...item, title: e.target.value };
                        setContents(copy);
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700">Badge / Subtitle</label>
                    <input
                      type="text"
                      value={item.subtitle}
                      onChange={(e) => {
                        const copy = [...contents];
                        copy[idx] = { ...item, subtitle: e.target.value };
                        setContents(copy);
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700">Description</label>
                    <textarea
                      rows={3}
                      value={item.body}
                      onChange={(e) => {
                        const copy = [...contents];
                        copy[idx] = { ...item, body: e.target.value };
                        setContents(copy);
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700">
                      Section Image (Upload or Paste URL)
                    </label>
                    <div className="mt-1 flex items-center gap-2">
                      <input
                        type="text"
                        value={item.image_url || ''}
                        onChange={(e) => {
                          const copy = [...contents];
                          copy[idx] = { ...item, image_url: e.target.value };
                          setContents(copy);
                        }}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-600">
                        <UploadCloud className="h-4 w-4" />
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const url = await uploadImageFile(file);
                            if (url) {
                              const copy = [...contents];
                              copy[idx] = { ...item, image_url: url };
                              setContents(copy);
                              notify('Image uploaded—click Save Section');
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => saveContentBlock(item)}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                  >
                    <Save className="h-4 w-4" />
                    Save Section
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: PRICING CATEGORIES */}
        {activeTab === 'pricing' && (
          <div className="mt-8 space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              {tiers.map((tier, idx) => (
                <div
                  key={tier.id}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold uppercase text-emerald-700">
                      ≈ $
                      {(tier.price_ngn / 1500).toLocaleString('en-US', {
                        maximumFractionDigits: 2,
                      })}{' '}
                      USD
                    </span>
                    <button
                      type="button"
                      onClick={() => deletePricingTier(tier.id)}
                      className="text-rose-500 hover:text-rose-700"
                      title="Delete category"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 space-y-3">
                    <input
                      type="text"
                      value={tier.name}
                      onChange={(e) => {
                        const copy = [...tiers];
                        copy[idx] = { ...tier, name: e.target.value };
                        setTiers(copy);
                      }}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold"
                    />
                    <input
                      type="text"
                      value={tier.tagline}
                      onChange={(e) => {
                        const copy = [...tiers];
                        copy[idx] = { ...tier, tagline: e.target.value };
                        setTiers(copy);
                      }}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-500">
                          Price in Naira (₦)
                        </label>
                        <input
                          type="number"
                          value={tier.price_ngn}
                          onChange={(e) => {
                            const copy = [...tiers];
                            copy[idx] = {
                              ...tier,
                              price_ngn: Number(e.target.value),
                            };
                            setTiers(copy);
                          }}
                          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-500">
                          Delivery Timeline
                        </label>
                        <input
                          type="text"
                          value={tier.delivery_timeline}
                          onChange={(e) => {
                            const copy = [...tiers];
                            copy[idx] = {
                              ...tier,
                              delivery_timeline: e.target.value,
                            };
                            setTiers(copy);
                          }}
                          className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => savePricingTier(tier)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                    >
                      <Save className="h-3.5 w-3.5" />
                      Update Tier
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add New Pricing Category */}
            <form
              onSubmit={createPricingTier}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-base font-extrabold text-slate-900">
                Add New Website Category
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-4">
                <input
                  type="text"
                  required
                  placeholder="Category Name"
                  value={newTierName}
                  onChange={(e) => setNewTierName(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Short Tagline"
                  value={newTierTagline}
                  onChange={(e) => setNewTierTagline(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="number"
                  required
                  placeholder="Price in NGN (e.g. 450000)"
                  value={newTierPriceNgn}
                  onChange={(e) => setNewTierPriceNgn(Number(e.target.value))}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Timeline (e.g. 2 Weeks)"
                  value={newTierTimeline}
                  onChange={(e) => setNewTierTimeline(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Comma-separated features"
                value={newTierFeatures}
                onChange={(e) => setNewTierFeatures(e.target.value)}
                className="mt-3 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" />
                Add Category
              </button>
            </form>
          </div>
        )}

        {/* TAB 4: BLOG POSTS MANAGER */}
        {activeTab === 'blog' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={createBlogPost}
              className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6"
            >
              <h3 className="text-lg font-extrabold text-slate-900">
                Publish New Blog Post
              </h3>
              <input
                type="text"
                required
                placeholder="Post Title"
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              />
              <select
                value={newPostCategory}
                onChange={(e) => setNewPostCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
              >
                <option>Engineering</option>
                <option>Workflow</option>
                <option>Business</option>
                <option>UI & Motion</option>
              </select>

              <BlogHeroUploader
                required
                value={newPostImage}
                onChange={setNewPostImage}
                onNotify={notify}
              />

              <textarea
                rows={2}
                required
                placeholder="Short excerpt..."
                value={newPostExcerpt}
                onChange={(e) => setNewPostExcerpt(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              />

              {/* CHANGED: Content Textarea with Markdown Toolbar */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Full Content (Markdown) *
                  </label>
                  <div className="flex gap-1">
                    <button type="button" onClick={() => insertMarkdown('**', '**')} title="Bold" className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition">
                      <Bold className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => insertMarkdown('*', '*')} title="Italic" className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition">
                      <Italic className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => insertMarkdown('## ')} title="Heading" className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition">
                      <Heading className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => insertMarkdown('[', '](https://)')} title="Link" className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition">
                      <LinkIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <textarea
                  id="new-post-content"
                  rows={5}
                  required
                  placeholder="Write your article here. Use the buttons above to add bold text, headers, or links..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-mono outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" />
                Publish Article
              </button>
            </form>

            <div className="space-y-3 lg:col-span-6">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div>
                    <span className="text-xs font-bold text-indigo-600">
                      {post.category}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-900">
                      {post.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEditingPost(post)}
                      title="Edit post"
                      className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteBlogPost(post.id)}
                      title="Delete post"
                      className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PORTFOLIO */}
        {activeTab === 'portfolio' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Add New Project Form */}
            <form
              onSubmit={createPortfolioProject}
              className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6"
            >
              <h3 className="text-lg font-extrabold text-slate-900">
                Add Portfolio Project
              </h3>

              <input
                type="text"
                required
                placeholder="Project Title (e.g. Meridian Health Clinic)"
                value={newProjectTitle}
                onChange={(e) => setNewProjectTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              />

              <input
                type="text"
                required
                placeholder="Industry (e.g. Healthcare, E-Commerce)"
                value={newProjectIndustry}
                onChange={(e) => setNewProjectIndustry(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              />

              <textarea
                rows={2}
                required
                placeholder="Short summary of what you built..."
                value={newProjectSummary}
                onChange={(e) => setNewProjectSummary(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              />

              <input
                type="text"
                required
                placeholder="Highlight metric (e.g. +240% leads in 60 days)"
                value={newProjectMetric}
                onChange={(e) => setNewProjectMetric(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              />

              <input
                type="url"
                placeholder="Live URL (optional)"
                value={newProjectLiveUrl}
                onChange={(e) => setNewProjectLiveUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
              />

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Cover Image URL or upload ->"
                  value={newProjectCover}
                  onChange={(e) => setNewProjectCover(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs"
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-indigo-600">
                  <UploadCloud className="h-4 w-4" />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImageFile(f);
                      if (url) setNewProjectCover(url);
                    }}
                  />
                </label>
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={newProjectFeatured}
                  onChange={(e) => setNewProjectFeatured(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300"
                />
                Feature this project on the homepage
              </label>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" />
                Add Project
              </button>
            </form>

            {/* Existing Projects List */}
            <div className="space-y-3 lg:col-span-6">
              {projects.length === 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  No portfolio projects yet. Add your first above.
                </div>
              )}

              {projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    {p.cover_image && (
                      <img
                        src={p.cover_image}
                        alt={p.title}
                        className="h-16 w-24 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="truncate text-sm font-extrabold text-slate-900">
                          {p.title}
                        </h4>
                        {p.featured && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold uppercase text-amber-800">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-indigo-600">
                        {p.industry}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                        {p.summary}
                      </p>
                      <p className="mt-1 text-xs font-bold text-emerald-700">
                        {p.highlight_metric}
                      </p>
                      {p.live_url && (
                        <a
                          href={p.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:underline"
                        >
                          <ExternalLink className="h-3 w-3" />
                          View live
                        </a>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleProjectFeatured(p)}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold text-slate-700 hover:bg-slate-50"
                      >
                        {p.featured ? 'Unfeature' : 'Feature'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePortfolioProject(p.id)}
                        className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                        title="Delete project"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: CLIENT TRACKER */}
        {activeTab === 'tracker' && (
          <div className="mt-8">
            <ProjectTrackerManager onNotify={notify} />
          </div>
        )}
      </div>

      {/* Printable Quote / Invoice Modal */}
      <QuoteInvoiceModal
        key={selectedTicketForQuote?.id || 'blank-quote'}
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        ticket={selectedTicketForQuote}
        tiers={tiers}
      />

      {/* Blog Post Editor modal */}
      {editingPost && (
        <BlogPostEditor
          post={editingPost}
          onClose={() => setEditingPost(null)}
          onUpdated={(updated) =>
            setPosts((prev) =>
              prev.map((item) => (item.id === updated.id ? updated : item))
            )
          }
          onNotify={notify}
        />
      )}
    </div>
  );
}