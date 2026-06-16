'use client';

import React, { useEffect, useState } from 'react';

export default function LanguageDropdown() {
  const [currentLang, setCurrentLang] = useState('en');

  useEffect(() => {
    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);

      (window as any).googleTranslateElementInit = () => {
        new (window as any).google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'sw,en',
            autoDisplay: false,
          },
          'hidden_google_element'
        );
      };
    }

    const checkCookie = () => {
      const match = document.cookie.match(/(^| )googtrans=([^;]+)/);
      if (match && match[2]) {
        const lang = match[2].split('/').pop();
        if (lang) setCurrentLang(lang);
      }
    };
    checkCookie();
  }, []);

  const changeLanguage = (langCode: string) => {
    setCurrentLang(langCode);
    
    document.cookie = `googtrans=/en/${langCode}; path=/;`;
    document.cookie = `googtrans=/en/${langCode}; path=/; domain=${window.location.hostname};`;
    
    if (langCode === 'en') {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${window.location.hostname};`;
    }

    window.location.reload();
  };

  return (
    <>
      <div id="hidden_google_element" style={{ display: 'none', visibility: 'hidden' }} />

      <div className="inline-flex items-center gap-1.5 bg-white/[0.03] border border-white/10 px-3 py-1.5 rounded-xl shadow-md">
        <svg 
          className="w-3.5 h-3.5 text-green-400 shrink-0" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth="2.5" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
        </svg>
        
        <select
          value={currentLang}
          onChange={(e) => changeLanguage(e.target.value)}
          className="bg-transparent text-xs font-semibold text-zinc-300 outline-none cursor-pointer pr-1 hover:text-white transition-colors"
        >
          <option value="en" className="bg-[#04130a] text-white font-medium">English</option>
          <option value="sw" className="bg-[#04130a] text-white font-medium">Kiswahili</option>
        </select>
      </div>
    </>
  );
}