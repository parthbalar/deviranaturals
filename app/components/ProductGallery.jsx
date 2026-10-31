'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ProductGallery({ images, productName }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-[4/5] bg-[#F9F9F9] flex items-center justify-center text-gray-400 font-light">
        No Image Available
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Main Large Image */}
      <div className="relative aspect-[4/5] bg-[#F9F9F9] overflow-hidden">
        <Image 
          src={images[selectedIndex]} 
          alt={`${productName} - Main View`} 
          fill 
          className="object-cover transition-opacity duration-500 ease-in-out"
          priority 
        />
      </div>

      {/* Small Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {images.map((imgUrl, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`relative w-20 h-24 lg:w-24 lg:h-32 flex-shrink-0 bg-[#F9F9F9] transition-all duration-300 ease-in-out overflow-hidden ${
                selectedIndex === index 
                  ? 'ring-1 ring-black opacity-100' 
                  : 'opacity-50 hover:opacity-100'
              }`}
            >
              <Image 
                src={imgUrl} 
                alt={`${productName} - Thumbnail ${index + 1}`} 
                fill 
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}