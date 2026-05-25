'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Truck, Megaphone, Box, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const getBenefits = (t: any) => [
  {
    title: t('valueProp.margins'),
    description: t('valueProp.marginsDesc'),
    icon: DollarSign,
  },
  {
    title: t('valueProp.supply'),
    description: t('valueProp.supplyDesc'),
    icon: Truck,
  },
  {
    title: t('valueProp.support'),
    description: t('valueProp.supportDesc'),
    icon: Megaphone,
  },
  {
    title: t('valueProp.range'),
    description: t('valueProp.rangeDesc'),
    icon: Box,
  },
  {
    title: t('valueProp.quality'),
    description: t('valueProp.qualityDesc'),
    icon: ShieldCheck,
  },
];

const ValueProposition = () => {
  const { lang, t } = useLanguage();
  const benefits = getBenefits(t);
  return (
    <section id="dealer-benefits" className="py-12 md:py-24 bg-gray-50 border-b border-gray-100 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 md:mb-16 gap-4">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sky-500 font-semibold tracking-[0.2em] uppercase text-sm mb-4 block"
            >
              {t('valueProp.tag')}
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-2xl md:text-5xl font-bold text-gray-900 leading-tight"
            >
              {t('valueProp.title1')} <br />
              <span className="text-sky-500 italic font-serif">{t('valueProp.title2')}</span>
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm border border-gray-100"
          >
            <CheckCircle2 className="text-green-500" size={20} />
            <span className="text-sm font-medium text-gray-700">1000+ {lang === 'te' ? 'అధీకృత డీలర్లు' : 'Authorized Dealers'}</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white p-5 md:p-8 rounded-2xl md:rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-sky-500/20 transition-all duration-500 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-sky-500/10 transition-colors">
                <benefit.icon className="text-gray-400 group-hover:text-sky-500 transition-colors" size={28} />
              </div>
              <h3 className="text-sm md:text-xl font-bold mb-1 md:mb-3 text-gray-900">{benefit.title}</h3>
              <p className="text-gray-500 text-[11px] md:text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <a 
            href="#lead-form"
            className="inline-flex items-center gap-2 bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-sky-500 transition-all duration-300"
          >
            {t('common.becomeDealer')}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ValueProposition;
