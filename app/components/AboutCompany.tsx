import React from 'react';
import { useTranslations } from 'next-intl';
import DecorativeDivider from './DecorativeDivider';

export default function AboutMadinetMasr() {
  const t = useTranslations('About');

  return (
    <section className="w-full bg-white py-24 px-6 md:px-12 lg:px-24 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 lg:gap-24">

        {/* 
          RIGHT SIDE (Image)
          In an RTL layout, the first element in a flex-row appears on the right.
        */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-start">
          <img
            src="/logo.webp"
            alt="Madinet Masr Logo"
            className="w-full max-w-[28rem] object-contain rounded-lg p-4" 
          />
        </div>

        {/* 
          LEFT SIDE (Text Content)
          Appears on the left in RTL.
        */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <div className="max-w-xl w-full flex flex-col space-y-10">

            {/* Title and Divider (Centered relative to the text block) */}
            <div className="flex flex-col items-center space-y-4">
              <h2
                className="text-3xl md:text-[2.5rem] font-semibold text-gray-900 tracking-wide"
                dir="ltr"
              >
                {t('title')}
              </h2>
              <DecorativeDivider />
            </div>

            {/* Paragraphs */}
            <div className="text-center md:text-start space-y-6 text-gray-800 text-lg md:text-xl leading-loose">
              <p>
                {t('p1')}
              </p>
              <p>
                {t('p2')}
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
