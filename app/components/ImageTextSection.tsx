import React from 'react';
import DecorativeDivider from './DecorativeDivider';
import ActionButtons from './ActionButtons';

interface ImageTextSectionProps {
  title: string;
  imageSrc: string;
  imageAlt?: string;
  reverse?: boolean;
  children: React.ReactNode;
  showButtons?: boolean;
  imageAspectRatio?: string;
}

export default function ImageTextSection({
  title,
  imageSrc,
  imageAlt = '',
  reverse = false,
  children,
  showButtons = true,
  imageAspectRatio = "aspect-video"
}: ImageTextSectionProps) {
  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}>
      {/* Image Side */}
      <div className={`w-full ${reverse ? 'lg:w-5/12' : 'lg:w-1/2'}`}>
        <div className={`w-full ${imageAspectRatio} rounded-3xl overflow-hidden shadow-2xl`}>
          <img 
            src={imageSrc} 
            alt={imageAlt} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Text Side */}
      <div className={`w-full ${reverse ? 'lg:w-7/12' : 'lg:w-1/2'} flex flex-col items-center lg:items-start text-center lg:text-start space-y-6`}>
        <div className="space-y-4 flex flex-col items-center lg:items-start w-full">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-wide">
            {title}
          </h2>
          <div className="flex justify-center lg:justify-start w-full">
            <DecorativeDivider />
          </div>
        </div>
        
        <div className="w-full text-gray-300 text-base lg:text-lg leading-relaxed">
          {children}
        </div>

        {/* Action Buttons */}
        {showButtons && <ActionButtons />}
      </div>
    </div>
  );
}
