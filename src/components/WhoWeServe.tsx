'use client';

import { motion } from 'framer-motion';
import { Users, Truck, Store, Home, Building2, Wrench } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const getSegments = (t: any) => [
  {
    icon: Users,
    title: t('whoWeServe.s1'),
    desc: t('whoWeServe.s1Desc'),
    color: 'from-blue-500/20 to-sky-400/20'
  },
  {
    icon: Truck,
    title: t('whoWeServe.s2'),
    desc: t('whoWeServe.s2Desc'),
    color: 'from-sky-500/20 to-indigo-400/20'
  },
  {
    icon: Store,
    title: t('whoWeServe.s3'),
    desc: t('whoWeServe.s3Desc'),
    color: 'from-indigo-500/20 to-blue-400/20'
  },
  {
    icon: Home,
    title: t('whoWeServe.s4'),
    desc: t('whoWeServe.s4Desc'),
    color: 'from-blue-400/20 to-sky-300/20'
  },
  {
    icon: Building2,
    title: t('whoWeServe.s5'),
    desc: t('whoWeServe.s5Desc'),
    color: 'from-sky-400/20 to-indigo-300/20'
  },
  {
    icon: Wrench,
    title: t('whoWeServe.s6'),
    desc: t('whoWeServe.s6Desc'),
    color: 'from-indigo-400/20 to-blue-300/20'
  }
];

const WhoWeServe = () => {
  const { lang, t } = useLanguage();
  const segments = getSegments(t);
  return (
    <section className="py-12 md:py-24 bg-gray-50/50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-8 md:mb-16">
          <span className="text-sky-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            {t('whoWeServe.tag')}
          </span>
          <h2 className="text-2xl md:text-6xl font-bold text-gray-900 mb-4 md:mb-6 font-serif">
            {t('whoWeServe.title')} <span className="text-sky-500 italic font-light">{t('whoWeServe.titleLight')}</span>
          </h2>
          <div className="w-24 h-1 bg-sky-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {segments.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-white p-5 md:p-10 rounded-2xl md:rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              >
                {/* Visual Accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>

                <div className="relative z-10">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-sky-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-8 group-hover:bg-sky-500 transition-colors duration-500">
                    <Icon size={20} className="text-sky-500 group-hover:text-white transition-colors duration-500" />
                  </div>
                  <h3 className="text-base md:text-2xl font-bold text-gray-900 mb-2 md:mb-4">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-base text-gray-500 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhoWeServe;
