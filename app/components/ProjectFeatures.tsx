import React from 'react';

type FeatureType = 'downpayment' | 'area' | 'installments' | 'villa';

export interface ProjectFeaturesProps {
  title: string;
  features: {
    type: FeatureType;
    text: string;
  }[];
}

const getFeatureIcon = (type: FeatureType) => {
  switch (type) {
    case 'downpayment':
      return (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0120.25 6v12A2.25 2.25 0 0118 20.25H6A2.25 2.25 0 013.75 18V6A2.25 2.25 0 016 3.75h1.5m9 0h-9" />
        </svg>
      );
    case 'area':
      return (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        </svg>
      );
    case 'installments':
      return (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case 'villa':
      return (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6.75h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
        </svg>
      );
    default:
      return null;
  }
};

export default function ProjectFeatures({ title, features }: ProjectFeaturesProps) {
  return (
    <section className="py-16 bg-white px-4 md:px-12 lg:px-24 w-full font-sans" dir="rtl">
      {/* Main Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
        {title}
      </h2>

      {/* Features Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-5xl mx-auto">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center gap-4">
            <div className="text-red-600">
              {getFeatureIcon(feature.type)}
            </div>
            <p className="text-lg font-semibold text-gray-900" dir={feature.type === 'villa' ? 'ltr' : 'rtl'}>
              {feature.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
