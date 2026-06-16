'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function OpAIWidget() {
  const [isOpen, setIsOpen] = useState(false);
  
  const welcomeMessage = { 
    role: 'ai', 
    text: 'Hello! Welcome OpenClass AI, I can read file documents,pictures, and tracking voice notes. How can I help you today?' 
  };

  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const [attachedFile, setAttachedFile] = useState<{data: string, type: string, name: string} | null>(null);
  
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleClearChat = () => {
    if (messages.length <= 1) {
      toast.info("No conversations to clear!");
      return;
    }
    setMessages([welcomeMessage]);
    toast.success("Chat history cleared!");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) {
        toast.error("Faili ni kubwa mno! Tafadhali weka chini ya MB 4.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = (reader.result as string).split(',')[1];
        setAttachedFile({ data: base64Data, type: file.type, name: file.name });
        toast.success(`Picha/Faili limepokelewa: ${file.name}`);
      };
      reader.readAsDataURL(file);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/mp3' });
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64Data = (reader.result as string).split(',')[1];
          setAttachedFile({
            data: base64Data,
            type: 'audio/mp3',
            name: `Voice_Note_${Date.now()}.mp3`
          });
          toast.success("Ujumbe wa sauti umerekodiwa kikamilifu!");
        };
        reader.readAsDataURL(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast.info("OP-AI anasikiliza... Ongea sasa.");
    } catch (err) {
      console.error(err);
      toast.error("Hujaruhusu matumizi ya Maikrofoni!");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const toggleVoiceNote = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !attachedFile) return;

    let userText = input;
    if (!userText && attachedFile) {
      userText = attachedFile.type.startsWith('audio/') 
        ? `🎙️ Alituma ujumbe wa sauti (${attachedFile.name})`
        : `🖼️ Alituma faili/picha (${attachedFile.name})`;
    }

    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    
    const currentFile = attachedFile;
    setInput('');
    setAttachedFile(null);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userText, 
          fileData: currentFile?.data || null, 
          mimeType: currentFile?.type || null 
        }),
      });

      const data = await response.json();
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'ai', text: data.text || "Samahani, nimeshindwa kuchambua data hiyo kwa sasa." }]);
    } catch (err) {
      setIsTyping(false);
      toast.error("Imeshindwa kuunganisha na OP-AI Server!");
    }
  };

  return (
    // Adjusted general positioning for better mobile reachability
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] font-['Poppins',sans-serif] selection:bg-green-500/30">
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.85, rotateX: -15 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 50, scale: 0.85, rotateX: -15 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{ transformOrigin: "bottom right", perspective: 1200 }}
            // Responsive width calc ensures it never overflows narrow devices
            className="w-[calc(100vw-32px)] xs:w-[380px] sm:w-[430px] h-[550px] sm:h-[600px] max-h-[calc(100vh-100px)] bg-[#020a05]/98 border border-white/10 backdrop-blur-3xl rounded-[2rem] sm:rounded-[2.8rem] shadow-[0_40px_90px_-15px_rgba(0,0,0,0.98)] flex flex-col overflow-hidden mb-4 sm:mb-5"
          >
            {/* HEADER - RESPONSIVE PADDING */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
              className="relative p-4 sm:p-6 border-b border-white/5 bg-gradient-to-b from-green-500/10 to-transparent backdrop-blur-md flex-none"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <motion.div 
                    initial={{ scale: 0.5, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.25, type: "spring" }}
                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl border border-green-500/40 flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.4)] bg-green-500/10 text-green-400 shrink-0"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6M12 3v2M5 9a3 3 0 013-3h8a3 3 0 013 3v7a3 3 0 01-3 3H8a3 3 0 01-3-3V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 11h.01M14 11h.01" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12H2m20 0h-2M9 15h6" />
                    </svg>
                  </motion.div>
                  <div>
                    <h3 className="text-white font-bold text-xs sm:text-sm tracking-tight truncate max-w-[160px] xs:max-w-none">OpenClass AI Assistant</h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-[9px] sm:text-[10px] text-green-400 font-bold uppercase tracking-widest">All Languages</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 sm:gap-1">
                  <button 
                    onClick={handleClearChat}
                    title="Clear Chat"
                    className="text-gray-400 hover:text-red-400 p-1.5 sm:p-2 hover:bg-white/5 rounded-xl transition-all cursor-pointer"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>

                  <button 
                    onClick={() => setIsOpen(false)} 
                    className="text-gray-400 hover:text-white p-1.5 sm:p-2 hover:bg-white/5 rounded-xl transition-all cursor-pointer"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>

            {/* CHAT AREA - OPTIMIZED SCROLLING PADDING FOR PHONE SCREENS */}
            <motion.div layout className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4 scrollbar-none bg-[#020804]/50">
              <AnimatePresence initial={false}>
                {messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  return (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, y: 25, scale: 0.92 }} 
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ type: "spring", stiffness: 350, damping: 26 }}
                      className={`flex items-end gap-2 sm:gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      {/* Left Avatar for AI */}
                      {!isUser && (
                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 flex-none mb-1">
                          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6M12 3v2M5 9a3 3 0 013-3h8a3 3 0 013 3v7a3 3 0 01-3 3H8a3 3 0 01-3-3V9zM10 11h.01M14 11h.01M9 15h6" />
                          </svg>
                        </div>
                      )}

                      {/* WhatsApp Conversations Bubbles Style */}
                      <div className={`max-w-[82%] sm:max-w-[78%] px-4 py-2.5 sm:px-5 sm:py-3.5 text-xs sm:text-sm leading-relaxed shadow-md whitespace-pre-wrap ${
                        isUser 
                          ? 'bg-gradient-to-br from-green-500 to-green-600 text-gray-950 font-semibold rounded-[1.1rem] sm:rounded-[1.3rem] rounded-br-none shadow-[0_4px_15px_-3px_rgba(34,197,94,0.3)]' 
                          : 'bg-white/[0.04] border border-white/5 text-gray-200 rounded-[1.1rem] sm:rounded-[1.3rem] rounded-tl-none backdrop-blur-md'
                      }`}>
                        {msg.text}
                      </div>

                      {/* Right Avatar for User */}
                      {isUser && (
                        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-green-500 text-gray-950 flex items-center justify-center font-bold text-[10px] sm:text-xs flex-none mb-1 shadow-sm">
                          U
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* TYPING INDICATOR */}
              {isTyping && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  className="flex items-end gap-2 sm:gap-3.5 justify-start"
                >
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 flex-none mb-1">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6M12 3v2M5 9a3 3 0 013-3h8a3 3 0 013 3v7a3 3 0 01-3 3H8a3 3 0 01-3-3V9zM10 11h.01M14 11h.01M9 15h6" />
                    </svg>
                  </div>
                  <div className="bg-white/[0.03] border border-white/5 px-4 py-4 sm:px-5 sm:py-5 rounded-[1.1rem] sm:rounded-[1.3rem] rounded-tl-none flex items-center gap-1.5 backdrop-blur-md">
                    {[0, 1, 2].map((i) => (
                      <motion.span 
                        key={i}
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
                        className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]" 
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </motion.div>

            {/* ATTACHMENT PREVIEW */}
            <AnimatePresence>
              {attachedFile && (
                <motion.div 
                  initial={{ height: 0, opacity: 0, y: 10 }}
                  animate={{ height: "auto", opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: 10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="px-4 sm:px-6 py-2.5 bg-green-500/10 flex justify-between items-center border-t border-white/5 flex-none overflow-hidden"
                >
                  <span className="text-[10px] text-green-400 font-bold truncate max-w-[180px] sm:max-w-[220px] flex items-center gap-1.5">
                    {attachedFile.type.startsWith('audio/') ? '🎙️ Voice Note Imerekodiwa' : `📎 ${attachedFile.name}`}
                  </span>
                  <button onClick={() => setAttachedFile(null)} className="text-red-400 text-xs font-bold hover:underline cursor-pointer transition-all">Cancel</button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* INPUT AREA - COMPACT ADJUSTMENT ON MOBILE */}
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              onSubmit={handleSendMessage} 
              className="p-4 sm:p-6 bg-[#030e06]/90 border-t border-white/5 flex-none"
            >
              <div className="flex items-center gap-2 sm:gap-3 bg-white/[0.04] border border-white/10 rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 focus-within:border-green-500/50 focus-within:bg-white/[0.06] transition-all shadow-inner">
                
                <input type="file" ref={fileInputRef} onChange={handleFileChange} hidden accept="image/*,.pdf,.doc,.txt" />
                <motion.button 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                  type="button" 
                  onClick={() => fileInputRef.current?.click()} 
                  className="text-gray-400 hover:text-green-500 transition-colors cursor-pointer shrink-0"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 4.5v15m7.5-7.5h-15" /></svg>
                </motion.button>

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isRecording}
                  placeholder={isRecording ? "Inarekodi sauti..." : "Ask, upload..."}
                  className="flex-1 bg-transparent border-none py-1.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none disabled:opacity-50 min-w-0"
                />

                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  type="button" 
                  onClick={toggleVoiceNote}
                  className={`${isRecording ? 'text-red-500 animate-pulse bg-red-500/10 p-0.5 rounded-md' : 'text-gray-400 hover:text-green-500'} transition-all cursor-pointer shrink-0`}
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.1, x: 2 }} 
                  whileTap={{ scale: 0.9 }}
                  type="submit" 
                  className="text-green-500 cursor-pointer shrink-0"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                </motion.button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING ACTION BUTTON - SIZE CONTINUITY */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08, boxShadow: "0 0 35px rgba(34, 197, 94, 0.45)" }}
        whileTap={{ scale: 0.92 }}
        className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500 rounded-full shadow-2xl flex items-center justify-center text-gray-950 transition-all cursor-pointer float-right border border-green-400/30"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="person-icon"
              initial={{ rotate: -180, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 180, scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </motion.div>
          ) : (
            <motion.div
              key="chatbot-logo"
              initial={{ rotate: 180, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -180, scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <svg className="w-5 h-5 sm:w-7 sm:h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6M12 3v2M5 9a3 3 0 013-3h8a3 3 0 013 3v7a3 3 0 01-3 3H8a3 3 0 01-3-3V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 11h.01M14 11h.01" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 12H2m20 0h-2M9 15h6" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}