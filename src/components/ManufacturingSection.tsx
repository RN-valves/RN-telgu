'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Factory, Cpu, Award, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const getFeatures = (t: any) => [
  {
    icon: Cpu,
    title: t('manufacturing.f1'),
    description: t('manufacturing.f1Desc')
  },
  {
    icon: Award,
    title: t('manufacturing.f2'),
    description: t('manufacturing.f2Desc')
  },
  {
    icon: ShieldCheck,
    title: t('manufacturing.f3'),
    description: t('manufacturing.f3Desc')
  }
];

const ManufacturingSection = () => {
  const { lang, t } = useLanguage();
  const features = getFeatures(t);

  return (
    <section id="manufacturing" className="py-12 md:py-24 bg-black text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-sky-400 font-semibold tracking-[0.2em] uppercase text-sm mb-4 block">{t('manufacturing.tag')}</span>
              <h2 className="text-2xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">
                {lang === 'te' ? 'అత్యాధునిక' : 'State-of-the-art'} <br />
                <span className="text-sky-400 italic font-serif">{lang === 'te' ? 'ఫ్యాక్టరీ తయారీ' : 'Factory Production'}</span>
              </h2>
              <p className="text-gray-400 text-sm md:text-lg mb-6 md:mb-8 max-w-xl leading-relaxed">
                {t('manufacturing.desc')}
              </p>

              <div className="space-y-6">
                {features.map((feature, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="text-sky-400" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{feature.title}</h4>
                      <p className="text-gray-500 text-sm">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative rounded-3xl overflow-hidden aspect-[4/3] group"
            >
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
                alt="Factory production" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-500 flex items-center justify-center">
                    <Factory className="text-black" size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-300">{lang === 'te' ? 'వార్షిక ఉత్పత్తి' : 'Annual Production'}</p>
                    <p className="text-2xl font-bold">1.2M+ {lang === 'te' ? 'యూనిట్లు' : 'Units'}</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decoration */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-sky-500 rounded-tr-3xl hidden md:block"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-sky-500 rounded-bl-3xl hidden md:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingSection;
