"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { 
  Lock, LogOut, RefreshCw, Plus, FolderOpen, Image as ImageIcon, 
  Edit, Briefcase, Users, Handshake, GraduationCap, Trash2 
} from "lucide-react";
import Button from "@/components/ui/Button";
import ImageUploader from "@/components/admin/ImageUploader";
import PageCreator from "@/components/admin/PageCreator";
import SiteImageManager from "@/components/admin/SiteImageManager";
import DepartmentCreator from "@/components/admin/DepartmentCreator";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthed, setIsAuthed] = useState(false);
  const [activeTab, setActiveTab] = useState("requests");
  
  // Data State
  const [requests, setRequests] = useState([]);
  const [students, setStudents] = useState([]);
  const [pages, setPages] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [referrals, setReferrals] = useState([]);
  const [depts, setDepts] = useState([]);
  
  // Editing State
  const [editingPage, setEditingPage] = useState(null); 
  const [editingDept, setEditingDept] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("ernesisera_admin") === "yes") {
      setIsAuthed(true);
      fetchData();
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      sessionStorage.setItem("ernesisera_admin", "yes");
      setIsAuthed(true);
      fetchData();
    } else {
      setError("Wrong password");
    }
  };

  // Fetch all data fresh from Supabase
  const fetchData = async () => {
    setLoading(true);
    
    const [projRes, studRes, pageRes, jobRes, refRes, deptRes] = await Promise.all([
      supabase.from("project_requests").select("*").order("created_at", { ascending: false }),
      supabase.from("student_requests").select("*").order("created_at", { ascending: false }),
      supabase.from("industry_pages").select("*").order("created_at", { ascending: false }),
      supabase.from("job_applications").select("*").order("created_at", { ascending: false }),
      supabase.from("contract_referrals").select("*").order("created_at", { ascending: false }),
      supabase.from("final_year_departments").select("*").order("name", { ascending: true }),
    ]);

    setRequests(projRes.data || []);
    setStudents(studRes.data || []);
    setPages(pageRes.data || []);
    setJobs(jobRes.data || []);
    setReferrals(refRes.data || []);
    setDepts(deptRes.data || []);
    
    setLoading(false);
  };

  const logout = () => {
    sessionStorage.removeItem("ernesisera_admin");
    setIsAuthed(false);
    setPassword("");
  };

  const handleEditClick = (page) => {
    setEditingPage(page);
    setActiveTab("create-page");
  };

  const handleCancelEdit = () => {
    setEditingPage(null);
    setActiveTab("pages");
  };

  // DELETE HANDLERS
  const deleteRecord = async (table, id) => {
    if (!window.confirm("Are you sure you want to permanently delete this record? This cannot be undone.")) return;
    
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) {
      alert("Error deleting: " + error.message);
    } else {
      fetchData(); // Refresh list after deletion
    }
  };

  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-4">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md text-center">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-bold text-ink mb-2">Admin Access</h1>
          <p className="text-slate-500 mb-8 text-sm">Enter your password to manage the site.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 outline-none"
            />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <Button type="submit" variant="primary" className="w-full py-3">Unlock</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-ink">Admin Dashboard</h1>
            <p className="text-slate-500 text-sm">Manage requests, pages, images, and departments.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchData} className="p-2 rounded-lg bg-white border border-slate-200 hover:border-primary/50" title="Refresh Data">
              <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            </button>
            <button onClick={logout} className="p-2 rounded-lg bg-white border border-slate-200 hover:border-red-300 text-red-500" title="Logout">
              <LogOut size={18} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-200 overflow-x-auto">
          <button onClick={() => { setActiveTab("requests"); setEditingPage(null); setEditingDept(null); }} className={`pb-4 px-2 font-semibold whitespace-nowrap transition-colors ${activeTab === "requests" ? "text-primary border-b-2 border-primary" : "text-slate-500 hover:text-ink"}`}>
            Client Requests
          </button>
          <button onClick={() => { setActiveTab("careers"); setEditingPage(null); setEditingDept(null); }} className={`pb-4 px-2 font-semibold whitespace-nowrap transition-colors flex items-center gap-1 ${activeTab === "careers" ? "text-primary border-b-2 border-primary" : "text-slate-500 hover:text-ink"}`}>
            <Briefcase size={16} /> Careers
          </button>
          <button onClick={() => { setActiveTab("pages"); setEditingPage(null); setEditingDept(null); }} className={`pb-4 px-2 font-semibold whitespace-nowrap transition-colors ${activeTab === "pages" ? "text-primary border-b-2 border-primary" : "text-slate-500 hover:text-ink"}`}>
            Industry Pages ({pages.length})
          </button>
          <button onClick={() => { setActiveTab("depts"); setEditingDept(null); setEditingPage(null); }} className={`pb-4 px-2 font-semibold whitespace-nowrap transition-colors flex items-center gap-1 ${activeTab === "depts" ? "text-primary border-b-2 border-primary" : "text-slate-500 hover:text-ink"}`}>
            <GraduationCap size={16} /> Departments ({depts.length})
          </button>
          <button onClick={() => { setActiveTab("create-page"); setEditingPage(null); setEditingDept(null); }} className={`pb-4 px-2 font-semibold whitespace-nowrap transition-colors flex items-center gap-1 ${activeTab === "create-page" ? "text-primary border-b-2 border-primary" : "text-slate-500 hover:text-ink"}`}>
            <Plus size={16} /> New Page
          </button>
          <button onClick={() => { setActiveTab("site-images"); setEditingPage(null); setEditingDept(null); }} className={`pb-4 px-2 font-semibold whitespace-nowrap transition-colors flex items-center gap-1 ${activeTab === "site-images" ? "text-primary border-b-2 border-primary" : "text-slate-500 hover:text-ink"}`}>
            <ImageIcon size={16} /> Page Images
          </button>
          <button onClick={() => { setActiveTab("images"); setEditingPage(null); setEditingDept(null); }} className={`pb-4 px-2 font-semibold whitespace-nowrap transition-colors flex items-center gap-1 ${activeTab === "images" ? "text-primary border-b-2 border-primary" : "text-slate-500 hover:text-ink"}`}>
            <ImageIcon size={16} /> Upload Image
          </button>
        </div>

        {/* TAB CONTENT */}
        
        {activeTab === "site-images" && (
          <SiteImageManager />
        )}

        {activeTab === "images" && (
          <div className="max-w-2xl">
            <ImageUploader />
            <p className="text-sm text-slate-500 mt-4">
              Upload any image (JPEG, PNG) here. Copy the generated URL and paste it into any page or form.
            </p>
          </div>
        )}

        {activeTab === "create-page" && (
          <div className="max-w-3xl">
            <PageCreator 
              existingPage={editingPage} 
              onCancelEdit={handleCancelEdit} 
            />
          </div>
        )}

        {activeTab === "pages" && (
          <div>
            <h2 className="text-xl font-bold text-ink mb-4">Published Industry Pages</h2>
            {pages.length === 0 ? (
              <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">No pages created yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pages.map((p) => (
                  <div key={p.id} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-primary/50 transition-colors group relative">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <FolderOpen size={16} className="text-primary" />
                        <span className="text-xs font-semibold text-slate-400 uppercase">{p.category}</span>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEditClick(p)}
                          className="p-1.5 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                          title="Edit Page"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => deleteRecord("industry_pages", p.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Page"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <h3 className="font-bold text-ink mb-1 group-hover:text-primary pr-8">{p.headline}</h3>
                    <a href={`/solutions/${p.slug}`} target="_blank" className="text-xs text-slate-500 font-mono hover:underline">
                      /solutions/{p.slug}
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* DEPARTMENTS TAB */}
        {activeTab === "depts" && !editingDept && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-ink">Final Year Departments</h2>
              <Button onClick={() => setEditingDept("new")} variant="primary" className="text-sm px-4 py-2">
                <Plus size={16} className="mr-1" /> Add Department
              </Button>
            </div>
            {depts.length === 0 ? (
              <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">No departments yet. Click "Add Department" to start.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {depts.map((d) => (
                  <div key={d.id} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-primary/50 transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-ink">{d.name}</h3>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingDept(d)} className="text-slate-400 hover:text-primary p-1">
                          <Edit size={16} />
                        </button>
                        <button onClick={() => deleteRecord("final_year_departments", d.id)} className="text-slate-400 hover:text-red-500 p-1">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <a href={`/final-year/${d.slug}`} target="_blank" className="text-xs text-slate-500 font-mono hover:underline">
                      /final-year/{d.slug}
                    </a>
                    <p className="text-xs text-slate-400 mt-2">{d.topics.length} topics listed</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "depts" && editingDept && (
          <div className="max-w-3xl">
            <DepartmentCreator 
              existingDept={editingDept === "new" ? null : editingDept} 
              onCancelEdit={() => setEditingDept(null)} 
            />
          </div>
        )}

        {/* CAREERS & REFERRALS TAB */}
        {activeTab === "careers" && (
          <div className="space-y-12">
            <section>
              <h2 className="text-xl font-bold text-ink mb-4 flex items-center gap-2">
                <Users size={20} className="text-primary"/> Job Applications ({jobs.length})
              </h2>
              {jobs.length === 0 ? (
                <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">No job applications yet.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {jobs.map((j) => (
                    <div key={j.id} className="bg-white p-6 rounded-xl border border-slate-200 relative group">
                      <button onClick={() => deleteRecord("job_applications", j.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                      <div className="flex justify-between items-start mb-2 pr-6">
                        <h3 className="font-bold text-ink">{j.name}</h3>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full uppercase font-semibold">{j.role}</span>
                      </div>
                      <p className="text-sm text-slate-600 mb-2"><strong>Email:</strong> {j.email}</p>
                      <p className="text-sm text-slate-600 mb-2"><strong>Phone:</strong> {j.phone}</p>
                      {j.portfolio_url && (
                        <p className="text-sm text-slate-600 mb-2 truncate"><strong>Portfolio:</strong> <a href={j.portfolio_url} target="_blank" className="text-primary hover:underline">{j.portfolio_url}</a></p>
                      )}
                      <p className="text-sm text-slate-600 mb-2 italic line-clamp-3">"{j.message}"</p>
                      <p className="text-xs text-slate-400 mt-4">{new Date(j.created_at).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink mb-4 flex items-center gap-2">
                <Handshake size={20} className="text-accent"/> Contract Referrals ({referrals.length})
              </h2>
              {referrals.length === 0 ? (
                <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">No referrals yet.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {referrals.map((r) => (
                    <div key={r.id} className="bg-white p-6 rounded-xl border border-slate-200 relative group">
                      <button onClick={() => deleteRecord("contract_referrals", r.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                      <div className="flex justify-between items-start mb-2 pr-6">
                        <h3 className="font-bold text-ink">{r.client_name}</h3>
                        <span className="text-xs bg-accent/20 text-ink px-2 py-1 rounded-full uppercase font-semibold">{r.project_type}</span>
                      </div>
                      <p className="text-sm text-slate-600 mb-1"><strong>Referred By:</strong> {r.name}</p>
                      <p className="text-xs text-slate-500 mb-2">{r.email} / {r.phone}</p>
                      <p className="text-sm text-slate-600 mb-2"><strong>Budget:</strong> {r.estimated_budget || "Not specified"}</p>
                      <p className="text-sm text-slate-600 mb-2 italic line-clamp-3">"{r.project_details}"</p>
                      <p className="text-xs text-slate-400 mt-4">{new Date(r.created_at).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === "requests" && (
          <>
            <section className="mb-12">
              <h2 className="text-xl font-bold text-ink mb-4">Project Requests ({requests.length})</h2>
              {requests.length === 0 ? (
                <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">No project requests yet.</p>
              ) : (
                <div className="space-y-3">
                  {requests.map((r) => (
                    <div key={r.id} className="bg-white p-6 rounded-xl border border-slate-200 relative">
                      <button onClick={() => deleteRecord("project_requests", r.id)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                      <div className="flex justify-between items-start mb-2 pr-8">
                        <h3 className="font-bold text-ink">{r.name} <span className="text-slate-400 text-sm font-normal">— {r.email}</span></h3>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full uppercase font-semibold">{r.project_type}</span>
                      </div>
                      <p className="text-sm text-slate-600 mb-2"><strong>Phone:</strong> {r.phone} {r.business_name && <>— <strong>Business:</strong> {r.business_name}</>}</p>
                      <p className="text-sm text-slate-600 mb-2"><strong>Budget:</strong> {r.budget} — <strong>Timeline:</strong> {r.timeline}</p>
                      <p className="text-sm text-slate-600 mb-2"><strong>Problem:</strong> {r.problem}</p>
                      <p className="text-xs text-slate-400">{new Date(r.created_at).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink mb-4">Student Requests ({students.length})</h2>
              {students.length === 0 ? (
                <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">No student requests yet.</p>
              ) : (
                <div className="space-y-3">
                  {students.map((s) => (
                    <div key={s.id} className="bg-white p-6 rounded-xl border border-slate-200 relative">
                      <button onClick={() => deleteRecord("student_requests", s.id)} className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                      <h3 className="font-bold text-ink pr-8">{s.name} <span className="text-slate-400 text-sm font-normal">— {s.email}</span></h3>
                      <p className="text-sm text-slate-600 mt-2"><strong>Dept:</strong> {s.department} — <strong>Topic:</strong> {s.topic || "Custom"}</p>
                      <p className="text-sm text-slate-600 mt-1"><strong>Budget:</strong> {s.budget} — <strong>Deadline:</strong> {s.deadline || "Not set"}</p>
                      <p className="text-xs text-slate-400 mt-2">{new Date(s.created_at).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}