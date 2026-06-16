'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

// Hakikisha initialize ya supabase inasoma vizuri
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '');

export default function InstructorDashboard() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [instructorName, setInstructorName] = useState('');

  useEffect(() => {
    const checkInstructorAccess = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        // 1. Kama hajalogin kabisa, mpeleke login page
        if (!session) return router.push('/login');

        // 2. Vuta taarifa za profile yake hapa hapa
        const { data: profileData } = await supabase
          .from('profiles')
          .select('full_name, role')
          .eq('id', session.user.id)
          .maybeSingle();

        // 3. ANGALIA HAPA: Haturuhusu redirect yeyote ya kukurudisha nyuma kama database inasoma wewe ni instructor!
        if (profileData?.role?.toLowerCase() === 'instructor' || profileData?.role?.toLowerCase() === 'admin') {
          // Mtumiaji yupo salama, mruhusu abaki hapa hapa kwenye instructor space
          setInstructorName(profileData?.full_name || 'Instructor');
        } else {
          // Kama sio mwalimu (ni student wa kawaida), ndio anarudishwa kwenye dashboard yake ya mwanafunzi
          return router.push('/dashboard'); 
        }

      } catch (err) {
        console.error("Instructor route guard engine error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    checkInstructorAccess();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#04130a] flex items-center justify-center text-white font-['Poppins',sans-serif]">
        <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#04130a] text-white flex font-['Poppins',sans-serif]">
      
      {/* SIDEBAR YA INSTRUCTOR */}
      <aside className="w-80 bg-[#030d07] border-r border-white/5 p-6 flex flex-col justify-between hidden lg:flex z-20 relative">
        <div>
          <div className="flex items-center gap-3 px-2 mb-10 mt-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 flex items-center justify-center text-black font-black text-xs">
              OC
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs font-black tracking-tight text-white">OpenClass</span>
              <span className="text-[10px] font-medium text-gray-400 truncate max-w-[160px]">Instructor Console</span>
            </div>
          </div>
          
          <nav className="px-2 space-y-1">
            <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider bg-green-500 text-[#04130a] shadow-[0_4px_12px_rgba(34,197,94,0.2)]">
              <span>👨‍🏫 Dashboard</span>
            </button>
          </nav>
        </div>

        <div className="p-2 border-t border-white/5 bg-black/10 rounded-xl">
          <button onClick={handleLogout} className="w-full py-3 bg-red-500/5 border border-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-xl text-xs font-bold transition-all uppercase flex justify-center items-center gap-2 cursor-pointer">
            Sign Out
          </button>
        </div>
      </aside>

      {/* SEHEMU YA MAUDHUI (MAIN CONTENT) */}
      <main className="flex-1 min-w-0 overflow-y-auto h-screen p-6 lg:p-12 relative">
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
          <div>
            <h4 className="text-[9px] uppercase tracking-[0.25em] font-black text-gray-500">Instructor Space</h4>
            <h1 className="text-2xl font-black mt-1 capitalize">Central Studio</h1>
          </div>
        </div>

        <div className="max-w-4xl bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-8 backdrop-blur-md">
          <h2 className="text-2xl font-black text-white">Karibu Tena, {instructorName}!</h2>
          <p className="text-gray-400 text-xs mt-2 max-w-lg leading-relaxed">
            Hapa ni mazingira yako ya ualimu. Unaweza kuanza kutengeneza kozi, kuweka video playlists, na kufuatilia maendeleo ya wanafunzi wako.
          </p>

          <div className="mt-8 p-12 border border-dashed border-white/10 rounded-2xl text-center text-gray-500 text-xs">
            Hapa paji la ujenzi wa kozi (Course Builder Panel) litakaa bila kuingiliana na panel ya student.
          </div>
        </div>
      </main>

    </div>
  );
}