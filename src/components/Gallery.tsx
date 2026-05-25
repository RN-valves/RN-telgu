'use client';

import React from 'react';

const Gallery = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-[#d4af37] font-semibold tracking-wider uppercase text-sm mb-2 block">Lifestyle</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0ea5e9]">Elegant <span className="font-light italic text-[#d4af37]">Setups</span></h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[250px] gap-4">
          <div className="md:col-span-8 bg-gray-100 rounded-2xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
            <div className="absolute bottom-6 left-6 text-white text-lg font-bold drop-shadow-md">Modern Luxury Bathroom</div>
          </div>
          
          <div className="md:col-span-4 bg-gray-100 rounded-2xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
            <div className="absolute bottom-6 left-6 text-white text-lg font-bold drop-shadow-md">Premium Kitchen Sinks</div>
          </div>
          
          <div className="md:col-span-4 bg-gray-100 rounded-2xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552564267-27b9c9df382b?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
            <div className="absolute bottom-6 left-6 text-white text-lg font-bold drop-shadow-md">Rain Showers</div>
          </div>

          <div className="md:col-span-8 bg-gray-100 rounded-2xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507652313519-d4e9174096ed?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
            <div className="absolute bottom-6 left-6 text-white text-lg font-bold drop-shadow-md">Premium Accessories</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
