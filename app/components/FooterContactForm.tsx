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
          className="w-full h-10 px-5 rounded-full text-sm text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
        />

        {/* Phone Number */}
        <input 
          type="tel" 
          placeholder={t('phone')} 
          className="w-full h-10 px-5 rounded-full text-sm text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
        />

        {/* Row: Country Code & Email */}
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder={t('countryCode')} 
            className="w-24 md:w-28 h-10 px-4 rounded-full text-sm text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow text-center"
          />
          <input 
            type="email" 
            placeholder={t('email')} 
            className="flex-1 h-10 px-5 rounded-full text-sm text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
          />
        </div>

        {/* Compound Dropdown (Select) */}
        <div className="flex justify-start">
          <select 
            className="w-28 md:w-32 h-10 px-4 rounded-full text-sm text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%234b5563'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
              backgroundPosition: 'left 0.75rem center', // This might need RTL specific positioning but left looks okay for now
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1em 1em',
            }}
            defaultValue=""
          >
            <option value="" disabled hidden>{t('compound')}</option>
            <option value="taj-city">{t('tajCity')}</option>
            <option value="sarai">{t('sarai')}</option>
          </select>
        </div>

        {/* Submit Button */}
        <div className="flex justify-start mt-2">
          <button 
            type="submit" 
            className="w-24 h-9 bg-white text-black text-sm font-bold rounded-full hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            {t('submit')}
          </button>
        </div>
        
      </form>
    </div>
  );
}
