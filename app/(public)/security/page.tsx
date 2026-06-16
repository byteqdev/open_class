'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { ShieldAlert, Terminal, Lock, CheckCircle, Loader2 } from 'lucide-react';

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '');

interface Advisory {
  id: string;
  title: string;
  severity: string;
  description: string;
  resolved_at: string | null;
  created_at: string;
}

export default function SecurityPage() {
  const [advisories, setAdvisories] = useState<Advisory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAdvisories() {
      try {
        const { data, error } = await supabase.from('security_advisories').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        setAdvisories(data || []);
      } catch (err) {
        console.error('Error fetching risk tables:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchAdvisories();
  }, []);

  return (
    <div className="min-h-screen bg-[#04130a] text-white pt-32 pb-24 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-16 z-10 relative">
        
        {/* Header Block */}
        <div className="text-center space-y-3">
          <span className="px-3 py-1 text-xs font-semibold bg-red-500/10 text-red-400 rounded-full border border-red-500/20 uppercase tracking-widest">Security Core</span>
          <h1 className="text-4xl font-black tracking-tight">Trust & <span className="text-emerald-400">Security Ecosystem</span></h1>
          <p className="text-zinc-400 text-sm max-w-xl mx-auto">Real-time transparency reports concerning cryptographic protection patterns and active server telemetry metrics.</p>
        </div>

        {/* Security Standard Architecture Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#0C0C0C] border border-white/5 rounded-xl p-5 space-y-2">
            <Lock className="text-emerald-400 w-5 h-5" />
            <h3 className="font-bold text-sm">Data Cryptography</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">All transaction streams and operational databases run strict Row Level Security policies with data encrypted at rest via AES-256 protocols.</p>
          </div>
          <div className="bg-[#0C0C0C] border border-white/5 rounded-xl p-5 space-y-2">
            <Terminal className="text-emerald-400 w-5 h-5" />
            <h3 className="font-bold text-sm">Access Control</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">Identity verification parameters use strict JWT tracking states signed through microservices ensuring cross-origin route containment leaks are eliminated.</p>
          </div>
        </div>

        {/* Live Bulletins */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase font-black text-zinc-400 tracking-wider">Active Bulletins & Advisories</h3>
          
          {loading ? (
            <div className="flex justify-center py-10"><Loader2 className="animate-spin text-emerald-400" /></div>
          ) : advisories.length > 0 ? (
            <div className="space-y-3">
              {advisories.map((item) => (
                <div key={item.id} className="bg-[#0C0C0C] border border-white/5 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] px-2 py-0.5 rounded font-black uppercase ${
                        item.severity === 'Critical' || item.severity === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-amber-500/10 text-amber-400'
                      }`}>
                        {item.severity}
                      </span>
                      <h4 className="font-bold text-sm text-white">{item.title}</h4>
                    </div>
                    <p className="text-xs text-zinc-400">{item.description}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    {item.resolved_at ? (
                      <span className="flex items-center gap-1 text-emerald-400 font-medium bg-emerald-500/5 border border-emerald-500/10 px-2 py-1 rounded-md text-[10px] uppercase">
                        <CheckCircle size={12} /> Patch Deployed
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-amber-400 font-medium bg-amber-500/5 border border-amber-500/10 px-2 py-1 rounded-md text-[10px] uppercase">
                        <ShieldAlert size={12} /> Investigating
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-[#0C0C0C] border border-white/5 rounded-xl text-xs text-zinc-500">
              No architectural vulnerability threats or incidents logged in this cluster cycle.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}