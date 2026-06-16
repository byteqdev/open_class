'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import { Handshake, Building2, Loader2, CheckCircle2 } from 'lucide-react';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function PartnersPage() {
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [stream, setStream] = useState('Hiring Pipeline Partnership');
  const [brief, setBrief] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const { error } = await supabase
        .from('partners')
        .insert([
          {
            company_name: companyName,
            email: email,
            engagement_stream: stream,
            brief_message: brief
          }
        ]);

      if (error) throw error;
      
      setIsSuccess(true);
      setCompanyName('');
      setEmail('');
      setBrief('');
    } catch (err: any) {
      console.error('Submission pipeline error:', err);
      setErrorMsg(err.message || 'Failed to submit pipeline query.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#04130a] text-white pt-32 pb-24 px-4 relative overflow-hidden">
      <div className="absolute top-[-5%] left-[-5%] w-[600px] h-[600px] bg-emerald-500 opacity-[0.03] rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="px-3 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 uppercase tracking-widest">
              OPeC Ecosystem Network
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Scale Your Team Quality With <span className="text-emerald-400">Verified Technical Talent</span>
            </h1>
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
              Partner with OPeC Africa to bridge the tech talent pipeline gap. Hire production-ready alumni or collaborate directly with our engineering departments.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 mt-1"><Building2 size={18} /></div>
                <div>
                  <h4 className="font-bold text-white text-sm">Hiring Partners</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Instant gateway to vetted software engineers and specialists.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 mt-1"><Handshake size={18} /></div>
                <div>
                  <h4 className="font-bold text-white text-sm">Content Partners</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Integrate practical real-world problems straight into our core labs.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Processing Block */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#0C0C0C] border border-white/5 rounded-2xl p-6 md:p-8 shadow-2xl relative"
            >
              <h3 className="text-xl font-bold text-white mb-1">Become an Alliance Partner</h3>
              <p className="text-zinc-500 text-xs mb-6">Drop your organization profile metrics to register a pipeline query.</p>

              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 text-center space-y-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="text-lg font-bold text-white">Request Lodged!</h4>
                  <p className="text-xs text-zinc-400">Our partnerships unit will execute an analytics matching protocol on your metrics shortly.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="text-xs text-emerald-400 underline font-medium pt-2 block mx-auto cursor-pointer"
                  >
                    Submit another alliance request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handlePartnerSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">Company Name</label>
                    <input 
                      type="text" 
                      required 
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Vodacom, Halotel" 
                      className="w-full bg-[#04130a]/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">Official Email</label>
                    <input 
                      type="email" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="partnerships@company.com" 
                      className="w-full bg-[#04130a]/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">Engagement Matrix</label>
                    <select 
                      value={stream}
                      onChange={(e) => setStream(e.target.value)}
                      className="w-full bg-[#04130a] border border-white/5 rounded-xl px-4 py-3 text-zinc-400 focus:outline-none focus:border-emerald-500 text-sm"
                    >
                      <option>Hiring Pipeline Partnership</option>
                      <option>Curriculum Collaboration / Sponsorship</option>
                      <option>Enterprise Corporate Training</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-2">Brief Message</label>
                    <textarea 
                      rows={3} 
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="State optimization goals..." 
                      className="w-full bg-[#04130a]/50 border border-white/5 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 text-sm resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-3.5 rounded-xl text-xs uppercase tracking-widest transition duration-200 mt-2 cursor-pointer flex justify-center items-center disabled:opacity-50"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin w-5 h-5 text-black" /> : 'Submit Partnership Request'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>

        {/* Corporate Trust Matrix */}
        <div className="pt-16 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div><h2 className="text-3xl md:text-4xl font-black text-white">20+</h2><p className="text-xs text-zinc-500 uppercase font-bold tracking-wider mt-1">Industry Affiliates</p></div>
          <div><h2 className="text-3xl md:text-4xl font-black text-emerald-400">85%</h2><p className="text-xs text-zinc-500 uppercase font-bold tracking-wider mt-1">Alumni Hired Rate</p></div>
          <div><h2 className="text-3xl md:text-4xl font-black text-white">5,000+</h2><p className="text-xs text-zinc-500 uppercase font-bold tracking-wider mt-1">Active Students</p></div>
          <div><h2 className="text-3xl md:text-4xl font-black text-emerald-400">100%</h2><p className="text-xs text-zinc-500 uppercase font-bold tracking-wider mt-1">Practical Delivery</p></div>
        </div>

      </div>
    </div>
  );
}