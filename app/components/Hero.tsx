import React from 'react';
import FloatingActionButtons from './FloatingActionButtons';

export default function Hero() {
  return (
    <section className="relative w-full h-[60vh] md:h-[calc(100vh-76px)] overflow-hidden bg-gray-200">
      {/* Background Image - Replace with your actual hero image/video */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage: "url('/main.jpg')" }}
      >
        {/* Optional: Add a subtle overlay if text needs to be readable over the image later */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Floating Action Buttons */}
      <FloatingActionButtons />
    </section>
  );
}
