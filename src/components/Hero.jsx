import React, { useState, useEffect, useRef } from 'react';

export default function Hero({ onDetailOpen, onGalleryOpen }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const plateRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 15;
      const y = (e.clientY / window.innerHeight - 0.5) * 15;
      setCoords({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Card 3D tilt tracking for floating signature dish plate
  const handlePlateMouseMove = (e) => {
    if (!plateRef.current) return;
    const rect = plateRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (centerY - y) / (centerY / 12);
    const rotateY = (x - centerX) / (centerX / 12);
    
    plateRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    plateRef.current.style.setProperty('--sheen-x', `${(x / rect.width) * 100}%`);
    plateRef.current.style.setProperty('--sheen-y', `${(y / rect.height) * 100}%`);
  };

  const handlePlateMouseLeave = () => {
    if (!plateRef.current) return;
    plateRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-12 overflow-hidden perspective-container">
      {/* Background blobs */}
      <div 
        className="absolute top-[-25%] right-[-15%] w-[800px] h-[800px] md:w-[1000px] md:h-[1000px] bg-primary-container opacity-25 rounded-full blur-[140px] -z-10 animate-pulse"
        style={{ animationDuration: '10s' }}
      />
      <div className="absolute top-[25%] left-[-15%] w-[450px] h-[450px] md:w-[600px] md:h-[600px] bg-secondary-fixed opacity-15 rounded-full blur-[90px] -z-10" />
      <div className="absolute top-0 right-0 w-full md:w-[53%] h-full bg-surface-container rounded-none md:rounded-l-[180px] -z-20 stone-texture shadow-inner hidden md:block" />

      <div className="container mx-auto px-4 md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative">
        {/* Left Content */}
        <div 
          className="md:col-span-5 z-10 space-y-6 md:space-y-8 select-none transition-transform duration-200 ease-out"
          style={{ transform: `translate3d(${coords.x * 0.3}px, ${coords.y * 0.3}px, 50px)` }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-bold text-xs uppercase tracking-[0.25em] mb-2 shadow-sm animate-bounce" style={{ animationDuration: '4s' }}>
            Saffron & Stone
          </div>
          <h1 className="font-headline text-5xl md:text-display-lg text-primary leading-[1.08] drop-shadow-sm">
            <span>Deliciously</span> <br />
            <span className="text-on-surface font-light italic">Artisan</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant leading-relaxed max-w-md font-light">
            Experience a sensory journey of culinary mastery. We cook with absolute devotion, sourcing rare seasonal organic produce to create unforgettable flavor stories.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-4">
            <a 
              href="#menu" 
              className="bg-secondary text-on-secondary px-8 py-4.5 md:px-10 md:py-5 rounded-full font-bold text-label-lg shadow-2xl hover:bg-primary active:scale-95 transition-all inline-block text-center cursor-pointer"
            >
              Explore Plates
            </a>
            <button 
              onClick={onGalleryOpen} 
              className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all group cursor-pointer"
            >
              View Gallery <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">trending_flat</span>
            </button>
          </div>
        </div>

        {/* Right Visual Floating Plate */}
        <div className="md:col-span-7 relative h-[450px] md:h-[700px] flex justify-center items-center">
          {/* Shadow */}
          <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[300px] h-[30px] md:w-[480px] md:h-[45px] bg-black opacity-[0.08] blur-3xl rounded-[100%]" />
          
          {/* Main Floating Plate */}
          <div 
            ref={plateRef}
            onMouseMove={handlePlateMouseMove}
            onMouseLeave={handlePlateMouseLeave}
            className="float-animation z-20 w-[320px] h-[320px] md:w-[520px] md:h-[520px] rounded-full depth-shadow border-[12px] md:border-[20px] border-white overflow-hidden bg-white hover-3d cursor-pointer" 
            style={{ 
              transformStyle: 'preserve-3d',
              transform: `translate(${coords.x * 0.8}px, ${coords.y * 0.8}px) rotateX(${coords.y * 0.5}deg) rotateY(${coords.x * 0.5}deg)`
            }} 
            onClick={() => onDetailOpen('scallops')}
          >
            <div className="sheen" />
            <img 
              alt="Atlantic Seared Scallops - Main Visual" 
              className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-[1.2s]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuClIXK7bFHzQMClcl7XzvGFJ-8g5MK5BAEjsrPowz4gTY3Ib98mX6snGLba_1jFvDaLFhTSTGjH6_m6WK3UofVPXvaWzvGC2Mm5QpNwJHGNuir0iokHWbWtMxNQcq5Isu7SWZ7R0NhwAaU_6F4nKRR3OfXZK3xJBIq1T0dH28HvHzB-HmOBlMABrTxbvNqlCVqFgyjCSLx60uxS5Xtb6NKRgAG0vD9VPjMIqzIihweJUy2JoETlxd_uXF-8uCtVJZplA0NFfSiyfIc"
            />
          </div>

          {/* Overlapping Badge */}
          <div 
            className="absolute top-[8%] right-[5%] md:right-[12%] glass-card p-5 rounded-2xl z-30 shadow-2xl max-w-[180px] md:max-w-[210px] float-animation-slow" 
            style={{ 
              transform: `translate3d(${coords.x * 0.5}px, ${coords.y * 0.5}px, 90px) rotate(-6deg)`,
              animationDelay: '-1.5s'
            }}
          >
            <span className="material-symbols-outlined text-secondary text-3xl mb-1.5">star</span>
            <p class="font-bold text-sm text-on-surface leading-tight">"Voted most vibrant sensory menu."</p>
            <p class="text-xs text-outline mt-1.5 font-medium">— Gourmet Critic</p>
          </div>
          
          <div 
            className="absolute bottom-[10%] left-[2%] md:left-[8%] bg-primary text-on-primary p-6 md:p-8 rounded-full z-30 shadow-2xl flex flex-col items-center justify-center text-center w-28 h-28 md:w-32 md:h-32 float-animation-fast" 
            style={{ 
              transform: `translate3d(${coords.x * 0.4}px, ${coords.y * 0.4}px, 70px) rotate(12deg)`,
              animationDelay: '-3.5s'
            }}
          >
            <span className="font-headline text-xl md:text-2xl font-bold leading-none">100%</span>
            <span class="text-[9px] md:text-[10px] font-bold uppercase tracking-wider mt-1">Organic</span>
          </div>

          {/* Background shapes */}
          <div 
            className="absolute top-[20%] left-[8%] w-20 h-20 bg-secondary-fixed-dim rounded-lg rotate-45 opacity-30 blur-sm -z-10 float-animation-slow" 
            style={{ 
              transform: `translate(${coords.x * 0.2}px, ${coords.y * 0.2}px)`,
              animationDelay: '-4s'
            }} 
          />
          <div 
            className="absolute bottom-[25%] right-[2%] w-28 h-28 bg-primary-fixed border-4 border-white rounded-full opacity-40 blur-md -z-10 float-animation" 
            style={{ transform: `translate(${coords.x * 0.4}px, ${coords.y * 0.4}px)` }}
          />
        </div>
      </div>
    </section>
  );
}
