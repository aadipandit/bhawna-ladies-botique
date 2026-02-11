
import React, { useState } from 'react';
import { GALLERY_DESIGNS } from '../constants';

const GalleryPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Bridal', 'Festive', 'Casual', 'Blouse'];

  const filtered = activeFilter === 'All' 
    ? GALLERY_DESIGNS 
    : GALLERY_DESIGNS.filter(d => d.category === activeFilter);

  return (
    <div className="pb-24">
      <section className="bg-pastel-bg py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl serif font-bold mb-4">Our Masterpieces</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">Explore our latest creations, from intricate bridal wear to elegant daily couture.</p>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-8 py-3 rounded-full font-bold transition-all ${
                activeFilter === f 
                ? 'bg-gold text-white shadow-lg scale-105' 
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div key={item.id} className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-xl cursor-pointer">
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <span className="text-gold font-bold uppercase tracking-widest text-xs mb-2">{item.category}</span>
                <h3 className="text-white text-2xl serif font-bold">{item.title}</h3>
                <button className="mt-4 text-white text-sm font-semibold border-b border-white self-start">Enquire Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
