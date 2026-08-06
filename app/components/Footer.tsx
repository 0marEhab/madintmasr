import React from 'react';
import { useTranslations } from 'next-intl';
import DarkDecorativeDivider from './DarkDecorativeDivider';
import FooterContactForm from './FooterContactForm';
import FloatingActionButtons from './FloatingActionButtons';

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="relative min-h-screen bg-black text-white font-sans py-20 flex flex-col items-center">

      {/* 
        TOP SECTION: Headings & Divider 
      */}
      <div className="text-center px-4 w-full">
        <h2 className="text-2xl md:text-3xl font-bold tracking-wide">
          {t('salesInquiry')}
        </h2>

        <DarkDecorativeDivider />

        <h3 className="text-xl md:text-2xl font-bold mb-10">
          {t('dataRegistration')}
        </h3>
      </div>

      {/* 
        FORM SECTION 
      */}
      <FooterContactForm />

      {/* 
        CONTACT DETAILS SECTION 
      */}
      <div className="mt-20 flex flex-col items-center text-center">
        <p className="text-lg font-bold mb-5">{t('contactDetails')}</p>
        <a
          href="tel:+201206016520"
          dir="ltr"
          className="px-6 py-2 border border-gray-400 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-colors duration-300"
        >
          +20 12 06016520
        </a>
      </div>

      {/* 
        FOOTER LOGO & COPYRIGHT 
      */}
      <div className="mt-32 flex flex-col items-center">
        {/* Madinet Masr Brand Assembly */}
        <div className="flex flex-col items-center">
          <img src="whitelogo.webp" className='w-64' alt="" />
        </div>

        <p className="text-sm text-gray-400 font-sans mt-12 text-center px-4 max-w-2xl font-bold">
          {t('disclaimer')}
        </p>

        <p className="text-xs text-gray-500 font-sans mt-4" dir="ltr">
          {t('rights')}
        </p>
      </div>

      {/* 
        FLOATING ACTION BUTTONS 
      */}
      <FloatingActionButtons />
    </footer>
  );
}
