import React from 'react';
import { useTranslations } from 'next-intl';
import DecorativeDivider from './DecorativeDivider';

export default function AboutMadinetMasr() {
  const t = useTranslations('About');

  return (
    <section className="w-full bg-white py-24 px-6 md:px-12 lg:px-24 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-16 lg:gap-24">

        {/* 
          RIGHT SIDE (Image)
          Visible only on mobile.
        */}

        {/* 
          LEFT SIDE (Text Content)
        */}
        <div className="w-full flex justify-center">
          <div className="max-w-3xl w-full flex flex-col space-y-10">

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
            <div className="text-center space-y-6 text-gray-800 text-lg md:text-xl leading-loose">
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
