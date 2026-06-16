'use client';

import React from 'react';
import Link from 'next/link';
import FadeUp from "@/components/animations/fade-up";
import { motion } from "framer-motion";

// Plan structures with TZS pricing
const pricingPlans = [
  {
    name: 'Free Tier',
    price: '0',
    description: 'Start learning the fundamentals of modern development at zero cost.',
    features: [
      'Access to all free foundational courses',
      'Community support (Discord & Telegram)',
      'Learn on any device (Mobile & Desktop)',
      'Digital certificates for completed free courses'
    ],
    buttonText: 'Get Started',
    buttonLink: '/register',
    popular: false,
  },
  {
    name: 'Pro Access',
    price: '29,000',
    period: '/month',
    description: 'Unlock every masterclass, premium source code, and real-world project.',
    features: [
      'Full access to all courses (including Next.js Masterclass)',
      'Hands-on practical exercises & source codes',
      '24/7 Live instructor & mentor support',
      'Verified institution-backed certificates',
      'Exclusive community networking groups'
    ],
    buttonText: 'Upgrade to Pro',
    buttonLink: '/login?redirectTo=/pricing',
    popular: true, // Emerald theme glow
  },
  {
    name: 'Lifetime Uhuru',
    price: '199,000',
    period: '/one-time',
    description: 'Pay once, own your future forever. No recurring fees, ever.',
    features: [
      'Everything included in the Pro Access tier',
      'Lifetime ownership of all current and future courses',
      'First-priority placement for regional tech jobs',
      'One-on-One direct mentorship sessions',
      'Permanent membership to OpenClass elite circle'
    ],
    buttonText: 'Get Lifetime Ownership',
    buttonLink: '/login?redirectTo=/pricing',
    popular: false,
  }
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#04130a] text-zinc-100 selection:bg-emerald-500 selection:text-[#04130a] relative overflow-hidden">
      
      {/* Background Glow Ambient Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-emerald-500 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12 sm:py-24 lg:px-8 z-10">
        
        {/* Back to Homepage Button (Top Left Placement) */}
        <div className="mb-8 sm:mb-4 flex justify-start">
          <Link 
            href="/" 
            className="group inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-emerald-400 transition-colors bg-zinc-900/40 hover:bg-zinc-900/80 px-4 py-2 rounded-xl border border-zinc-800/60 shadow-sm"
          >
            <svg 
              className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth="2.5" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Homepage
          </Link>
        </div>
        
        {/* Header Section */}
        <FadeUp>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              PRICING PLANS
            </span>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Invest in Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Tech Skills</span>
            </h1>
            <p className="mt-6 text-base text-zinc-400 leading-relaxed">
              Choose the perfect plan for your career goals. No hidden fees, cancel anytime. Master Next.js, Supabase, and full-stack engineering with localized context.
            </p>
          </div>
        </FadeUp>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 items-stretch">
          {pricingPlans.map((plan, index) => (
            <FadeUp key={index}>
              <motion.div
                whileHover={{ scale: plan.popular ? 1.07 : 1.03, y: -6 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className={`relative flex flex-col h-full justify-between p-8 rounded-3xl border transition-shadow duration-300 ${
                  plan.popular 
                    ? 'bg-gradient-to-b from-zinc-900/90 via-zinc-950/95 to-[#04130a] border-emerald-500 shadow-[0_0_50px_rgba(34,197,94,0.2)] md:scale-105 z-10' 
                    : 'bg-zinc-950/40 border-zinc-800/80 hover:border-zinc-700/80 backdrop-blur-md'
                }`}
              >
                {/* Most Popular Badge */}
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-[#04130a] text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                    Most Popular
                  </span>
                )}

                <div>
                  {/* Plan Title & Bio */}
                  <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-zinc-400 min-h-[32px] line-clamp-2">{plan.description}</p>
                  
                  {/* Price Display (TZS Setup) */}
                  <div className="mt-6 flex items-baseline text-white">
                    <span className="text-sm font-semibold mr-1">TZS</span>
                    <span className="text-4xl font-black tracking-tight">{plan.price}</span>
                    {plan.period && <span className="text-xs font-medium text-zinc-500 ml-1">{plan.period}</span>}
                  </div>

                  <hr className="my-6 border-zinc-800/80" />

                  {/* Features List */}
                  <ul className="space-y-3.5 text-xs text-zinc-300">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3">
                        <svg
                          className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2.5"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to Action Button */}
                <div className="mt-8">
                  <Link
                    href={plan.buttonLink}
                    className={`w-full block text-center py-3 px-4 rounded-xl text-xs font-bold transition-all ${
                      plan.popular
                        ? 'bg-emerald-500 text-[#04130a] hover:brightness-110 shadow-md shadow-emerald-500/20'
                        : 'bg-zinc-900/80 text-zinc-200 hover:bg-zinc-800 border border-zinc-800'
                    }`}
                  >
                    {plan.buttonText}
                  </Link>
                </div>

              </motion.div>
            </FadeUp>
          ))}
        </div>

        {/* Bottom Support Callout */}
        <div className="mt-16 text-center">
          <p className="text-xs text-zinc-500">
            Have custom needs or looking for team/enterprise training? {' '}
            <Link href="/contact" className="text-emerald-400 underline hover:text-emerald-300">
              Contact our support desk
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}