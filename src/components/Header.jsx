import React, { useEffect, useState } from 'react';

export default function Header({ cartCount, onCartToggle, onReservationOpen }) {
  const [isCompressed, setIsCompressed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsCompressed(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="main-header"
      className={`flex justify-between items-center w-full fixed top-0 z-[100] max-w-container-max mx-auto left-0 right-0 glass-card transition-all duration-300 ${
        isCompressed
          ? 'py-2.5 mt-0 px-6 rounded-none border-b border-outline-variant/15 shadow-md'
          : 'py-4 mt-0 md:mt-2 px-4 md:px-margin-desktop rounded-b-3xl mx-0 md:mx-4'
      }`}
    >
      <div className="font-headline text-2xl md:text-headline-md font-bold text-on-surface tracking-tight flex items-center gap-2 select-none">
        <span class="text-primary font-light italic">The</span> Mar Cafe
      </div>
      
      <nav className="hidden md:flex items-center gap-10 select-none">
        <a
          className="font-bold text-label-lg tracking-wider text-secondary relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-secondary transition-all hover:scale-105"
          href="#menu"
        >
          Our Menu
        </a>
        <a
          className="font-bold text-label-lg tracking-wider text-on-surface-variant hover:text-primary transition-all hover:scale-105"
          href="#story"
        >
          Our Story
        </a>
        <a
          className="font-bold text-label-lg tracking-wider text-on-surface-variant hover:text-primary transition-all hover:scale-105"
          href="#testimonials"
        >
          Guest Book
        </a>
      </nav>

      <div className="flex items-center gap-4 md:gap-6">
        {/* Shopping bag trigger */}
        <button
          className="relative p-2 rounded-full hover:bg-primary-fixed-dim transition-all active:scale-95 group flex items-center justify-center cursor-pointer"
          onClick={onCartToggle}
          aria-label="Open Shopping Bag"
        >
          <span className="material-symbols-outlined text-primary text-[28px] group-hover:scale-110 transition-transform">
            shopping_bag
          </span>
          <span
            id="cart-badge"
            className={`absolute -top-1 -right-1 bg-secondary text-on-secondary font-bold text-[10px] w-5 h-5 flex items-center justify-center rounded-full transition-transform duration-300 ${
              cartCount > 0 ? 'scale-100' : 'scale-0'
            }`}
          >
            {cartCount}
          </span>
        </button>

        {/* Secured booking trigger */}
        <button
          className="bg-primary text-on-primary px-5 py-2.5 md:px-8 md:py-3.5 rounded-full font-bold text-label-lg hover:bg-secondary hover:shadow-xl active:scale-95 transition-all shadow-md cursor-pointer"
          onClick={onReservationOpen}
        >
          Reservations
        </button>
      </div>
    </header>
  );
}
