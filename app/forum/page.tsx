'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Calendar, Plus, ArrowRight, User, ArrowLeft } from 'lucide-react';
import { supabase } from '@/lib/supabase/client'; 
import Link from 'next/link';

interface Discussion {
  id: string;
  title: string;
  content: string;
  created_at: string;
  user_id?: string;
  replies?: { count: number }[];
  profiles?: {
    full_name: string;
    avatar_url: string;
  }; 
}

export default function ForumPage() {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Kuvuta data kuu ya mada kwanza kwa usalama mkuu wa schema cache
  const fetchDiscussions = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('discussions')
        .select(`
          *,
          replies(count)
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching discussions:', error);
        return;
      }

      if (data) {
        // Tunavuta profile kwa kila mada kimya kimya bila kuvunja programu
        const updatedDiscussions = await Promise.all(
          data.map(async (post: any) => {
            if (post.user_id) {
              const { data: profileData } = await supabase
                .from('profiles')
                .select('full_name, avatar_url')
                .eq('id', post.user_id)
                .single();
              
              return { ...post, profiles: profileData || undefined };
            }
            return { ...post, profiles: undefined };
          })
        );
        setDiscussions(updatedDiscussions as Discussion[]);
      }
    } catch (err) {
      console.error('Mkwamo mkubwa wa data ya jukwaa:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    fetchDiscussions();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Kazi ya kutengeneza mada mpya (Kila mtu anaweza kupost, ikiwa amewalogi au la)
  const handleCreateTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newTitle.trim() || !newContent.trim()) {
      alert("🚨 Tafadhali jaza kichwa cha habari na maelezo yote.");
      return;
    }

    const postData = {
      title: newTitle.trim(),
      content: newContent.trim(),
      user_id: user ? user.id : null 
    };

    const { data, error } = await supabase
      .from('discussions')
      .insert([postData])
      .select();

    if (error) {
      console.error("Supabase Error ya ku-insert:", error);
      alert("Imeshindwa ku-post: " + error.message);
    } else {
      setIsModalOpen(false);
      setNewTitle('');
      setNewContent('');
      await fetchDiscussions(); // Onyesha mada mpya sekunde hiyo hiyo
    }
  };

  return (
    <main className="min-h-screen bg-[#030d07] text-white pt-24 px-6 md:px-12 pb-12 font-['Poppins',_sans-serif]">
      
      {/* Button ya Kurudi Home Page */}
      <div className="max-w-5xl mx-auto mb-6">
        <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition-colors w-fit group text-sm font-medium">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>
      </div>

      {/* Header Section */}
      <div className="max-w-5xl mx-auto mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tight">OpenClass <span className="text-green-500">Forum</span></h1>
          <p className="text-gray-400 mt-2">Shiriki mawazo na wanafunzi wengine ulimwenguni</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="font-bold px-6 py-3 rounded-xl bg-green-500 text-gray-950 hover:scale-105 transition-transform flex items-center gap-2 cursor-pointer shadow-lg"
        >
          <Plus size={20} />
          <span>New Topic</span>
        </button>
      </div>

      {/* Modal Section */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.form initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} onSubmit={handleCreateTopic} className="bg-[#0a1a12] border border-white/10 p-8 rounded-3xl w-full max-w-lg shadow-2xl">
              <h2 className="text-2xl font-bold mb-6 text-green-500">Anzisha Mada Mpya</h2>
              <input placeholder="Kichwa cha habari (Title)" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-4 focus:outline-none focus:border-green-500 text-white text-sm" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
              <textarea placeholder="Eleza kwa kina mada yako..." required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-6 focus:outline-none focus:border-green-500 text-white text-sm" value={newContent} onChange={(e) => setNewContent(e.target.value)} />
              <div className="flex gap-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors text-sm cursor-pointer">Ghairi</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-green-500 text-gray-950 font-bold hover:bg-green-400 transition-colors text-sm cursor-pointer">Chapisha Mada</button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List Section */}
      <div className="max-w-5xl mx-auto space-y-4">
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-500"></div>
          </div>
        ) : discussions.length === 0 ? (
          <div className="text-center py-12 border border-white/5 rounded-2xl bg-white/[0.01]">
            <p className="text-gray-500 text-sm italic">Hakuna mada zilizopatikana kwa sasa. Kuwa wa kwanza kuanzisha mjadala mpya!</p>
          </div>
        ) : (
          discussions.map((post, index) => {
            const replyCount = post.replies && post.replies[0] ? post.replies[0].count : 0;
            const authorName = post.profiles?.full_name || "Anonymous";
            const authorAvatar = post.profiles?.avatar_url;

            return (
              <motion.div key={post.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.05 }}>
                <Link href={`/forum/${post.id}`}>
                  <div className="bg-white/5 border border-white/10 p-5 md:p-6 rounded-2xl hover:border-green-500/50 transition-all cursor-pointer group flex flex-col justify-between h-full backdrop-blur-sm">
                    <div>
                      <h3 className="font-semibold text-base group-hover:text-green-500 transition-colors line-clamp-1 text-white/90">{post.title}</h3>
                      <p className="text-xs md:text-sm text-gray-400 mt-2 line-clamp-2 leading-relaxed">{post.content}</p>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-between mt-5 text-[11px] md:text-xs text-gray-500 border-t border-white/5 pt-4 gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5">
                          {authorAvatar ? (
                            <img src={authorAvatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover" />
                          ) : (
                            <User size={12} className="text-green-500" />
                          )}
                          <span className="text-gray-300 font-medium">{authorName}</span>
                        </div>

                        <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-lg">
                          <Calendar size={12} className="text-green-500" />
                          {new Date(post.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                        </div>
                        
                        <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-lg">
                          <MessageSquare size={12} className="text-green-500" />
                          {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
                        </div>
                      </div>
                      
                      <div className="bg-green-500/10 p-2 rounded-xl group-hover:bg-green-500 group-hover:text-gray-950 transition-all ml-auto">
                        <ArrowRight size={14} className="text-green-500 group-hover:text-gray-950 transition-colors" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })
        )}
      </div>
    </main>
  );
}