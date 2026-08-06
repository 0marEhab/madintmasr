'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { submitForm } from '../actions/submitForm';

export default function FooterContactForm() {
  const t = useTranslations('Form');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      countryCode: formData.get('countryCode') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      compound: formData.get('compound') as string,
    };

    const result = await submitForm(data);
    
    setLoading(false);
    if (result.success) {
      setSuccess(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSuccess(false), 5000);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="w-full max-w-lg px-6">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        
        <input 
          type="text" 
          name="name"
          required
          placeholder={t('fullName')} 
          className="w-full h-12 px-6 rounded-full text-sm md:text-base text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
        />

        <div className="flex flex-row gap-3 md:gap-4">
          <input 
            type="text" 
            name="countryCode"
            required
            placeholder={t('countryCode')} 
            className="w-24 md:w-32 h-12 px-4 rounded-full text-sm md:text-base text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow text-center"
          />
          <input 
            type="tel" 
            name="phone"
            required
            placeholder={t('phone')} 
            className="flex-1 h-12 px-6 rounded-full text-sm md:text-base text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
          />
        </div>

        <input 
          type="email" 
          name="email"
            required
          placeholder={t('email')} 
          className="w-full h-12 px-6 rounded-full text-sm md:text-base text-black bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
        />

        <select 
          name="compound"
            required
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
          <option value="talala">{t('talala')}</option>
          <option value="elm-tree-park">{t('elmTreePark')}</option>
          <option value="the-butterfly">{t('theButterfly')}</option>
        </select>

        {success && <p className="text-green-500 text-sm font-semibold mt-1">Successfully submitted!</p>}
        {error && <p className="text-red-500 text-sm font-semibold mt-1">{error}</p>}

        <button 
          type="submit" 
          disabled={loading}
          className="w-full md:w-32 h-12 mt-2 md:mt-4 bg-white text-black text-sm md:text-base font-bold rounded-full hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-50"
        >
          {loading ? '...' : t('submit')}
        </button>
        
      </form>
    </div>
  );
}
