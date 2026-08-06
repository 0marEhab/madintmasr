import React from 'react';
import DecorativeDivider from './DecorativeDivider';

export interface ProjectIntroProps {
  title: string;
  description: string;
  logo: React.ReactNode;
}

export default function ProjectIntro({ title, description, logo }: ProjectIntroProps) {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-12 lg:px-24 flex flex-col items-center justify-center font-sans w-full">
      
      <div className="flex flex-col items-center text-center max-w-3xl">
        {logo ? (
          <div className="mb-6 flex justify-center w-full">{logo}</div>
        ) : (
          <h2 className="text-3xl md:text-4xl font-bold mb-6">{title}</h2>
        )}
        
        <div className="mb-6 w-full flex justify-center">
           <DecorativeDivider />
        </div>
        
        <p className="text-base md:text-lg leading-relaxed text-gray-200">
          {description}
        </p>
      </div>

    </section>
  );
}
