"use client";

import { useRouter } from "next/navigation";

export default function InstructorCart() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#04130a] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/[0.02] border border-white/10 backdrop-blur-md rounded-[32px] p-8 shadow-2xl">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-green-500 uppercase tracking-widest">Step 2 of 3 — Review Membership</span>
          <h2 className="text-2xl font-black mt-2">Review Your Order</h2>
        </div>

        <div className="border border-white/5 bg-white/[0.01] rounded-2xl p-5 mb-8 flex justify-between items-center">
          <div>
            <h4 className="font-bold text-sm text-white">Instructor Premium Access</h4>
            <p className="text-xs text-zinc-400 mt-1">Monthly recurring subscription</p>
          </div>
          <span className="font-black text-green-400 text-base">15,000 TZS</span>
        </div>

        <div className="space-y-3 mb-8">
          <div className="flex justify-between text-xs text-zinc-400">
            <span>Membership Subtotal</span>
            <span>15,000 TZS</span>
          </div>
          <div className="flex justify-between text-xs text-zinc-400">
            <span>Platform Tax / VAT</span>
            <span>0 TZS</span>
          </div>
          <div className="border-t border-white/5 pt-3 flex justify-between text-sm font-bold text-white">
            <span>Grand Total</span>
            <span className="text-green-500 font-black">15,000 TZS</span>
          </div>
        </div>

        <button 
          onClick={() => router.push("/instructor/checkout")}
          className="w-full text-center bg-green-500 hover:bg-green-400 text-gray-950 font-black py-4 rounded-xl text-xs uppercase tracking-widest transition duration-300"
        >
          Proceed to Secure Checkout
        </button>
      </div>
    </div>
  );
}