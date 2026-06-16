"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InstructorRegister() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    headline: "",
    bio: "",
    skills: "",
    experience: "",
    linkedin: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: Hapa utasave data kwenda Supabase 'instructor_applications' table
    setTimeout(() => {
      setLoading(false);
      router.push("/instructor/cart");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#04130a] text-white flex items-center justify-center py-20 px-4">
      <div className="w-full max-w-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md rounded-[32px] p-8 sm:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-green-500 uppercase tracking-widest">Step 1 of 3 — Academic Application</span>
          <h1 className="text-3xl font-black mt-2">Become an Instructor</h1>
          <p className="text-zinc-400 text-sm mt-1">Join the elite global faculty at OpenClass Africa.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Legal Full Name</label>
              <input 
                type="text" required
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500/50 transition duration-300" 
                placeholder="e.g. Prof. Elias Mtemi"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Academic/Professional Headline</label>
              <input 
                type="text" required
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500/50 transition duration-300" 
                placeholder="e.g. Senior Software Architect & Lecturer"
                value={formData.headline}
                onChange={(e) => setFormData({...formData, headline: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Areas of Expertise / Skills (Comma separated)</label>
            <input 
              type="text" required
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500/50 transition duration-300" 
              placeholder="e.g. Next.js, Cloud Computing, Advanced Mathematics"
              value={formData.skills}
              onChange={(e) => setFormData({...formData, skills: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Short Professional Biography</label>
            <textarea 
              rows={4} required
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500/50 transition duration-300 resize-none" 
              placeholder="Describe your industrial or academic teaching history..."
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">Teaching/Industry Experience (Years)</label>
              <input 
                type="number" required
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500/50 transition duration-300" 
                placeholder="e.g. 5"
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">LinkedIn Professional Profile URL</label>
              <input 
                type="url" required
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500/50 transition duration-300" 
                placeholder="https://linkedin.com/in/yourprofile"
                value={formData.linkedin}
                onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-green-500 hover:bg-green-400 text-gray-950 font-black py-4 rounded-xl text-xs uppercase tracking-widest transition duration-300 disabled:opacity-50"
          >
            {loading ? "Registering Details..." : "Save & Next Step"}
          </button>
        </form>
      </div>
    </div>
  );
}