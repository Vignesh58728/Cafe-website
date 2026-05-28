import React, { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import CartDrawer from './components/CartDrawer';
import DetailModal from './components/DetailModal';
import ReservationModal from './components/ReservationModal';
import GalleryModal from './components/GalleryModal';
import Footer from './components/Footer';

// Core Culinary Data Registry
const menuData = {
  scallops: {
    id: 'scallops',
    title: 'Atlantic Seared Scallops',
    category: 'dinner',
    price: 34.00,
    tag: 'Chef Signature',
    desc: 'Fleshy jumbo sea scallops pan-seared in rich grass-fed butter, presented beautifully over silky organic green pea dust and premium crisped pancetta curls.',
    ingredients: ['Jumbo Scallops', 'English Peas', 'Salt Pancetta', 'Fresh Mint', 'Organic Cream'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClIXK7bFHzQMClcl7XzvGFJ-8g5MK5BAEjsrPowz4gTY3Ib98mX6snGLba_1jFvDaLFhTSTGjH6_m6WK3UofVPXvaWzvGC2Mm5QpNwJHGNuir0iokHWbWtMxNQcq5Isu7SWZ7R0NhwAaU_6F4nKRR3OfXZK3xJBIq1T0dH28HvHzB-HmOBlMABrTxbvNqlCVqFgyjCSLx60uxS5Xtb6NKRgAG0vD9VPjMIqzIihweJUy2JoETlxd_uXF-8uCtVJZplA0NFfSiyfIc',
    flavors: { Sweetness: 30, Savory: 85, Umami: 95, Spice: 10 }
  },
  risotto: {
    id: 'risotto',
    title: 'Wild Forest Risotto',
    category: 'lunch',
    price: 22.00,
    tag: 'Local Favorite',
    desc: 'Creamy slow-simmered Carnaroli arborio rice folded with wild foraged forest fungi, Parmigiano-Reggiano, and drizzled with gold-infused white truffle oil.',
    ingredients: ['Arborio Rice', 'Porcini Mushroom', 'White Truffle', 'Parmesan', 'White Wine'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRGN9pTJ5Ucdevsl_hWgV7Xz1zMxrjVDrN0J20KV0c_ETAibuEPdcElgJeXW_algiw3m30ckxRrUt5LkM6KONXY2M0Snq9xYq0F2SlVqpo4750ktZSyaav8Fb4Fl5whRGni6cxd2kAsTXCuZ1oFKnkLJXLK8OSaAKwOZpLfeSI5iF2zs1R4RtrnwQH_xa10gNFMXwUl0gQVwTgevUFAHgamueTGR-8ALZieV02giIx9L_eTfMMqD80amteDWslZPMdJZHv8DJSwqM',
    flavors: { Sweetness: 10, Savory: 90, Umami: 100, Spice: 5 }
  },
  honeycake: {
    id: 'honeycake',
    title: 'Golden Honey Cake',
    category: 'desserts',
    price: 14.00,
    tag: 'Twelve Layers',
    desc: 'Twelve layers of hand-rolled, honey-infused graham pastry, separated by rich sour cream frosting, dusted with caramelized honey crumbs.',
    ingredients: ['Wild Honey', 'Hand-rolled graham', 'Sour Cream', 'Madagascar Vanilla', 'Organic Flour'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHkniyVMUb8F_Pd2v3LmKaFINpfPcPHMVzJ5N4dqX2IVNvMD3TUdBFmiZKHO_c-nHhgl0nm8sE8BTN4wyiIv6g3qrltCwjgv1iUXFL_xuA_cZLJJU8CbBs8IlOdVO0cXsPfba73esVQQHDYnk3Ytm9dNhZ2OBJLnC0MUDp6XNFd1W5PSQI0TDJn7UHPtmPbzjbBFZZ4nyO_ZWO983gSSGWv8hdrokK1rqrS_QRWibu7eCpPYYXPmNJ7miRfM86qX0VyO4QpYRn_CE',
    flavors: { Sweetness: 95, Savory: 20, Umami: 30, Spice: 15 }
  },
  avocado: {
    id: 'avocado',
    title: 'Avocado Garden Nest',
    category: 'breakfast',
    price: 18.00,
    tag: 'Vibrant Breakfast',
    desc: 'Locally baked organic sourdough, layered with whipped avocado puree, organic heirloom cherry tomatoes, soft poached eggs, and decorated with edible pansies.',
    ingredients: ['Avocado Puree', 'Poached Eggs', 'Sourdough', 'Heirloom Tomato', 'Edible Flowers'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjJUAy8ZqMwubXXXozdhzWB4AmaBHefUppIPMwA4uVBuo0PPAQBr0ppcSAN4J-IEYqB0tEsM3jpqNEeH08JfImX2VSzmFm9yi5y6_BhGCkXddOZcTkyvklkhj9OJryUeMelqxMQRwjsMLTzRI8bsgE0okdnovbxhKNZfaAmg07zkYOxbA-SiC23CLXGsBji540UwxpmkM9HXfiQC--8eDXp_j8Jhr4K_GrIY9cPFeTGgvJlLOQqO5tnkUAnyBcKbQ1ICA8CHXXslg',
    flavors: { Sweetness: 20, Savory: 70, Umami: 65, Spice: 25 }
  },
  elixir: {
    id: 'elixir',
    title: 'Saffron Pistachio Elixir',
    category: 'drinks',
    price: 9.00,
    tag: 'Sensory Drink',
    desc: 'Vibrant double-shot espresso, steeped with hand-crushed saffron stems, micro-filtered organic oat milk, finished with pure roasted pistachio dust.',
    ingredients: ['Crushed Saffron', 'Roasted Pistachios', 'Espresso', 'Organic Oat Milk', 'Wild Honey'],
    img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
    flavors: { Sweetness: 60, Savory: 30, Umami: 40, Spice: 45 }
  },
  duck: {
    id: 'duck',
    title: 'Stone Smoked Duck',
    category: 'dinner',
    price: 38.00,
    tag: 'Stone-Oven Seared',
    desc: 'Aromatic wood-smoked organic duck breast, perfectly seared on volcanic stone, served with wild cherry saffron gastrique and velvet parsnip mash.',
    ingredients: ['Stone-oven Duck', 'Wild Cherry', 'Persian Saffron', 'Organic Parsnip', 'Red Wine'],
    img: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?auto=format&fit=crop&q=80&w=600',
    flavors: { Sweetness: 40, Savory: 90, Umami: 95, Spice: 20 }
  },
  tart: {
    id: 'tart',
    title: 'Charcoal Obsidian Tart',
    category: 'desserts',
    price: 12.00,
    tag: 'Dark Decadence',
    desc: 'Stunning visual dessert featuring activated organic charcoal pastry, filled with creamy 72% dark Venezuelan chocolate ganache and golden gold leaf detail.',
    ingredients: ['Activated Charcoal', '72% Dark Chocolate', 'Gold Leaf', 'Organic Cacao', 'Sea Salt'],
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
    flavors: { Sweetness: 70, Savory: 25, Umami: 35, Spice: 5 }
  },
  soda: {
    id: 'soda',
    title: 'Rose Water Hibiscus Soda',
    category: 'drinks',
    price: 8.00,
    tag: 'Pure Botanical',
    desc: 'Fizzy thirst quencher built from steeped organic ruby red hibiscus petals, pure Damascus rose water extract, sparkling water, and crystal sugar syrup.',
    ingredients: ['Steeped Hibiscus', 'Rose Water Extract', 'Damascus Rose Petals', 'Pure Sugar Cane'],
    img: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=600',
    flavors: { Sweetness: 75, Savory: 10, Umami: 15, Spice: 10 }
  }
};

const galleryImages = [
  { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnbeY_kJK5R3OSbe1YMK8CA9n-_ontiAsqVDl56myy-52-a0aCPT0YpynInKgr572n4W_o_YNoCUuHXlv4x09QifQI8qeCo3dXMvF0f8PGLYuOUKKp7Vy-t6FO45pgSQB8NZym8_oJi6ibmQj9N1RhbjVUnVbZVO_iBClMtGeQqZ4f6vSM38wbqCyQs776mwwhOokw0yowG4qynO-pvTKOZuK78YJv30hSACid7pxSpvIgDWlVzVT-ODMuDMeb3sW8xVwxTSlY34E', caption: 'The Saffron Lounge: Warm stone details combined with Persian accents.' },
  { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClIXK7bFHzQMClcl7XzvGFJ-8g5MK5BAEjsrPowz4gTY3Ib98mX6snGLba_1jFvDaLFhTSTGjH6_m6WK3UofVPXvaWzvGC2Mm5QpNwJHGNuir0iokHWbWtMxNQcq5Isu7SWZ7R0NhwAaU_6F4nKRR3OfXZK3xJBIq1T0dH28HvHzB-HmOBlMABrTxbvNqlCVqFgyjCSLx60uxS5Xtb6NKRgAG0vD9VPjMIqzIihweJUy2JoETlxd_uXF-8uCtVJZplA0NFfSiyfIc', caption: 'Atlantic Seared Scallops: Fresh organic peas, mint, and sea minerals.' },
  { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRGN9pTJ5Ucdevsl_hWgV7Xz1zMxrjVDrN0J20KV0c_ETAibuEPdcElgJeXW_algiw3m30ckxRrUt5LkM6KONXY2M0Snq9xYq0F2SlVqpo4750ktZSyaav8Fb4Fl5whRGni6cxd2kAsTXCuZ1oFKnkLJXLK8OSaAKwOZpLfeSI5iF2zs1R4RtrnwQH_xa10gNFMXwUl0gQVwTgevUFAHgamueTGR-8ALZieV02giIx9L_eTfMMqD80amteDWslZPMdJZHv8DJSwqM', caption: 'Wild Forest Risotto: Slow-folded arborio rice with rich truffle infusion.' },
  { src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHkniyVMUb8F_Pd2v3LmKaFINpfPcPHMVzJ5N4dqX2IVNvMD3TUdBFmiZKHO_c-nHhgl0nm8sE8BTN4wyiIv6g3qrltCwjgv1iUXFL_xuA_cZLJJU8CbBs8IlOdVO0cXsPfba73esVQQHDYnk3Ytm9dNhZ2OBJLnC0MUDp6XNFd1W5PSQI0TDJn7UHPtmPbzjbBFZZ4nyO_ZWO983gSSGWv8hdrokK1rqrS_QRWibu7eCpPYYXPmNJ7miRfM86qX0VyO4QpYRn_CE', caption: 'Golden Honey Cake: Traditional 12-layer sweetness prepared daily by hand.' }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // Spawns physics curved flight path orb from click coordinate to cart badge
  const playFlyAnimation = (startX, startY) => {
    const cartBtn = document.querySelector('button[aria-label="Open Shopping Bag"]');
    if (!cartBtn) return;
    const rect = cartBtn.getBoundingClientRect();
    const endX = rect.left + rect.width / 2;
    const endY = rect.top + rect.height / 2;

    const particle = document.createElement('div');
    particle.className = 'fly-particle';
    particle.style.left = `${startX}px`;
    particle.style.top = `${startY}px`;
    document.body.appendChild(particle);

    // Force layout reflow
    particle.offsetWidth;

    particle.style.transform = `translate(${endX - startX}px, ${endY - startY}px) scale(0.2)`;
    particle.style.opacity = '0.3';
    
    setTimeout(() => {
      particle.remove();
      // Add dynamic pop animation to cart bag badge
      const badge = document.getElementById('cart-badge');
      if (badge) {
        badge.classList.remove('scale-100');
        badge.classList.add('scale-125');
        setTimeout(() => {
          badge.classList.remove('scale-125');
          badge.classList.add('scale-100');
        }, 200);
      }
    }, 800);
  };

  const handleAddToCart = (itemId, e) => {
    const item = menuData[itemId];
    if (!item) return;

    if (e && e.clientX && e.clientY) {
      playFlyAnimation(e.clientX, e.clientY);
    }

    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing) {
        return prev.map(i => i.id === itemId ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleChangeQty = (itemId, change) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (!existing) return prev;
      
      const newQty = existing.qty + change;
      if (newQty <= 0) {
        return prev.filter(i => i.id !== itemId);
      }
      return prev.map(i => i.id === itemId ? { ...i, qty: newQty } : i);
    });
  };

  const handleCheckout = () => {
    const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const total = subtotal * 1.1; // 10% tax/packaging
    
    alert(`Checkout success!\nTotal order: $${total.toFixed(2)} (${totalCount} item(s))\nWe are waiting to welcome you to your sensory experience.`);
    setCart([]);
    setIsCartOpen(false);
  };

  const handleReservationSubmit = (formData) => {
    alert(`Reservation confirmed successfully!\nHost: ${formData.name}\nGuests: ${formData.guests}\nDate: ${formData.date} at ${formData.time}.\nWe look forward to giving you a magnificent experience.`);
    setIsReservationOpen(false);
  };

  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const selectedItem = selectedItemId ? menuData[selectedItemId] : null;

  return (
    <div className="min-h-screen">
      {/* 1. Custom Inertial Cursor Ring */}
      <CustomCursor />

      {/* 2. Top App Bar Navigation */}
      <Header 
        cartCount={cartCount} 
        onCartToggle={() => setIsCartOpen(prev => !prev)}
        onReservationOpen={() => setIsReservationOpen(true)}
      />

      {/* 3. Hero Section (Parallax & tilts) */}
      <Hero 
        onDetailOpen={(id) => setSelectedItemId(id)}
        onGalleryOpen={() => setIsGalleryOpen(true)}
      />

      {/* 4. Infinite Value Marquee */}
      <div className="bg-primary text-on-primary py-6 overflow-hidden border-y border-outline-variant/30 select-none shadow-md relative">
        <div className="absolute inset-0 paper-texture opacity-20" />
        <div className="marquee-inner flex font-headline text-2xl md:text-[32px] tracking-[0.1em] font-semibold">
          <div className="flex items-center gap-12 pr-12">
            <span>ARTISANAL CUISINE</span> <span className="text-secondary-fixed-dim">★</span>
            <span>100% ORGANIC INGREDIENTS</span> <span class="text-secondary-fixed-dim">★</span>
            <span>SAFFRON & STONE INTERIORS</span> <span class="text-secondary-fixed-dim">★</span>
            <span>SUSTAINABLY HARVESTED</span> <span class="text-secondary-fixed-dim">★</span>
            <span>SENSORY EXCELLENCE</span> <span class="text-secondary-fixed-dim">★</span>
          </div>
          <div className="flex items-center gap-12 pr-12">
            <span>ARTISANAL CUISINE</span> <span class="text-secondary-fixed-dim">★</span>
            <span>100% ORGANIC INGREDIENTS</span> <span class="text-secondary-fixed-dim">★</span>
            <span>SAFFRON & STONE INTERIORS</span> <span class="text-secondary-fixed-dim">★</span>
            <span>SUSTAINABLY HARVESTED</span> <span class="text-secondary-fixed-dim">★</span>
            <span>SENSORY EXCELLENCE</span> <span class="text-secondary-fixed-dim">★</span>
          </div>
        </div>
      </div>

      {/* 5. Our Story Section */}
      <Story onGalleryOpen={() => setIsGalleryOpen(true)} />

      {/* 6. Dynamic Filterable Cafe Menu Grid */}
      <Menu 
        menuItems={menuData}
        onDetailOpen={(id) => setSelectedItemId(id)}
        onAddToCart={handleAddToCart}
      />

      {/* 7. Guest Testimonials Book */}
      <Testimonials />

      {/* 8. Footer Contacts & Newsletter */}
      <Footer 
        onReservationOpen={() => setIsReservationOpen(true)}
        onGalleryOpen={() => setIsGalleryOpen(true)}
      />

      {/* OVERLAY MODULES */}
      
      {/* A. Shopping Cart Drawer Sidebar */}
      <CartDrawer 
        isOpen={isCartOpen}
        cartItems={cart}
        onClose={() => setIsCartOpen(false)}
        onChangeQty={handleChangeQty}
        onCheckout={handleCheckout}
      />

      {/* B. Detailed Taste Food Spec Modal */}
      {selectedItem && (
        <DetailModal 
          item={selectedItem}
          onClose={() => setSelectedItemId(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* C. Secure Table Reservation Form */}
      <ReservationModal 
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        onSubmit={handleReservationSubmit}
      />

      {/* D. Photo Gallery Slider */}
      <GalleryModal 
        isOpen={isGalleryOpen}
        images={galleryImages}
        onClose={() => setIsGalleryOpen(false)}
      />
    </div>
  );
}
