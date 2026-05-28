import React, { useEffect, useState } from 'react';

export default function DetailModal({ item, onClose, onAddToCart }) {
  const [flavorWidths, setFlavorWidths] = useState({});

  useEffect(() => {
    if (!item) return;

    // Zero out widths initially, then trigger a micro-delay to trigger CSS transitions
    const initialWidths = {};
    Object.keys(item.flavors).forEach(key => {
      initialWidths[key] = 0;
    });
    setFlavorWidths(initialWidths);

    const timer = setTimeout(() => {
      setFlavorWidths(item.flavors);
    }, 100);

    return () => clearTimeout(timer);
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[150] overflow-y-auto bg-black/60 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300">
      <div className="bg-background max-w-4xl w-full rounded-3xl shadow-2xl border border-white/20 paper-texture overflow-hidden relative scale-100 translate-y-0 transition-transform duration-500">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-50 bg-white/80 backdrop-blur text-on-surface w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary hover:text-on-primary active:scale-90 transition-all shadow cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Modal Left Image Frame */}
          <div className="md:col-span-5 h-[280px] md:h-auto min-h-[350px] relative overflow-hidden bg-primary-fixed">
            <img className="w-full h-full object-cover select-none pointer-events-none" src={item.img} alt={item.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white select-none">
              <span className="bg-secondary text-on-secondary px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                {item.tag}
              </span>
            </div>
          </div>
          
          {/* Modal Right Detailed Specs */}
          <div className="md:col-span-7 p-8 md:p-12 space-y-6 select-none">
            <div>
              <h3 className="font-headline text-3xl md:text-4xl font-bold text-on-surface">{item.title}</h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-secondary font-bold text-2xl">${item.price.toFixed(2)}</span>
                <span className="text-outline text-xs font-semibold">• Organic Certified</span>
              </div>
            </div>
            
            <p className="text-on-surface-variant font-light leading-relaxed text-sm md:text-base">
              {item.desc}
            </p>
            
            {/* Ingredients */}
            <div>
              <h5 className="text-xs uppercase tracking-widest font-bold text-on-surface mb-3">Key Ingredients</h5>
              <div className="flex flex-wrap gap-2">
                {item.ingredients.map(ing => (
                  <span 
                    key={ing} 
                    className="bg-surface-container-high text-on-surface-variant font-bold text-[10px] md:text-xs px-3.5 py-1.5 rounded-full border border-outline-variant/10 shadow-sm"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Flavor bars */}
            <div className="space-y-3">
              <h5 className="text-xs uppercase tracking-widest font-bold text-on-surface">Sensory Profile</h5>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(item.flavors).map(([name, val]) => (
                  <div key={name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                      <span>{name}</span>
                      <span>{val}%</span>
                    </div>
                    <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-[1s]" 
                        style={{ width: `${flavorWidths[name] ?? 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-outline-variant/20">
              <button 
                onClick={(e) => onAddToCart(item.id, e)} 
                className="bg-primary text-on-primary flex-1 py-4 rounded-full font-bold hover:bg-secondary transition-colors shadow-lg active:scale-95 cursor-pointer"
              >
                Add to Bag
              </button>
              <button 
                onClick={onClose} 
                className="border border-outline px-6 rounded-full font-bold text-on-surface-variant hover:bg-primary-fixed hover:text-on-primary-fixed-variant transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
