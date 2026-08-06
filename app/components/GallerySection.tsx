'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper core styles
import 'swiper/css';

interface GallerySectionProps {
  images: string[];
}

export default function GallerySection({ images }: GallerySectionProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  if (!images || images.length === 0) return null;

  const desktopSlides = Math.min(images.length, 3);

  let displayImages = [...images];
  if (images.length <= 3) {
    displayImages = [...images, ...images, ...images];
  }

  return (
    <section className="w-full bg-black py-12">
      <div className="relative max-w-[95%] mx-auto">

        {/* Previous Button */}
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 p-2 text-white/70 hover:text-white transition-colors bg-black/40 rounded-full hover:bg-black/60"
          aria-label="Previous image"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Swiper Carousel */}
        <Swiper
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          modules={[Navigation]}
          loop={true}
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{
            768: {
              slidesPerView: desktopSlides,
              spaceBetween: 24,
            },
          }}
          className="!pb-2"
        >
          {displayImages.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="w-full aspect-[4/3] md:aspect-[5/4] rounded-3xl overflow-hidden bg-gray-900 relative">
                <Image
                  src={src}
                  alt={`Gallery image ${(index % images.length) + 1}`}
                  fill
                  sizes="(max-width: 768px) 85vw, 32vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Next Button */}
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 p-2 text-white/70 hover:text-white transition-colors bg-black/40 rounded-full hover:bg-black/60"
          aria-label="Next image"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

      </div>
    </section>
  );
}
