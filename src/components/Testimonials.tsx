'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, MapPin, Calendar, Box, Factory } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const getTestimonials = (t: any) => [
  {
    name: 'Rajesh Sharma',
    role: 'Distributor, Delhi',
    text: t('testimonials.t1'),
  },
  {
    name: 'Sunil Verma',
    role: 'Architect, Mumbai',
    text: t('testimonials.t2'),
  },
  {
    name: 'Anita Desai',
    role: 'Builder, Pune',
    text: t('testimonials.t3'),
  },
];

const MarketPresence = () => {
  const { lang, t } = useLanguage();
  const stats = [
    { label: t('stats.presence'), value: '200+', icon: MapPin },
    { label: t('stats.years'), value: '20+', icon: Calendar },
    { label: t('stats.skus'), value: '500+', icon: Box },
    { label: t('stats.production'), value: '1.2M+', icon: Factory },
  ];

  return (
    <div className="mt-12 md:mt-24 pt-8 md:pt-16 border-t border-gray-200">
      <div className="text-center mb-8 md:mb-16">
        <h3 className="text-xl md:text-3xl font-bold text-gray-900 font-serif">{lang === 'te' ? 'రోజురోజుకూ పెరుగుతోంది' : 'Growing Every Day'}</h3>
        <p className="text-gray-500 mt-2 text-sm md:text-base">{lang === 'te' ? 'భారతదేశం అంతటా మా ప్రభావం' : 'Our impact across India'}</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="w-12 h-12 rounded-full bg-sky-500/10 flex items-center justify-center mb-4">
              <stat.icon className="text-sky-500" size={24} />
            </div>
            <span className="text-2xl md:text-4xl font-bold text-gray-900 mb-1">{stat.value}</span>
            <span className="text-[10px] md:text-sm text-gray-500 uppercase tracking-widest font-medium">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Testimonials = () => {
  const { lang, t } = useLanguage();
  const testimonials = getTestimonials(t);
  return (
    <section className="py-12 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sky-500 font-semibold tracking-wider uppercase text-sm mb-2 block">
            {t('testimonials.tag')}
          </span>
          <h2 className="text-2xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
            {lang === 'te' ? 'పరిశ్రమ ప్రముఖుల' : 'Trusted by the'} <span className="text-sky-500 italic">{lang === 'te' ? 'నమ్మకం' : 'Industry Leaders'}</span>
          </h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-1 bg-sky-500 mx-auto rounded-full mt-4"
          ></motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-gray-50 p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] relative group hover:bg-black transition-all duration-500"
            >
              <div className="text-sky-500 mb-6">
                <Quote size={40} className="opacity-20 group-hover:opacity-40 transition-opacity" />
              </div>
              <p className="text-gray-600 group-hover:text-gray-300 italic mb-5 md:mb-8 leading-relaxed text-sm md:text-lg transition-colors">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-sky-500 flex items-center justify-center text-black font-bold text-xl font-serif">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 group-hover:text-white transition-colors">{testimonial.name}</h4>
                  <p className="text-sm font-medium text-sky-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <MarketPresence />
      </div>
    </section>
  );
};

export default Testimonials;
