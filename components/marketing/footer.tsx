import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  {
    title: "Platform",
    links: [
      { name: "Courses", href: "/courses" },
      { name: "Instructors", href: "/instructors" },
      { name: "Certifications", href: "/certifications" },
      { name: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About us", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Partners", href: "/partners" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Documentation", href: "/docs" },
      { name: "Community", href: "/forum" },
      { name: "Support Hub", href: "/support" },
      { name: "Security", href: "/security" },
    ],
  },
];

const socials = [
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/5 bg-[#04130a]">
      
      {/* BACKGROUND GLOW WITH LIQUID DRIFT MOTION */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div 
          className="absolute left-1/2 top-0 h-[400px] w-[650px] rounded-full bg-green-500/10 blur-[130px]" 
          style={{
            animation: 'pulse 12s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            transform: 'translateX(-50%)'
          }}
        />
        <div className="absolute -right-20 bottom-0 h-[250px] w-[250px] rounded-full bg-green-400/[0.01] blur-[90px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 pb-16 border-b border-white/5">
          
          {/* BRAND & NEWSLETTER */}
          <div className="flex flex-col justify-between space-y-10">
            <div>
              <div className="flex items-center transition-transform duration-300 hover:scale-[1.01]">
                <Image
                  src="/logos/open-class.png"
                  alt="OpenClass Logo"
                  width={260}
                  height={50}
                  className="object-contain"
                />
              </div>

              <p className="mt-3 text-base leading-relaxed text-zinc-400 max-w-md">
                Empowering the future of education through immersive digital learning, 
                intelligent tutoring, and globally accessible knowledge systems.
              </p>
            </div><br></br>

            {/* NEWSLETTER */}
            <div>
              <p className="text-xs font-bold text-white mb-6 uppercase tracking-[0.15em]">Subscribe to our newsletter</p>
              <div className="flex max-w-md p-1 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md focus-within:border-green-500/30 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-within:shadow-[0_0_30px_rgba(34,197,94,0.04)]">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500"
                />
                <button className="bg-green-500 hover:bg-green-400 text-gray-950 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 ease-out cursor-pointer hover:scale-[1.03] active:scale-[0.97] hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                  Join
                </button>
              </div>
              <p className="mt-2 text-xs text-zinc-500">No spam. Unsubscribe at any time.</p>
            </div>
          </div>

          {/* MENU LINKS WITH iOS 26 LENSED WATER WAVE EFFECT */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 lg:pt-2">
            {footerLinks.map((group) => (
              <div key={group.title} className="flex flex-col">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  {group.title}
                </h3>
                <ul className="mt-5 flex flex-col gap-4">
                  {group.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="group relative inline-flex items-center rounded-xl px-3 py-1.5 text-sm text-zinc-400 font-medium transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-green-400 hover:scale-105 active:scale-98"
                      >
                        {/* iOS FLUID WATER REACTION OVERLAY */}
                        <span className="absolute inset-0 -z-10 scale-75 rounded-xl bg-gradient-to-tr from-green-500/[0.03] via-white/[0.02] to-transparent opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:opacity-100 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),0_10px_20px_rgba(0,0,0,0.2)] backdrop-blur-[6px] border border-white/0 group-hover:border-white/5" />
                        
                        {/* THE TEXT */}
                        <span className="relative z-10">{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        <div className="mt-10 flex flex-col gap-8">
          
          {/* LINE 1: SOCIALS & LEGAL LINKS */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            
            {/* Social Icons (iOS Glass Scale Effect) */}
            <div className="flex items-center gap-5 text-zinc-500">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-2.5 rounded-xl bg-transparent transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-green-400 hover:scale-125 active:scale-95"
                  aria-label={social.name}
                >
                  {/* GLASS DISK */}
                  <span className="absolute inset-0 -z-10 scale-50 rounded-xl bg-white/[0.02] opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 border border-white/5 backdrop-blur-sm shadow-[0_4px_12px_rgba(0,0,0,0.3)]" />
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Privacy / Terms / Cookies WITH INTUITIVE LENSED ZOOM */}
            <div className="flex items-center gap-6 text-xs text-zinc-500">
              <Link href="/privacy" className="group relative px-2 py-1 transition-all duration-300 ease-out hover:text-zinc-300 hover:scale-105">
                <span className="absolute bottom-0 left-1/2 h-[1px] w-0 -translate-x-1/2 bg-green-500/40 opacity-0 transition-all duration-300 group-hover:w-full group-hover:opacity-100" />
                Privacy Policy
              </Link>
              <Link href="/terms" className="group relative px-2 py-1 transition-all duration-300 ease-out hover:text-zinc-300 hover:scale-105">
                <span className="absolute bottom-0 left-1/2 h-[1px] w-0 -translate-x-1/2 bg-green-500/40 opacity-0 transition-all duration-300 group-hover:w-full group-hover:opacity-100" />
                Terms of Service
              </Link>
              <Link href="/cookies" className="group relative px-2 py-1 transition-all duration-300 ease-out hover:text-zinc-300 hover:scale-105">
                <span className="absolute bottom-0 left-1/2 h-[1px] w-0 -translate-x-1/2 bg-green-500/40 opacity-0 transition-all duration-300 group-hover:w-full group-hover:opacity-100" />
                Cookies
              </Link>
            </div>

          </div>

          {/* LINE 2: FULLY CENTERED COPYRIGHT */}
          <div className="border-t border-white/[0.03] pt-6 flex flex-col items-center justify-center text-center gap-1.5">
            <p className="text-xs text-zinc-500 tracking-wide">
              © {new Date().getFullYear()} OpenClass Africa. All rights reserved.
            </p>
            <p className="text-xs text-zinc-400">
              Designed & Developed by <span className="text-zinc-300 font-semibold hover:text-green-400 hover:drop-shadow-[0_0_6px_rgba(74,222,128,0.5)] transition-all duration-300 cursor-pointer">Mrisho Juma</span>
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}