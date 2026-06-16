'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { Clock, MapPin, DollarSign, ArrowUpRight, Loader2 } from 'lucide-react';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface Job {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  salary_range: string;
  description: string;
}

export default function CareersPage() {
  const [selectedType, setSelectedType] = useState('All');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from('jobs')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setJobs(data || []);
      } catch (err) {
        console.error('Error fetching jobs matrix:', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchJobs();
  }, []);

  const filteredJobs = selectedType === 'All' 
    ? jobs 
    : jobs.filter(job => job.type.toLowerCase() === selectedType.toLowerCase());

  return (
    <div className="min-h-screen bg-[#04130a] text-white pt-32 pb-24 px-4 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-500 opacity-5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500 opacity-5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto z-10 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 uppercase tracking-widest"
          >
            Open Positions
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mt-4 tracking-tight"
          >
            Shape the Future of <span className="text-emerald-400">African Tech Education</span>
          </motion.h1>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {['All', 'Full-time', 'Part-time', 'Contract'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                selectedType === type 
                  ? 'bg-emerald-500 border-emerald-500 text-black' 
                  : 'bg-zinc-900/50 border-white/5 text-zinc-400 hover:text-white hover:border-white/10'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Jobs List Grid Handler */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="animate-spin text-emerald-400 w-8 h-8" />
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-[#0C0C0C] border border-white/5 hover:border-emerald-500/20 rounded-2xl p-6 transition-all duration-300 group flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div className="space-y-3 max-w-2xl">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-400/5 px-2.5 py-1 rounded-md border border-emerald-500/10">
                        {job.department}
                      </span>
                      <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-sm text-zinc-400 line-clamp-2">
                        {job.description}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-zinc-500 pt-1">
                        <div className="flex items-center gap-1.5"><Clock size={14} /><span>{job.type}</span></div>
                        <div className="flex items-center gap-1.5"><MapPin size={14} /><span>{job.location}</span></div>
                        {job.salary_range && (
                          <div className="flex items-center gap-1.5"><DollarSign size={14} /><span>{job.salary_range}</span></div>
                        )}
                      </div>
                    </div>

                    <div>
                      <button className="w-full md:w-auto bg-white/5 hover:bg-emerald-500 hover:text-black text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer border border-white/5 hover:border-emerald-500">
                        Apply Now
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-16 bg-[#0C0C0C] border border-white/5 rounded-2xl text-zinc-500 text-sm">
                  No active listings open for this specific filter profile.
                </div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}