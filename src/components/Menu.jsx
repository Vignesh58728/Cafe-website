import React, { useState, useRef } from 'react';

// Subcomponent MenuCard manages its own tilt states and glossy sheens independently.
function MenuCard({ item, isLarge, onDetailOpen, onAddToCart }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Max 10 degrees tilt
    const rotateX = (centerY - y) / (centerY / 10);
    const rotateY = (x - centerX) / (centerX / 10);
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
    cardRef.current.style.setProperty('--sheen-x', `${(x / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--sheen-y', `${(y / rect.height) * 100}%`);
    
    const child = cardRef.current.querySelector('.hover-3d-child');
    if (child) {
      child.style.transform = `translateZ(30px) scale(0.98)`;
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

  if (isLarge) {
    return (
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="md:col-span-8 bg-white rounded-3xl overflow-hidden depth-shadow group relative hover-3d"
      >
        <div className="sheen" />
        <div className="h-[380px] md:h-[500px] overflow-hidden cursor-pointer" onClick={() => onDetailOpen(item.id)}>
          <img 
            alt={item.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none" 
            src={item.img}
          />
        </div>
        <div className="p-6 md:p-8 absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 glass-card rounded-2xl shadow-2xl hover-3d-child select-none">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="bg-secondary text-on-secondary px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">{item.tag}</span>
              <h3 className="font-headline text-2xl md:text-3xl text-on-surface mt-2.5 font-bold cursor-pointer" onClick={() => onDetailOpen(item.id)}>{item.title}</h3>
              <p className="text-on-surface-variant mt-1.5 font-light text-xs md:text-sm max-w-lg leading-relaxed">{item.desc}</p>
            </div>
            <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto mt-2 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-outline-variant/10">
              <span className="font-headline text-3xl md:text-4xl text-secondary font-extrabold">${item.price.toFixed(2)}</span>
              <button 
                onClick={(e) => onAddToCart(item.id, e)} 
                className="mt-2 md:mt-4 bg-primary text-on-primary px-8 py-3 rounded-full font-bold text-xs tracking-wider shadow-lg hover:bg-secondary transition-colors cursor-pointer"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="md:col-span-4 bg-white rounded-3xl overflow-hidden depth-shadow flex flex-col hover-3d"
    >
      <div className="sheen" />
      <div className="h-56 overflow-hidden cursor-pointer" onClick={() => onDetailOpen(item.id)}>
        <img 
          alt={item.title} 
          className="w-full h-full object-cover select-none pointer-events-none" 
          src={item.img}
        />
      </div>
      <div className="p-6 md:p-8 flex flex-col flex-grow justify-between select-none">
        <div className="hover-3d-child">
          <span className="bg-primary-fixed text-on-primary-fixed-variant px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wide">{item.tag}</span>
          <h4 className="font-headline text-xl text-on-surface font-bold mt-2 cursor-pointer" onClick={() => onDetailOpen(item.id)}>{item.title}</h4>
          <p className="text-on-surface-variant mt-1.5 font-light text-xs leading-relaxed line-clamp-2">{item.desc}</p>
        </div>
        <div className="mt-6 flex justify-between items-center hover-3d-child">
          <span className="text-secondary font-extrabold text-2xl">${item.price.toFixed(2)}</span>
          <button 
            onClick={(e) => onAddToCart(item.id, e)} 
            className="material-symbols-outlined text-primary text-[38px] hover:text-secondary active:scale-90 transition-all cursor-pointer flex items-center justify-center" 
            aria-label="Add to Bag"
          >
            add_circle
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Menu({ menuItems, onDetailOpen, onAddToCart }) {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Delicacies' },
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'lunch', label: 'Lunch' },
    { id: 'dinner', label: 'Dinner' },
    { id: 'drinks', label: 'Sips' },
    { id: 'desserts', label: 'Pastries' },
  ];

  const filteredItems = activeTab === 'all'
    ? Object.values(menuItems)
    : Object.values(menuItems).filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-surface-container-low px-4 md:px-margin-desktop relative overflow-hidden">
      <div className="absolute inset-0 paper-texture opacity-[0.45] pointer-events-none" />
      <div className="max-w-container-max mx-auto relative">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-bold text-xs uppercase tracking-widest mb-3">
            Seasonal Selection
          </div>
          <h2 className="font-headline text-3xl md:text-headline-lg text-on-surface">Artisanal Menu</h2>
          <p className="text-on-surface-variant font-light text-base md:text-body-lg mt-3 max-w-2xl mx-auto">
            Carefully composed dishes blending delicate organic components, vibrant colors, and unique texturing.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-16 max-w-3xl mx-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-bold text-sm tracking-wide transition-all shadow-sm cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-primary text-on-primary scale-105'
                  : 'bg-white text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed-variant'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch transition-opacity duration-300">
          {filteredItems.map((item, index) => (
            <MenuCard
              key={item.id}
              item={item}
              isLarge={index === 0}
              onDetailOpen={onDetailOpen}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
