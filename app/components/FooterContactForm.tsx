import React from 'react';
import { useTranslations } from 'next-intl';

export default function FooterContactForm() {
  const t = useTranslations('Form');

  return (
    <div className="w-full max-w-lg px-6">
      <form className="flex flex-col gap-4">
        
        {/* Full Name */}
        <input 
          type="text" 
          placeholder={t('fullName')} 
          className="w-full h-12 px-6 rounded-full text-sm md:text-base text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
        />

        {/* Row: Country Code & Phone */}
        <div className="flex flex-row gap-3 md:gap-4">
          <input 
            type="text" 
            placeholder={t('countryCode')} 
            className="w-24 md:w-32 h-12 px-4 rounded-full text-sm md:text-base text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow text-center"
          />
          <input 
            type="tel" 
            placeholder={t('phone')} 
            className="flex-1 h-12 px-6 rounded-full text-sm md:text-base text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
          />
        </div>

        {/* Email */}
        <input 
          type="email" 
          placeholder={t('email')} 
          className="w-full h-12 px-6 rounded-full text-sm md:text-base text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
        />

        {/* Compound Dropdown (Select) */}
        <select 
          className="w-full md:w-1/2 h-12 px-6 rounded-full text-sm md:text-base text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none cursor-pointer"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%234b5563'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundPosition: 'left 1.5rem center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '1.2em 1.2em',
          }}
          defaultValue=""
        >
          <option value="" disabled hidden>{t('compound')}</option>
          <option value="taj-city">{t('tajCity')}</option>
          <option value="sarai">{t('sarai')}</option>
        </select>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="w-full md:w-32 h-12 mt-2 md:mt-4 bg-white text-black text-sm md:text-base font-bold rounded-full hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          {t('submit')}
        </button>
        
      </form>
    </div>
  );
}
