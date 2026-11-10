"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Lock, LogOut, RefreshCw } from "lucide-react";
import Button from "@/components/ui/Button";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthed, setIsAuthed] = useState(false);
  const [requests, setRequests] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Check session storage on load
  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("ernesisera_admin") === "yes") {
      setIsAuthed(true);
      fetchData();
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // Note: this is a simple client-side check, not secure auth.
    // We add Supabase Auth in Phase 8.
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      sessionStorage.setItem("ernesisera_admin", "yes");
      setIsAuthed(true);
      fetchData();
    } else {
      setError("Wrong password");
    }
  };

  const fetchData = async () => {
    setLoading(true);
    const { data: proj } = await supabase.from("project_requests").select("*").order("created_at", { ascending: false });
    const { data: stud } = await supabase.from("student_requests").select("*").order("created_at", { ascending: false });
    setRequests(proj || []);
    setStudents(stud || []);
    setLoading(false);
  };

  const logout = () => {
    sessionStorage.removeItem("ernesisera_admin");
    setIsAuthed(false);
    setPassword("");
  };

  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-4">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md text-center">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-bold text-ink mb-2">Admin Access</h1>
          <p className="text-slate-500 mb-8 text-sm">Enter your password to view requests.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-ink">Admin Dashboard</h1>
            <p className="text-slate-500 text-sm">All form submissions from your site.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchData} className="p-2 rounded-lg bg-white border border-slate-200 hover:border-primary/50">
              <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
            </button>
            <button onClick={logout} className="p-2 rounded-lg bg-white border border-slate-200 hover:border-red-300 text-red-500">
              <LogOut size={18} />
            </button>
          </div>
        </div>

        {/* Project Requests */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-ink mb-4">Project Requests ({requests.length})</h2>
          {requests.length === 0 ? (
            <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">No project requests yet.</p>
          ) : (
            <div className="space-y-3">
              {requests.map((r) => (
                <div key={r.id} className="bg-white p-6 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-ink">{r.name} <span className="text-slate-400 text-sm font-normal">— {r.email}</span></h3>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full uppercase font-semibold">{r.project_type}</span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2"><strong>Phone:</strong> {r.phone} {r.business_name && <>— <strong>Business:</strong> {r.business_name}</>}</p>
                  <p className="text-sm text-slate-600 mb-2"><strong>Problem:</strong> {r.problem}</p>
                  <p className="text-xs text-slate-400">{new Date(r.created_at).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Student Requests */}
        <section>
          <h2 className="text-xl font-bold text-ink mb-4">Student Requests ({students.length})</h2>
          {students.length === 0 ? (
            <p className="text-slate-500 text-sm bg-white p-6 rounded-xl border border-slate-200">No student requests yet.</p>
          ) : (
            <div className="space-y-3">
              {students.map((s) => (
                <div key={s.id} className="bg-white p-6 rounded-xl border border-slate-200">
                  <h3 className="font-bold text-ink">{s.name} <span className="text-slate-400 text-sm font-normal">— {s.email}</span></h3>
                  <p className="text-sm text-slate-600 mt-2"><strong>Dept:</strong> {s.department} — <strong>Topic:</strong> {s.topic || "Custom"}</p>
                  <p className="text-xs text-slate-400 mt-2">{new Date(s.created_at).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}