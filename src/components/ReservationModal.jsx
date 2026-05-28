import React, { useState, useEffect } from 'react';

export default function ReservationModal({ isOpen, onClose, onSubmit }) {
  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '07:30 PM',
    guests: '2 Guests',
    note: ''
  });

  useEffect(() => {
    if (isOpen) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setForm(prev => ({
        ...prev,
        date: tomorrow.toISOString().split('T')[0]
      }));
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm(prev => ({
      ...prev,
      [id.replace('res-', '')]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] overflow-y-auto bg-black/60 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300">
      <div className="bg-background max-w-lg w-full rounded-3xl shadow-2xl border border-white/20 paper-texture overflow-hidden relative p-8 scale-100 transition-transform duration-500">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 bg-surface-container text-on-surface w-8 h-8 flex items-center justify-center rounded-full hover:bg-primary hover:text-on-primary transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        
        <div className="text-center mb-6 select-none">
          <h3 className="font-headline text-2xl md:text-3xl font-bold text-on-surface">Secure Your Table</h3>
          <p className="text-xs text-on-surface-variant font-light mt-2">Reservations are open for up to 30 days in advance. Standard experience lasts 2 hours.</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-on-surface mb-1.5" htmlFor="res-name">Full Name</label>
            <input 
              required 
              id="res-name"
              type="text" 
              value={form.name}
              onChange={handleChange}
              placeholder="Eleanor Vance"
              className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-white outline-none focus:ring-1 focus:ring-primary text-sm" 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-on-surface mb-1.5" htmlFor="res-date">Date</label>
              <input 
                required 
                id="res-date"
                type="date" 
                value={form.date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-white outline-none focus:ring-1 focus:ring-primary text-sm" 
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-on-surface mb-1.5" htmlFor="res-time">Preferred Time</label>
              <select 
                required 
                id="res-time"
                value={form.time}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-white outline-none focus:ring-1 focus:ring-primary text-sm"
              >
                <option>09:00 AM</option>
                <option>11:30 AM</option>
                <option>01:00 PM</option>
                <option>06:00 PM</option>
                <option>07:30 PM</option>
                <option>09:00 PM</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-on-surface mb-1.5" htmlFor="res-guests">Number of Guests</label>
            <select 
              required 
              id="res-guests"
              value={form.guests}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-white outline-none focus:ring-1 focus:ring-primary text-sm"
            >
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>4 Guests</option>
              <option>6 Guests</option>
              <option>8+ Guests (Enquire Details)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold text-on-surface mb-1.5" htmlFor="res-note">Sensory/Allergy Requirements</label>
            <textarea 
              rows="2" 
              id="res-note"
              value={form.note}
              onChange={handleChange}
              placeholder="E.g., Vegan, Gluten-Free, saffron sensitivity..."
              className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-white outline-none focus:ring-1 focus:ring-primary text-sm" 
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-primary text-on-primary py-4 rounded-full font-bold text-sm tracking-widest hover:bg-secondary transition-all shadow-lg active:scale-95 cursor-pointer mt-2"
          >
            CONFIRM SECURED BOOKING
          </button>
        </form>
      </div>
    </div>
  );
}
