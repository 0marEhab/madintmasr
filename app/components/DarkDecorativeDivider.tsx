import React from 'react';

export default function DarkDecorativeDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-8">
      <div className="w-24 md:w-32 h-px bg-gray-500"></div>
      <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-red-600"></div>
      <div className="w-24 md:w-32 h-px bg-gray-500"></div>
    </div>
  );
}
