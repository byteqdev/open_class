"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InstructorCheckout() {
  const router = useRouter();
  const [paying, setPaying] = useState(false);
  const [success, setSuccess] = useState(false);
  const [billing, setBilling] = useState({ country: "", city: "", address: "", phone: "" });

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaying(true);

    // TODO: Hapa Backend itageuza profile role kuwa 'instructor', itatengeneza subscription ya siku 30
    setTimeout(() => {
      setPaying(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#04130a] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center bg-white/[0.02] border border-white/10 p-8 rounded-[32px] backdrop-blur-md">
          <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">✓</div>
          <h3 className="text-xl font-black text-white">Payment Received!</h3>
          
          {/* Notification Alert in English requested by user */}
          <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl my-6 text-left text-xs leading-relaxed text-zinc-300">
            <p className="font-bold text-green-400 mb-1">System Notification:</p>
            "Your instructor account has been fully activated. Your monthly premium billing cycle is now verified, granting you instant authorization to construct courses, access lecture streaming tools, and launch your instructor portal. Welcome aboard!"
          </div>

          <button 
            onClick={() => router.push("/dashboard")}
            className="w-full bg-green-500 text-gray-950 font-black py-4 rounded-xl text-xs uppercase tracking-widest hover:bg-green-400 transition"
          >
            Launch Instructor Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#04130a] text-white flex items-center justify-center py-16 px-4">
      <form onSubmit={handlePaymentSubmit} className="w-full max-w-xl bg-white/[0.02] border border-white/10 backdrop-blur-md rounded-[32px] p-8 sm:p-10 shadow-2xl">
        <div className="mb-8">
          <span className="text-xs font-bold text-green-500 uppercase tracking-widest">Step 3 of 3 — Settlement</span>
          <h2 className="text-2xl font-black mt-2">Billing & Gateway</h2>
        </div>

        <div className="space-y-5 mb-8">
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500">Billing Address</h3>
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text" placeholder="Country" required 
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-green-500/50" 
              onChange={(e) => setBilling({...billing, country: e.target.value})}
            />
            <input 
              type="text" placeholder="City" required 
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-green-500/50" 
              onChange={(e) => setBilling({...billing, city: e.target.value})}
            />
          </div>
          <input 
            type="text" placeholder="Street Address" required 
            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-green-500/50" 
            onChange={(e) => setBilling({...billing, address: e.target.value})}
          />
          
          <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 pt-3">Payment Provider</h3>
          <input 
            type="tel" placeholder="Mobile Money Number (e.g. 07XXXXXXXX)" required 
            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-green-500/50" 
            onChange={(e) => setBilling({...billing, phone: e.target.value})}
          />
        </div>

        <button 
          type="submit" disabled={paying}
          className="w-full bg-green-500 hover:bg-green-400 text-gray-950 font-black py-4 rounded-xl text-xs uppercase tracking-widest transition duration-300 disabled:opacity-50"
        >
          {paying ? "Authorizing Billing..." : "Pay 15,000 TZS Now"}
        </button>
      </form>
    </div>
  );
}