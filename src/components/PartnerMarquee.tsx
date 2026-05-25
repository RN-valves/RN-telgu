'use client';

import React from 'react';
import { motion } from 'framer-motion';

const categories = [
  'PTMT',
  'Showers',
  'CP Faucets',
  'Ball Valves',
  'PTMT Accessories',
  'Jet Spray',
  'Exposed Showers',
  'Single Lever',
  'Cistern & Seats',
  'CP Accessories',
];

const PartnerMarquee = () => {
  return (
    <div className="py-12 bg-white border-y border-gray-100 overflow-hidden relative">
      
      {/* Heading */}
      <div className="container mx-auto px-4 mb-8 text-center text-gray-500 font-medium uppercase tracking-[0.2em] text-xs">
        RN Valves Deals In Premium Bathroom Categories
      </div>

      {/* Marquee */}
      <div className="overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap gap-16 md:gap-24"
          animate={{
            x: ['0%', '-50%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: 'linear',
          }}
        >
          {[...categories, ...categories].map((category, index) => (
            <div
              key={index}
              className="flex items-center shrink-0"
            >
              <span className="text-2xl md:text-4xl font-bold text-sky-900/20 hover:text-sky-500 transition-all duration-300 cursor-default">
                {category}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Left Gradient */}
      <div className="absolute top-0 left-0 w-24 md:w-32 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

      {/* Right Gradient */}
      <div className="absolute top-0 right-0 w-24 md:w-32 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
    </div>
  );
};

export default PartnerMarquee;