'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const getCategories = (t: any) => [
  { 
    name: t('products.ptmt'), 
    desc: 'Rust-proof & scale-resistant plumbing solutions',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773729966-ptmt-high-grade-engineering-polymer-faucets-2png.png',
    link: 'https://rnvalves.com/ptmt-taps-or-faucets'
  },
  { 
    name: t('products.showers'), 
    desc: 'Luxury overhead, hand, and rain shower collections',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730022-showers-3png.png',
    link: 'https://rnvalves.com/showers'
  },
  { 
    name: t('products.cpFaucets'), 
    desc: 'Premium chrome plated brass faucets',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730040-cp-faucets-4png.png',
    link: 'https://rnvalves.com/cp-faucets'
  },
  { 
    name: 'Ball Valves', 
    desc: 'High-precision flow control solutions',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730135-ball-valves-04png.png',
    link: 'https://rnvalves.com/product/ball-valves/brass-valve'
  },
  { 
    name: 'PTMT Accessories', 
    desc: 'Durable garden pipes & waste pipe systems',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730295-ptmt-accessories-garden-pipes-waste-pipe-05png.png',
    link: 'https://rnvalves.com/ptmt-hoses-garden-pipes'
  },
  { 
    name: t('products.healthFaucets'), 
    desc: 'Hygienic and elegant health solutions',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773729992-jet-sprayhealth-faucets-hygiene-06png.png',
    link: 'https://rnvalves.com/product/health-hygiene'
  },
  { 
    name: 'Exposed Shower Sets', 
    desc: 'Complete shower sets & diverter panels',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730160-exposed-shower-set-diverter-panel-07png.png',
    link: 'https://rnvalves.com/product/exposed-shower-set-diverter-panel/'
  },
  { 
    name: 'Single Lever Mixers', 
    desc: 'Advanced mixer & sensor faucet technology',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773730227-single-lever-mixer-sensor-faucets-08png.png',
    link: 'https://rnvalves.com/single-lever-mixer-sensor-faucets'
  },
  { 
    name: 'Cistern & Seat Covers', 
    desc: 'Premium sanitation and comfort solutions',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773729919-cistern-seat-covers-09png.png',
    link: 'https://rnvalves.com/product/cistern-seat-covers/'
  },
  { 
    name: t('products.accessories'), 
    desc: 'Luxury hooks, rails, and bathroom holders',
    image: 'https://rnvalves.com/uploads/catalogue/categories/1773041544-cp-accessories-1png.png',
    link: 'https://rnvalves.com/cp-faucets'
  },
];

const ProductsSection = () => {
  const { lang, t } = useLanguage();
  const categories = getCategories(t);
  return (
    <section id="products" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sky-500 font-semibold tracking-wider uppercase text-sm mb-2 block">
            {t('sections.products')}
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 font-serif">
            {lang === 'te' ? 'పనితీరు & శైలి' : 'Performance & Style'} <span className="font-light italic text-sky-500">{lang === 'te' ? 'కోసం రూపొందించబడింది' : 'Designed for'}</span>
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-sky-500 mx-auto rounded-full"
          ></motion.div>
        </motion.div>

        {/* Categories Grid - Flush "Text on Card" Design */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
          {categories.map((category, index) => (
            <Link 
              key={index} 
              href={category.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-white rounded-3xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col h-full cursor-pointer overflow-hidden border border-gray-100"
              >
                {/* Image Container - Flush and prominent */}
                <div className="relative w-full h-40 sm:h-56 md:h-80 flex items-center justify-center bg-white transition-transform duration-700 group-hover:scale-105">
                  <div 
                    className="absolute inset-x-4 inset-y-8 bg-contain bg-center bg-no-repeat"
                    style={{ backgroundImage: `url('${category.image}')` }}
                  />
                </div>
                
                {/* Category info - Integrated at bottom */}
                <div className="p-3 sm:p-8 text-center bg-gray-50/50 flex-grow flex flex-col justify-between border-t border-gray-100">
                  <div>
                    <h3 className="text-sm sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2 transition-colors duration-300 leading-tight">
                      {category.name}
                    </h3>
                    <p className="hidden sm:block text-sm text-gray-500 font-light leading-relaxed mb-4">
                      {category.desc}
                    </p>
                  </div>
                  
                  {/* Clean Explore Link */}
                  <div className="inline-flex items-center justify-center text-sky-500 font-bold text-[10px] sm:text-sm tracking-widest uppercase mt-1 sm:mt-2">
                    <span className="hidden sm:inline">{lang === 'te' ? 'మరింత తెలుసుకోండి ' : 'Explore '}</span><ArrowRight size={14} className="sm:ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;

