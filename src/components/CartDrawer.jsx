import React from 'react';

export default function CartDrawer({ isOpen, cartItems, onClose, onChangeQty, onCheckout }) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.1; // 10% tax and organic packaging charge
  const total = subtotal + tax;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[140] transition-opacity duration-300"
        />
      )}

      {/* Cart Panel Drawer */}
      <div 
        className={`fixed inset-y-0 right-0 z-[150] w-full sm:w-[420px] bg-background border-l border-outline-variant/30 paper-texture shadow-2xl flex flex-col transition-transform duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="absolute inset-0 paper-texture opacity-20 pointer-events-none" />
        
        {/* Cart Header */}
        <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container relative z-10 select-none">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[28px]">shopping_bag</span>
            <h3 className="font-headline text-xl font-bold text-on-surface">Your Selection</h3>
          </div>
          <button 
            onClick={onClose} 
            className="text-on-surface-variant hover:text-primary w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Cart Items Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 select-none">
              <span className="material-symbols-outlined text-6xl text-outline-variant animate-pulse">receipt_long</span>
              <p className="font-headline text-lg font-bold text-on-surface">Your bag is empty</p>
              <p className="text-xs text-on-surface-variant font-light max-w-[200px]">Add our beautiful delicacies to experience their vibrant stories.</p>
              <button 
                onClick={onClose} 
                className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-bold text-xs hover:bg-secondary transition-all cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div 
                key={item.id} 
                className="flex gap-4 items-center bg-white p-4 rounded-2xl border border-outline-variant/15 select-none shadow-sm hover:shadow transition-all relative"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-primary-fixed border border-outline-variant/10">
                  <img className="w-full h-full object-cover" src={item.img} alt={item.title} />
                </div>
                <div className="flex-1 space-y-1">
                  <h5 className="font-headline font-bold text-sm text-on-surface line-clamp-1 pr-4">{item.title}</h5>
                  <p className="text-secondary font-extrabold text-sm">${(item.price * item.qty).toFixed(2)}</p>
                  
                  {/* Quantity adjustment buttons */}
                  <div className="flex items-center gap-2 pt-1">
                    <button 
                      onClick={() => onChangeQty(item.id, -1)} 
                      className="w-6 h-6 rounded-full border border-outline-variant flex items-center justify-center text-xs font-bold hover:bg-primary-fixed hover:text-on-primary-fixed-variant transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-on-surface px-1">{item.qty}</span>
                    <button 
                      onClick={() => onChangeQty(item.id, 1)} 
                      className="w-6 h-6 rounded-full border border-outline-variant flex items-center justify-center text-xs font-bold hover:bg-primary-fixed hover:text-on-primary-fixed-variant transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                {/* Delete button */}
                <button 
                  onClick={() => onChangeQty(item.id, -item.qty)} 
                  className="text-outline hover:text-secondary p-1 rounded-full absolute top-2 right-2 cursor-pointer" 
                  aria-label="Remove item"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Pricing Subtotal Calculations */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-outline-variant/20 bg-surface-container space-y-4 relative z-10">
            <div className="space-y-2 text-sm text-on-surface-variant">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-on-surface">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Organic Packaging &amp; Tax</span>
                <span className="font-bold text-on-surface">${tax.toFixed(2)}</span>
              </div>
              <hr className="border-outline-variant/20 my-2" />
              <div className="flex justify-between text-base text-on-surface">
                <span className="font-bold font-headline">Total Order</span>
                <span className="font-extrabold text-secondary text-lg">${total.toFixed(2)}</span>
              </div>
            </div>
            
            <button 
              onClick={onCheckout} 
              className="w-full bg-secondary text-on-secondary py-4 rounded-full font-bold text-sm tracking-widest hover:bg-primary shadow-xl hover:shadow-2xl active:scale-95 transition-all cursor-pointer"
            >
              PLACE RESERVATION ORDER
            </button>
          </div>
        )}
      </div>
    </>
  );
}
