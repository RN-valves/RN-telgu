'use client';

import { motion } from 'framer-motion';
import { Droplet, RefreshCw, ArrowDownToLine, PenTool, Sparkles, ShieldCheck, Zap, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const getReasons = (t: any) => [
  { icon: Droplet, title: t('whyChooseUs.heritage'), desc: 'Zero-porosity casting ensures every faucet is completely leak-proof — trusted by plumbers.' },
  { icon: RefreshCw, title: t('whyChooseUs.quality'), desc: 'High-grade brass & polymer resist corrosion for long-term durability.' },
  { icon: ArrowDownToLine, title: 'High Pressure', desc: 'Tested to 15 bars — ideal for builders designing high-rise projects.' },
  { icon: PenTool, title: 'Easy Install', desc: 'Universal fitment lets plumbers install in half the time.' },
  { icon: Sparkles, title: t('whyChooseUs.range'), desc: 'Multi-layer chrome plating for a mirror-like, luxurious shine.' },
  { icon: ShieldCheck, title: 'Certified Quality', desc: 'Every product passes a 7-stage quality check before delivery.' },
  { icon: Zap, title: 'Smart Innovation', desc: 'Honeycomb aerators & soft-turn cartridges for silky water flow.' },
  { icon: Globe, title: 'Eco Friendly', desc: 'Low-lead alloys & water-saving tech for green building standards.' },
];

const WhyChooseUs = () => {
  const { lang, t } = useLanguage();
  const reasons = getReasons(t);
  return (
    <section className="py-12 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl md:rounded-[4rem] bg-gradient-to-br from-sky-600 via-sky-400 to-sky-100 overflow-hidden border border-sky-100 shadow-2xl"
        >
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-sky-900/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          <div className="relative z-10 p-6 md:p-20">
            {/* Header */}
            <div className="text-center mb-8 md:mb-16">
              <span className="text-white/80 font-bold tracking-[0.25em] uppercase text-[10px] md:text-xs mb-2 block">
                {lang === 'te' ? 'ఆర్ఎన్ (RN) ప్రయోజనాలు' : 'The RN Advantages'}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-6xl font-bold text-white mb-2 md:mb-4 font-serif">
                {t('sections.whyChooseUs')}
              </h2>
              <p className="text-white/70 text-xs md:text-lg font-medium max-w-2xl mx-auto">
                {lang === 'te' 
                  ? 'రెండు దశాబ్దాల ఇంజనీరింగ్ అద్భుతం — నాణ్యతలో కొత్త ప్రమాణాలను నెలకొల్పడం.'
                  : 'Two decades of engineering excellence — setting the benchmark in quality.'}
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10">
              {reasons.map((reason, idx) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.07 }}
                    className="flex flex-col items-center text-center group bg-white/10 hover:bg-white/20 rounded-2xl md:rounded-3xl p-4 md:p-6 transition-all duration-300"
                  >
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg mb-3 md:mb-5 group-hover:-translate-y-1 transition-transform duration-300">
                      <Icon size={20} className="text-sky-500" />
                    </div>
                    <h3 className="font-bold text-xs sm:text-sm md:text-base text-white mb-1 md:mb-2 leading-snug">
                      {reason.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs md:text-sm text-white/75 leading-relaxed">
                      {reason.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
