import React from 'react';
import { useTranslations } from 'next-intl';

export default function RegistrationSection() {
  const tForm = useTranslations('Form');
  const tFooter = useTranslations('Footer'); // Has "Data Registration"
  
  const inputBaseClasses = "h-12 px-6 rounded-full text-sm md:text-base text-gray-900 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-shadow";

  return (
    <section 
      // Using a gradient to mimic the smooth dark red background in the image
      className="w-full py-20 bg-gradient-to-r from-red-600 via-[#991b1b] to-[#450a0a]" 
    >
      <div className="max-w-2xl mx-auto px-6">
        
        {/* Title & Divider */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {tFooter('dataRegistration')}
          </h2>
          <div className="w-32 h-px bg-white mx-auto"></div>
        </div>

        {/* Form Container */}
        <form className="flex flex-col gap-4 md:gap-6">
          
          {/* Full Name */}
          <input 
            type="text" 
            placeholder={tForm('fullName')} 
            className={`w-full ${inputBaseClasses}`}
          />

          {/* Row: Country Code & Phone */}
          <div className="flex flex-row gap-3 md:gap-4">
            <input 
              type="text" 
              placeholder={tForm('countryCode')} 
              className={`w-24 md:w-32 ${inputBaseClasses}`}
            />
            <input 
              type="tel" 
              placeholder={tForm('phone')} 
              className={`flex-1 ${inputBaseClasses}`}
            />
          </div>

          {/* Email */}
          <input 
            type="email" 
            placeholder={tForm('email')} 
            className={`w-full ${inputBaseClasses}`}
          />

          {/* Compound Dropdown (Select) */}
          <select 
            className={`w-full md:w-1/2 appearance-none cursor-pointer ${inputBaseClasses} text-gray-500`}
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
              backgroundPosition: 'left 1.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.2em 1.2em',
            }}
            defaultValue=""
          >
            <option value="" disabled hidden>{tForm('compound')}</option>
            <option value="taj-city" className="text-gray-900">{tForm('tajCity')}</option>
            <option value="sarai" className="text-gray-900">{tForm('sarai')}</option>
          </select>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full md:w-32 h-12 mt-2 md:mt-4 bg-white text-gray-900 text-sm md:text-base font-bold rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            {tForm('submit')}
          </button>
          
        </form>
      </div>
    </section>
  );
}
