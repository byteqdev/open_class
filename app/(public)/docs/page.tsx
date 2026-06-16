'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { BookOpen, Search, FileText, ChevronRight, Loader2 } from 'lucide-react';

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '');

interface DocItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  content: string;
}

export default function DocumentationPage() {
  const [docs, setDocs] = useState<DocItem[]>([]);
  const [search, setSearch] = useState('');
  const [activeDoc, setActiveDoc] = useState<DocItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDocs() {
      try {
        const { data, error } = await supabase.from('docs').select('*').eq('is_published', true);
        if (error) throw error;
        setDocs(data || []);
        if (data && data.length > 0) setActiveDoc(data[0]);
      } catch (err) {
        console.error('Error fetching documentation matrices:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchDocs();
  }, []);

  const filteredDocs = docs.filter(doc =>
    doc.title.toLowerCase().includes(search.toLowerCase()) ||
    doc.content.toLowerCase().includes(search.toLowerCase())
  );

  // Group by category profile arrays
  const categories = Array.from(new Set(docs.map(d => d.category)));

  return (
    <div className="min-h-screen bg-[#04130a] text-white pt-32 pb-24 px-4 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Navigation Controller */}
        <div className="lg:col-span-4 bg-[#0C0C0C] border border-white/5 rounded-2xl p-5 h-fit space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#04130a]/50 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {loading ? (
            <div className="flex justify-center py-10"><Loader2 className="animate-spin text-emerald-400" /></div>
          ) : (
            <div className="space-y-6">
              {categories.map(cat => (
                <div key={cat} className="space-y-2">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{cat}</h4>
                  <div className="space-y-1">
                    {filteredDocs.filter(d => d.category === cat).map(doc => (
                      <button
                        key={doc.id}
                        onClick={() => setActiveDoc(doc)}
                        className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-lg text-xs transition-all ${
                          activeDoc?.id === doc.id ? 'bg-emerald-500/10 text-emerald-400 font-bold' : 'text-zinc-400 hover:text-white hover:bg-white/[0.02]'
                        }`}
                      >
                        <span className="truncate">{doc.title}</span>
                        <ChevronRight size={12} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Document Content Target View */}
        <div className="lg:col-span-8 bg-[#0C0C0C] border border-white/5 rounded-2xl p-6 md:p-10 min-h-[500px]">
          {activeDoc ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold bg-emerald-500/5 border border-emerald-500/10 px-2.5 py-1 rounded-md">
                {activeDoc.category}
              </span>
              <h1 className="text-3xl font-black tracking-tight">{activeDoc.title}</h1>
              <div className="w-full border-t border-white/5 pt-6 text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap">
                {activeDoc.content}
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-zinc-500 text-xs text-center py-20">
              <BookOpen size={32} className="text-zinc-700 mb-2" />
              <span>Select an article from the left directory mapping node to initialize content rendering.</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}