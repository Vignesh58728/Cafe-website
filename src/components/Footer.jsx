import React from 'react';

export default function Footer({ onReservationOpen, onGalleryOpen }) {
  return (
    <footer className="bg-surface-container-lowest relative overflow-hidden pt-20 pb-10 px-4 md:px-margin-desktop mt-section-gap border-t border-outline-variant/20">
      <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />
      <div className="max-w-container-max mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Branding */}
          <div className="md:col-span-5 space-y-6">
            <div className="font-headline text-3xl text-primary font-bold">The Mar Cafe</div>
            <p className="text-on-surface-variant font-light text-base max-w-sm">
              Defined through warm saffron hues, stone textures, and exceptional artisan crafting. Join us for a culinary sanctuary.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-outline-variant/40 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-transparent transition-all cursor-pointer">
                <span className="material-symbols-outlined text-[18px]">social_leaderboard</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-outline-variant/40 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-transparent transition-all cursor-pointer">
                <span className="material-symbols-outlined text-[18px]">camera</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-outline-variant/40 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-transparent transition-all cursor-pointer">
                <span className="material-symbols-outlined text-[18px]">alternate_email</span>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="md:col-span-3 space-y-6">
            <h5 className="font-bold text-xs uppercase tracking-[0.2em] text-on-surface">Experience</h5>
            <nav className="flex flex-col gap-3 font-medium text-sm text-on-surface-variant">
              <a className="hover:text-secondary transition-colors" href="#menu">Delicacies Menu</a>
              <button className="text-left hover:text-secondary transition-colors" onClick={onReservationOpen}>Reservations</button>
              <a className="hover:text-secondary transition-colors" href="#story">Our Sourcing</a>
              <button className="text-left hover:text-secondary transition-colors" onClick={onGalleryOpen}>Interiors View</button>
            </nav>
          </div>
          
          {/* Newsletter */}
          <div className="md:col-span-4 space-y-6">
            <h5 className="font-bold text-xs uppercase tracking-[0.2em] text-on-surface">Seasonal Dispatch</h5>
            <p className="text-xs text-on-surface-variant font-light">Be the first to learn about wild seasonal arrivals and exclusive menu changes.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to Mar Dispatch!'); }} className="flex gap-2">
              <input required className="px-5 py-3 rounded-xl border border-outline-variant bg-white focus:ring-1 focus:ring-primary focus:border-transparent text-sm w-full outline-none" placeholder="Enter your email" type="email"/>
              <button type="submit" className="bg-primary text-on-primary px-5 py-3 rounded-xl font-bold text-sm hover:bg-secondary transition-all shadow-md cursor-pointer">Join</button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-on-surface-variant font-medium">© 2026 The Mar Cafe. Designed for Culinary Aesthetics.</p>
          <div className="flex gap-6 text-xs text-outline font-semibold">
            <a className="hover:text-secondary" href="#">Privacy Policy</a>
            <a className="hover:text-secondary" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
