'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { 
  Loader2, 
  CheckCircle2, 
  HelpCircle, 
  MessageSquare, 
  ShieldCheck, 
  ArrowRight,
  AlertTriangle
} from 'lucide-react';

// Initialize Supabase client safely using environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function SupportPage() {
  // Form States
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Technical Support');
  const [message, setMessage] = useState('');
  
  // Status Tracking States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleTicketSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic structural validation
    if (!email || !subject || !message) {
      setErrorMsg('Please populate all required fields before dispatching ticket.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const { error } = await supabase
        .from('support_tickets')
        .insert([
          { 
            user_email: email, 
            subject, 
            category, 
            message 
          }
        ]);

      if (error) throw error;
      
      setIsSuccess(true);
      // Flush form states
      setEmail(''); 
      setSubject(''); 
      setMessage('');
    } catch (err: any) {
      console.error('Ticket ingestion pipeline trace error:', err);
      setErrorMsg(err.message || 'Network transaction anomaly detected. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#04130a] text-white pt-32 pb-24 px-4 relative overflow-hidden">
      {/* Ambient background accent glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-500 opacity-5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[-10%] w-[500px] h-[500px] bg-emerald-500 opacity-[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Header Hero Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 uppercase tracking-widest"
          >
            OPeC Help Desk
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white tracking-tight"
          >
            Support <span className="text-emerald-400">Hub Center</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm md:text-base leading-relaxed"
          >
            Experiencing platform execution delays, billing anomalies, or access framework mismatches? Dispatch a tracked telemetry ticket straight to our operations unit.
          </motion.p>
        </div>

        {/* Content Layout Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Quick FAQ Knowledge Blocks */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-500 mb-2">Immediate Resolution Options</h3>
            
            <div className="bg-[#0C0C0C] border border-white/5 rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldCheck size={18} />
                <h4 className="font-bold text-sm text-white">Self-Service Portals</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Check our documentation index first to resolve common workspace configuration mismatches immediately.
              </p>
            </div>

            <div className="bg-[#0C0C0C] border border-white/5 rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400">
                <MessageSquare size={18} />
                <h4 className="font-bold text-sm text-white">Average Response Cadence</h4>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Critical severity priority items are processed inside 2 hours. General technical queue pipelines settle within a 12-hour window cycle.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic Form Target Processing Card */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#0C0C0C] border border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl relative"
            >
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 space-y-4"
                  >
                    <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
                    <h3 className="text-xl font-bold text-white">Ticket Ingestion Initiated</h3>
                    <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                      Your query ledger entry has been securely stored. Our engineering triage team will forward notifications directly to your account address.
                    </p>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="text-xs text-emerald-400 hover:text-emerald-300 font-bold underline pt-4 cursor-pointer inline-flex items-center gap-1 group"
                    >
                      File another engineering log ticket
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleTicketSubmit} className="space-y-5">
                    
                    {errorMsg && (
                      <motion.div 
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl flex items-center gap-2 font-medium"
                      >
                        <AlertTriangle size={14} className="shrink-0" />
                        <span>{errorMsg}</span>
                      </motion.div>
                    )}
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                          Account Email
                        </label>
                        <input 
                          type="email" 
                          required 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="developer@domain.com" 
                          className="w-full bg-[#04130a]/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 text-sm focus:ring-1 focus:ring-emerald-500/20"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                          Query Stream Category
                        </label>
                        <select 
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full bg-[#04130a] border border-white/5 rounded-xl px-4 py-3 text-zinc-400 focus:outline-none focus:border-emerald-500 text-sm cursor-pointer"
                        >
                          <option>Technical Infrastructure Support</option>
                          <option>Billing & Ledger Inquiries</option>
                          <option>Course Content / Access Frameworks</option>
                          <option>Vulnerability Reporting</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                        Subject Line
                      </label>
                      <input 
                        type="text" 
                        required 
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Next.js token state session payload mismatch" 
                        className="w-full bg-[#04130a]/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 text-sm focus:ring-1 focus:ring-emerald-500/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                        System Logs / Diagnostic Message
                      </label>
                      <textarea 
                        rows={5} 
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Provide explicit operational error code stacks or step-by-step layout degradation logs..." 
                        className="w-full bg-[#04130a]/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 text-sm resize-none focus:ring-1 focus:ring-emerald-500/20 leading-relaxed"
                      />
                    </div>

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-black font-black py-3.5 rounded-xl text-xs uppercase tracking-widest transition duration-200 mt-2 cursor-pointer flex justify-center items-center gap-2 shadow-lg shadow-emerald-500/5"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin w-4 h-4 text-black" />
                          <span>Processing Ticket Ingestion...</span>
                        </>
                      ) : (
                        <span>Dispatch Support Ticket</span>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>

      </div>
    </div>
  );
}