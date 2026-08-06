'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Navbar() {
  const t = useTranslations('Navbar');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detect scroll to dynamically style the navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLanguage = () => {
    const nextLocale = locale === 'ar' ? 'en' : 'ar';
    // Replace the current locale in the path with the new locale
    // Assumes localePrefix: 'always' is set in middleware
    const newPath = pathname.replace(`/${locale}`, `/${nextLocale}`);
    router.replace(newPath);
  };

  return (
    <nav 
      // Using fixed positioning so it overlays smoothly when scrolling down
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-in-out ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
          : 'bg-white py-5 shadow-sm'
      }`}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center">
          <Link href={`/${locale}`} className="flex-shrink-0 relative group">
            <img 
              src="/logo.webp" 
              className={`transition-all duration-300 group-hover:scale-105 ${
                isScrolled ? 'w-24 md:w-28' : 'w-28 md:w-32'
              }`} 
              alt="Madinet Masr Logo" 
            />
          </Link>
        </div>

        {/* DESKTOP LINKS */}
        <div className="hidden lg:flex items-center gap-8">
          
          <Link href={`/${locale}#taj-city`} className="relative font-bold text-gray-800 transition-colors hover:text-red-600 group text-sm uppercase tracking-wider">
            {t('tajCity')}
            <span className="absolute -bottom-1.5 right-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link href={`/${locale}#sarai`} className="relative font-medium text-gray-400 transition-colors hover:text-red-600 group text-sm uppercase tracking-wider">
            {t('sarai')}
            <span className="absolute -bottom-1.5 right-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link href={`/${locale}#the-butterfly`} className="relative font-bold text-gray-800 transition-colors hover:text-red-600 group text-sm uppercase tracking-wider">
            {t('theButterfly')}
            <span className="absolute -bottom-1.5 right-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link href={`/${locale}#talala`} className="relative font-bold text-gray-800 transition-colors hover:text-red-600 group text-sm uppercase tracking-wider">
            {t('talala')}
            <span className="absolute -bottom-1.5 right-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          <Link href={`/${locale}#about`} className="relative font-bold text-gray-800 transition-colors hover:text-red-600 group text-sm uppercase tracking-wider">
            {t('aboutUs')}
            <span className="absolute -bottom-1.5 right-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          
          {/* Vertical Divider */}
          <div className="w-px h-5 bg-gray-300 mx-1"></div>

          {/* Language Switcher */}
          <button 
            onClick={switchLanguage}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200"
          >
            <span className="text-sm font-semibold text-gray-800" dir="ltr">{t('language')}</span>
            <span className="text-sm">{t('langIcon')}</span>
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="lg:hidden flex items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-gray-800 hover:text-red-600 transition-colors focus:outline-none"
            aria-label="Toggle Mobile Menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* MOBILE MENU OVERLAY */}
      <div 
        className={`lg:hidden absolute top-full right-0 w-full bg-white border-t border-gray-100 shadow-2xl transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[400px] opacity-100 py-4' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="flex flex-col px-6 space-y-4">
          <Link href={`/${locale}#taj-city`} className="font-bold text-gray-800 hover:text-red-600 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>{t('tajCity')}</Link>
          <Link href={`/${locale}#sarai`} className="font-medium text-gray-400 hover:text-red-600 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>{t('sarai')}</Link>
          <Link href={`/${locale}#the-butterfly`} className="font-bold text-gray-800 hover:text-red-600 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>{t('theButterfly')}</Link>
          <Link href={`/${locale}#talala`} className="font-bold text-gray-800 hover:text-red-600 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>{t('talala')}</Link>
          <Link href={`/${locale}#about`} className="font-bold text-gray-800 hover:text-red-600 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>{t('aboutUs')}</Link>
          
          <div className="h-px bg-gray-200 my-2"></div>
          
          <button 
            onClick={() => { switchLanguage(); setIsMobileMenuOpen(false); }}
            className="flex items-center justify-between w-full p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200"
          >
            <span className="font-bold text-gray-800" dir="ltr">{t('language')}</span>
            <span>{t('langIcon')}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
