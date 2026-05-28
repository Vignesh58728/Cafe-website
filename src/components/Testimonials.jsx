import React, { useRef } from 'react';

function TestimonialCard({ name, role, review, bgClass, isStoneTexture, tiltOffset }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (centerY - y) / (centerY / 10);
    const rotateY = (x - centerX) / (centerX / 10);

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    cardRef.current.style.setProperty('--sheen-x', `${(x / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--sheen-y', `${(y / rect.height) * 100}%`);
    
    const child = cardRef.current.querySelector('.hover-3d-child');
    if (child) {
      child.style.transform = `translateZ(40px) scale(0.98)`;
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    const child = cardRef.current.querySelector('.hover-3d-child');
    if (child) {
      child.style.transform = `translateZ(0px) scale(1)`;
    }
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card p-8 md:p-10 rounded-3xl shadow-xl hover-3d transition-transform duration-300 ${
        isStoneTexture ? 'stone-texture' : ''
      } ${bgClass}`}
      style={{ transform: `translateZ(${tiltOffset}px)` }}
    >
      <div className="sheen" />
      <div className="flex gap-1 text-secondary mb-6 hover-3d-child select-none">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="material-symbols-outlined font-variation-settings-fill">
            star
          </span>
        ))}
      </div>
      <p className="font-headline text-xl md:text-2xl italic leading-snug mb-8 hover-3d-child text-on-surface select-none">
        "{review}"
      </p>
      <div className="flex items-center gap-4 hover-3d-child select-none">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary-fixed stone-texture shadow-inner" />
        <div>
          <p className="font-bold text-sm md:text-base text-on-surface">{name}</p>
          <p className="text-xs text-outline font-semibold uppercase tracking-wider">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: 'Eleanor Vance',
      role: 'Culinary Critic',
      review: 'The atmosphere is as magnificent as the saffron latte. The sea bass was cooked in exquisite balance—I am completely wowed!',
      isStoneTexture: false,
      bgClass: 'rotate-[-1deg]',
      tiltOffset: 20
    },
    {
      id: 2,
      name: 'Julian Thorne',
      role: 'Gourmet Resident',
      review: 'An absolute hidden masterpiece in the city. The immersive visual textures are premium, but the saffron scallops stole the evening.',
      isStoneTexture: true,
      bgClass: 'md:mt-12 rotate-[1.5deg]',
      tiltOffset: 40
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-4 md:px-margin-desktop bg-background overflow-hidden relative">
      <div className="max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">
          
          {/* Static introduction */}
          <div className="md:w-1/3 select-none">
            <div className="inline-block px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-bold text-xs uppercase tracking-widest mb-3">
              Guest Book
            </div>
            <h2 className="font-headline text-3xl md:text-headline-lg text-on-surface leading-tight mb-4">What our guests say</h2>
            <p className="text-on-surface-variant font-light text-base md:text-body-lg leading-relaxed">
              Each reservation is a new blank page in our shared sensory and aesthetic journey.
            </p>
            <div className="mt-8 flex gap-3">
              <div className="w-10 h-10 border border-primary/20 flex items-center justify-center rounded-full text-primary hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
                <span className="material-symbols-outlined">chevron_left</span>
              </div>
              <div className="w-10 h-10 border border-primary/20 flex items-center justify-center rounded-full text-primary hover:bg-primary hover:text-on-primary transition-all cursor-pointer">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </div>
          </div>
          
          {/* Testimonial Cards grids */}
          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 relative select-none">
            {reviews.map(rev => (
              <TestimonialCard
                key={rev.id}
                name={rev.name}
                role={rev.role}
                review={rev.review}
                bgClass={rev.bgClass}
                isStoneTexture={rev.isStoneTexture}
                tiltOffset={rev.tiltOffset}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
