import React from 'react';
import ImageTextSection from './ImageTextSection';
import GallerySection from './GallerySection';

export interface ProjectDetailsProps {
  locationTitle: string;
  locationImage: string;
  locationDescription: string;
  locationPoints: string[];
  featuresTitle: string;
  featuresImage: string;
  featuresList: string[];
  galleryImages: string[];
}

export default function ProjectDetails({
  locationTitle,
  locationImage,
  locationDescription,
  locationPoints,
  featuresTitle,
  featuresImage,
  featuresList,
  galleryImages
}: ProjectDetailsProps) {
  return (
    <div className="w-full bg-black text-white font-sans py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-8 space-y-32">
        
        {/* =========================================
            SECTION 1: Location (Image Right, Text Left) 
            ========================================= */}
        <ImageTextSection
          title={locationTitle}
          imageSrc={locationImage} 
          imageAlt={locationTitle}
        >
          <div className="space-y-4 text-center lg:text-start">
            <p>{locationDescription}</p>
            <ul className="list-disc ms-5 space-y-2 text-gray-400 text-start">
              {locationPoints.map((point, idx) => (
                <li key={idx} className="pl-2 rtl:pl-0 rtl:pr-2">{point}</li>
              ))}
            </ul>
          </div>
        </ImageTextSection>

        {/* =========================================
            SECTION 2: Features (Text Right, Image Left) 
            ========================================= */}
        <ImageTextSection
          title={featuresTitle}
          imageSrc={featuresImage} 
          imageAlt={featuresTitle}
          reverse={true}
          imageAspectRatio="aspect-[4/5]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 w-full text-gray-300 text-lg text-start">
            {featuresList.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="w-2 h-2 bg-red-600 rounded-full mt-2.5 flex-shrink-0"></span>
                <span className="flex-1">{feature}</span>
              </div>
            ))}
          </div>
        </ImageTextSection>

        {/* =========================================
            SECTION 3: Image Gallery / Carousel 
            ========================================= */}
        <GallerySection images={galleryImages} />
      </div>
    </div>
  );
}
