import React, { useRef } from 'react';

export default function Story({ onGalleryOpen }) {
  const containerRef = useRef(null);
  const badgeRef = useRef(null);

  const handleTilt = (e, refElement) => {
    if (!refElement) return;
    const rect = refElement.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (centerY - y) / (centerY / 10);
    const rotateY = (x - centerX) / (centerX / 10);

    refElement.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    refElement.style.setProperty('--sheen-x', `${(x / rect.width) * 100}%`);
    refElement.style.setProperty('--sheen-y', `${(y / rect.height) * 100}%`);
  };

  const handleLeave = (refElement) => {
    if (!refElement) return;
    refElement.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <section id="story" className="py-24 md:py-section-gap px-4 md:px-margin-desktop max-w-container-max mx-auto overflow-visible relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
        
        {/* Visual overlap grids */}
        <div className="md:col-span-7 relative z-10 md:pr-8">
          <div 
            ref={containerRef}
            onMouseMove={(e) => handleTilt(e, containerRef.current)}
            onMouseLeave={() => handleLeave(containerRef.current)}
            className="depth-shadow organic-shape w-full aspect-[4/3] bg-surface-container-high overflow-hidden hover-3d cursor-pointer" 
            onClick={onGalleryOpen}
          >
            <div className="sheen" />
            <img 
              alt="The Mar Cafe Elegant Stone Interior" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s] select-none pointer-events-none" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnbeY_kJK5R3OSbe1YMK8CA9n-_ontiAsqVDl56myy-52-a0aCPT0YpynInKgr572n4W_o_YNoCUuHXlv4x09QifQI8qeCo3dXMvF0f8PGLYuOUKKp7Vy-t6FO45pgSQB8NZym8_oJi6ibmQj9N1RhbjVUnVbZVO_iBClMtGeQqZ4f6vSM38wbqCyQs776mwwhOokw0yowG4qynO-pvTKOZuK78YJv30hSACid7pxSpvIgDWlVzVT-ODMuDMeb3sW8xVwxTSlY34E"
            />
          </div>

          <div 
            ref={badgeRef}
            onMouseMove={(e) => handleTilt(e, badgeRef.current)}
            onMouseLeave={() => handleLeave(badgeRef.current)}
            className="absolute -bottom-6 -left-4 md:-bottom-10 md:-left-8 w-44 h-44 md:w-56 md:h-56 bg-white glass-card rounded-3xl flex flex-col items-center justify-center text-center p-6 border border-white/50 shadow-2xl transform rotate-3 hover-3d cursor-pointer"
          >
            <div className="sheen" />
            <p className="font-headline text-lg md:text-2xl text-primary font-medium leading-none select-none">Established</p>
            <p className="font-headline text-4xl md:text-5xl text-on-surface font-extrabold mt-2 tracking-tight select-none">2012</p>
          </div>
        </div>

        {/* Narrative text card */}
        <div className="md:col-span-5 z-20 md:-ml-8 mt-12 md:mt-0 glass-card p-8 md:p-12 rounded-3xl shadow-2xl stone-texture">
          <h3 className="font-bold text-xs md:text-label-lg text-secondary uppercase tracking-[0.3em] mb-4 md:mb-6 border-l-4 border-secondary pl-4">Our Journey</h3>
          <h2 className="font-headline text-3xl md:text-headline-lg text-on-surface mb-6 md:mb-8 leading-tight">Crafting Culinary Memories</h2>
          <div className="space-y-6 text-on-surface-variant font-light text-base md:text-body-lg leading-relaxed">
            <p>
              What began as a single flame in a small family kitchen has grown into a renowned sanctuary for culinary design. At <span className="font-bold text-on-surface">The Mar Cafe</span>, we build multi-sensory experiences by respecting the natural essence of ingredients.
            </p>
            <p>
              Our head chefs collaborate closely with family farms to source wild-foraged truffles, fresh-harvested herbs, and pure seasonal saffron, ensuring every bite celebrates the Earth’s seasonal abundance.
            </p>
          </div>
          <div className="mt-8 md:mt-10">
            <button 
              onClick={onGalleryOpen} 
              className="inline-flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-full font-bold hover:bg-secondary hover:scale-105 active:scale-95 transition-all shadow-lg cursor-pointer"
            >
              Explore Our Process <span className="material-symbols-outlined">trending_flat</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
