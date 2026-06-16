'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import Link from 'next/link';
import { ArrowLeft, Calendar, MessageSquare, Send, Lock, User, Heart, CornerDownRight, ShieldAlert, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, usePathname } from 'next/navigation';

interface Reply {
  id: number;
  content: string;
  created_at: string;
  user_id: string;
  parent_id: number | null;
  author_name?: string;
  author_avatar?: string;
  reply_likes?: { user_id: string }[]; 
}

export default function DiscussionDetailPage() {
  const { id } = useParams();
  const pathname = usePathname();
  const [post, setPost] = useState<any>(null);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [newReply, setNewReply] = useState('');
  const [activeReplyId, setActiveReplyId] = useState<number | null>(null); 
  const [nestedReplyContent, setNestedReplyContent] = useState('');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // State maalum kwa ajili ya kuendesha muonekano wa Premium Modal wetu
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const attachProfilesToReplies = async (rawReplies: any[]): Promise<Reply[]> => {
    if (rawReplies.length === 0) return [];
    const userIds = Array.from(new Set(rawReplies.map(r => r.user_id)));
    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, full_name, avatar_url')
      .in('id', userIds);
      
    const profileMap = new Map(profiles?.map(p => [p.id, p]) || []);
    
    return rawReplies.map(reply => ({
      ...reply,
      author_name: profileMap.get(reply.user_id)?.full_name || "Mchangiaji",
      author_avatar: profileMap.get(reply.user_id)?.avatar_url
    }));
  };

  const fetchPostAndReplies = async () => {
    const { data: postData } = await supabase
      .from('discussions')
      .select(`*`)
      .eq('id', id)
      .single();
      
    if (postData) {
      const { data: authorProfile } = await supabase
        .from('profiles')
        .select('full_name, avatar_url')
        .eq('id', postData.user_id)
        .single();
        
      setPost({
        ...postData,
        author_name: authorProfile?.full_name || "Mwanafunzi",
        author_avatar: authorProfile?.avatar_url
      });
    }

    const { data: repliesData } = await supabase
      .from('replies')
      .select(`*, reply_likes (user_id)`)
      .eq('discussion_id', id)
      .order('created_at', { ascending: true });

    if (repliesData) {
      const fullReplies = await attachProfilesToReplies(repliesData);
      setReplies(fullReplies);
    }
    loading && setLoading(false);
  };

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    checkUser();

    if (id) fetchPostAndReplies();
  }, [id]);

  const handleSendRootReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReply.trim() || !user) return;

    const { data, error } = await supabase
      .from('replies')
      .insert([{ content: newReply, discussion_id: id, user_id: user.id, parent_id: null }])
      .select(`*, reply_likes (user_id)`)
      .single();

    if (!error && data) {
      const formatted = await attachProfilesToReplies([data]);
      setReplies((prev) => [...prev, formatted[0]]);
      setNewReply('');
    } else {
      alert("Error sending reply: " + error?.message);
    }
  };

  const handleSendNestedReply = async (parentId: number) => {
    if (!nestedReplyContent.trim() || !user) return;

    const { data, error } = await supabase
      .from('replies')
      .insert([{ content: nestedReplyContent, discussion_id: id, user_id: user.id, parent_id: parentId }])
      .select(`*, reply_likes (user_id)`)
      .single();

    if (!error && data) {
      const formatted = await attachProfilesToReplies([data]);
      setReplies((prev) => [...prev, formatted[0]]);
      setNestedReplyContent('');
      setActiveReplyId(null);
    } else {
      alert("Error sending sub-reply: " + error?.message);
    }
  };

  const handleToggleLike = async (replyId: number, hasLiked: boolean) => {
    // MBINU YA KISASA: Badala ya alert ya kizamani, fungua sanduku letu la dhahabu la OpenClass!
    if (!user) {
      setShowLoginPrompt(true);
      return;
    }

    if (hasLiked) {
      await supabase
        .from('reply_likes')
        .delete()
        .eq('reply_id', replyId)
        .eq('user_id', user.id);
    } else {
      await supabase
        .from('reply_likes')
        .insert([{ reply_id: replyId, user_id: user.id }]);
    }
    
    const { data: updatedReplies } = await supabase
      .from('replies')
      .select(`*, reply_likes (user_id)`)
      .eq('discussion_id', id)
      .order('created_at', { ascending: true });
      
    if (updatedReplies) {
      const fullReplies = await attachProfilesToReplies(updatedReplies);
      setReplies(fullReplies);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030d07] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (!post) return null;

  const rootReplies = replies.filter(r => r.parent_id === null);
  const getNestedReplies = (parentId: number) => replies.filter(r => r.parent_id === parentId);

  return (
    <main className="min-h-screen bg-[#030d07] text-white pt-24 px-6 md:px-12 pb-12 font-['Poppins',_sans-serif]">
      
      {/* Premium Alert Modal Integration */}
      <AnimatePresence>
        {showLoginPrompt && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.9, y: 30 }}
              className="bg-[#06150c] border border-red-500/30 p-8 rounded-3xl w-full max-w-md shadow-[0_0_50px_rgba(239,68,68,0.1)] text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
              
              <button 
                onClick={() => setShowLoginPrompt(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="mx-auto bg-red-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-red-500/20 text-red-500">
                <ShieldAlert size={32} className="animate-pulse" />
              </div>

              <h3 className="text-xl font-bold text-white tracking-tight mb-2">Ulinzi wa Akaunti</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Ili kulinda ubora wa majadiliano na kuzuia spamming, unapaswa kuwa umeingia kwenye akaunti yako ya <span className="text-green-500 font-semibold">OpenClass</span> ili kuingiza au ku-like maoni.
              </p>

              <div className="flex flex-col gap-3">
                <Link 
                  href={`/login?redirectTo=${encodeURIComponent(pathname)}`} 
                  className="w-full py-3.5 bg-green-500 text-gray-950 font-bold rounded-xl hover:bg-green-400 transition-all flex items-center justify-center gap-2 text-sm shadow-lg shadow-green-500/10 cursor-pointer"
                >
                  <Lock size={16} /> Ingia Kwenye Akaunti Sasa
                </Link>
                <button 
                  type="button" 
                  onClick={() => setShowLoginPrompt(false)} 
                  className="w-full py-3 rounded-xl border border-white/5 hover:bg-white/5 transition-colors text-sm text-gray-400 hover:text-white cursor-pointer"
                >
                  Baki hapa hapa
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-3xl mx-auto">
        
        <Link href="/forum" className="flex items-center gap-2 text-gray-400 hover:text-green-500 transition-colors mb-6 w-fit group text-sm">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Forum
        </Link>

        {/* Mada Kuu Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0a1a12] border border-white/10 p-6 md:p-10 rounded-3xl shadow-xl">
          <h1 className="text-2xl md:text-3xl font-bold mb-5 leading-tight text-white/95">{post.title}</h1>
          
          <div className="flex items-center gap-3 text-gray-500 text-[11px] mb-5">
            <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-lg text-gray-300 border border-white/5">
              {post.author_avatar ? (
                <img src={post.author_avatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover" />
              ) : (
                <User size={12} className="text-green-500" />
              )}
              <span className="font-medium">{post.author_name}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-lg">
              <Calendar size={12} className="text-green-500" />
              <span>{new Date(post.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base whitespace-pre-wrap">{post.content}</p>
        </motion.div>

        {/* Orodha ya Mijadala */}
        <div className="mt-10 space-y-5">
          <h2 className="text-lg font-bold flex items-center gap-2 text-green-500 mb-4">
            <MessageSquare size={18} /> Mijadala ({replies.length})
          </h2>

          <div className="space-y-5">
            {rootReplies.length === 0 ? (
              <p className="text-gray-500 text-sm italic pl-2">Hakuna michango bado. Kuwa wa kwanza!</p>
            ) : (
              rootReplies.map((reply) => {
                const childReplies = getNestedReplies(reply.id);
                const totalLikes = reply.reply_likes?.length || 0;
                const hasLiked = reply.reply_likes?.some(like => like.user_id === user?.id) || false;

                return (
                  <div key={reply.id} className="space-y-4">
                    {/* Reply Kuu */}
                    <div className="bg-white/5 border border-white/10 p-5 rounded-2xl relative">
                      <div className="flex items-center gap-2 mb-2.5 text-xs text-gray-400">
                        {reply.author_avatar ? (
                          <img src={reply.author_avatar} alt="" className="w-4.5 h-4.5 rounded-full object-cover" />
                        ) : (
                          <User size={12} className="text-green-500" />
                        )}
                        <span className="font-semibold text-gray-200">{reply.author_name}</span>
                        <span className="text-[10px] text-gray-500">• {new Date(reply.created_at).toLocaleDateString()}</span>
                      </div>

                      <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap mb-3">{reply.content}</p>

                      <div className="flex items-center gap-4 text-xs pt-2 border-t border-white/5">
                        <button 
                          onClick={() => handleToggleLike(reply.id, hasLiked)}
                          className={`flex items-center gap-1.5 transition-colors cursor-pointer font-medium ${hasLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}
                        >
                          <Heart size={12} fill={hasLiked ? "currentColor" : "none"} />
                          <span>{totalLikes} Likes</span>
                        </button>

                        <button 
                          onClick={() => {
                            if (!user) { setShowLoginPrompt(true); return; }
                            setActiveReplyId(activeReplyId === reply.id ? null : reply.id);
                          }}
                          className="flex items-center gap-1.5 text-gray-400 hover:text-green-500 transition-colors cursor-pointer font-medium"
                        >
                          <MessageSquare size={12} />
                          <span>Reply</span>
                        </button>
                      </div>

                      {activeReplyId === reply.id && (
                        <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex gap-2 items-end bg-black/40 p-2.5 rounded-xl border border-white/5">
                          <input 
                            type="text" value={nestedReplyContent} onChange={(e) => setNestedReplyContent(e.target.value)}
                            placeholder={`Mjibu ${reply.author_name}...`}
                            className="flex-1 bg-white/5 border border-white/5 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-green-500 text-white"
                          />
                          <button onClick={() => handleSendNestedReply(reply.id)} className="bg-green-500 text-gray-950 p-2 rounded-xl hover:scale-105 transition-transform cursor-pointer"><Send size={12} /></button>
                        </motion.div>
                      )}
                    </div>

                    {/* Nested Replies */}
                    {childReplies.length > 0 && (
                      <div className="ml-6 md:ml-10 border-l-2 border-green-500/20 pl-4 space-y-3 relative">
                        {childReplies.map((child) => {
                          const childLikes = child.reply_likes?.length || 0;
                          const childHasLiked = child.reply_likes?.some(like => like.user_id === user?.id) || false;

                          return (
                            <div key={child.id} className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl relative">
                              <div className="flex items-center gap-2 mb-2 text-xs text-gray-400">
                                <CornerDownRight size={12} className="text-green-500" />
                                {child.author_avatar ? (
                                  <img src={child.author_avatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover" />
                                ) : (
                                  <User size={10} className="text-green-500" />
                                )}
                                <span className="font-semibold text-gray-300 text-[11px]">{child.author_name}</span>
                                <span className="text-[10px] text-gray-500">• {new Date(child.created_at).toLocaleDateString()}</span>
                              </div>

                              <p className="text-gray-300 text-xs leading-relaxed whitespace-pre-wrap mb-2 pl-4">{child.content}</p>

                              <div className="flex items-center gap-4 text-[11px] pl-4">
                                <button 
                                  onClick={() => handleToggleLike(child.id, childHasLiked)}
                                  className={`flex items-center gap-1.5 transition-colors cursor-pointer ${childHasLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-400'}`}
                                >
                                  <Heart size={12} fill={childHasLiked ? "currentColor" : "none"} />
                                  <span>{childLikes} Likes</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Root Reply Box */}
        <div className="mt-8 border-t border-white/5 pt-6">
          {user ? (
            <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSendRootReply} className="flex gap-4 items-end">
              <div className="flex-1">
                <textarea value={newReply} onChange={(e) => setNewReply(e.target.value)} placeholder="Andika hapa kuchangia mada..." required rows={3} className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus:outline-none focus:border-green-500 text-white text-sm" />
              </div>
              <button type="submit" className="bg-green-500 text-gray-950 p-3.5 rounded-2xl hover:scale-105 transition-transform font-bold flex items-center justify-center h-[46px] w-[46px] shadow-lg cursor-pointer"><Send size={16} /></button>
            </motion.form>
          ) : (
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center py-6">
              <Lock size={24} className="text-gray-500 mb-2" />
              <p className="text-xs text-gray-400 max-w-md">Unahitaji kuwa umeingia kwenye akaunti yako ili uweze kuchangia mada hii.</p>
              <button 
                onClick={() => setShowLoginPrompt(true)} 
                className="mt-4 bg-green-500 text-gray-950 text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-green-400 transition-colors cursor-pointer"
              >
                Nenda Kwenye Login
              </button>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}