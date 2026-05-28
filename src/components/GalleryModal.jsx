import React, { useState } from 'react';

export default function GalleryModal({ isOpen, images, onClose }) {
  const [index, setIndex] = useState(0);

  const navigate = (step) => {
    setIndex((prev) => (prev + step + images.length) % images.length);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300">
      <div className="max-w-4xl w-full relative scale-100 transition-transform duration-500">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-[-50px] right-0 bg-white/10 hover:bg-white/20 text-white w-10 h-10 flex items-center justify-center rounded-full transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <div className="relative bg-black rounded-3xl overflow-hidden aspect-video shadow-2xl flex items-center justify-center">
          <img 
            className="w-full h-full object-cover select-none pointer-events-none transition-all duration-300" 
            src={images[index].src} 
            alt={images[index].caption} 
          />
          <button 
            onClick={() => navigate(-1)} 
            className="absolute left-4 bg-white/20 hover:bg-white/40 text-white w-12 h-12 flex items-center justify-center rounded-full transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button 
            onClick={() => navigate(1)} 
            className="absolute right-4 bg-white/20 hover:bg-white/40 text-white w-12 h-12 flex items-center justify-center rounded-full transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
        
        {/* Caption */}
        <p className="text-white text-center mt-4 font-headline text-lg font-light tracking-wide select-none">
          {images[index].caption}
        </p>
      </div>
    </div>
  );
}
