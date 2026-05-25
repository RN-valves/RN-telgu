'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

// Official WhatsApp brand SVG icon
const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

// Premium Solid Phone Icon 
const PhoneIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.95 21q-3.125 0-6.175-1.362t-5.35-3.663q-2.3-2.3-3.662-5.35T3.4 4.45q0-.35.125-.663t.375-.537l2.125-2.125q.3-.3.7-.3t.7.3l2.85 2.85q.275.275.275.663t-.275.687L8.6 7.15q-.2.2-.25.425t.025.45q.25.475.588.938t.737.887q.4.4.888.738t.937.587q.225.075.45.025t.425-.25l1.725-1.725q.275-.275.675-.275t.675.275l2.85 2.85q.3.3.3.713t-.3.687l-2.125 2.125q-.225.225-.538.35T19.95 21Z"/>
  </svg>
);

const DealerCTA = () => {
  const { lang, t } = useLanguage();
  return (
    <section className="py-12 md:py-24 bg-white text-gray-900 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-500/10 skew-x-12 translate-x-24"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto rounded-2xl md:rounded-[3rem] bg-gradient-to-br from-sky-600 via-sky-300 to-white p-7 md:p-20 text-center border border-sky-100 shadow-2xl"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-6xl font-bold mb-4 md:mb-8 font-serif text-white"
          >
            {t('dealerCTA.title')} <br />{t('dealerCTA.growing')}
          </motion.h2>
          
          <p className="text-sky-900/80 text-sm md:text-xl mb-6 md:mb-12 max-w-2xl mx-auto font-medium">
            {t('dealerCTA.sub')}
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a 
              href="#lead-form"
              className="flex items-center gap-2 bg-sky-500 text-white px-6 md:px-10 py-3 md:py-5 rounded-full font-bold hover:bg-white hover:text-black transition-all duration-300 shadow-xl shadow-sky-500/20 w-full md:w-auto justify-center text-sm md:text-base"
            >
              {t('common.becomeDealer')} <ArrowRight size={20} />
            </a>
            
            <a 
              href="tel:1800123400400"
              className="flex items-center gap-2 bg-white/10 border border-sky-200 text-sky-900 px-6 md:px-10 py-3 md:py-5 rounded-full font-bold hover:bg-sky-50 transition-all duration-300 w-full md:w-auto justify-center text-sm md:text-base"
            >
              <PhoneIcon size={20} /> {t('common.callNow')}
            </a>
            
            <a 
              href="https://wa.me/911234567890" 
              target="_blank"
              className="flex items-center gap-2 bg-green-600/20 border border-green-600/30 text-green-500 px-6 md:px-10 py-3 md:py-5 rounded-full font-bold hover:bg-green-600/30 transition-all duration-300 w-full md:w-auto justify-center text-sm md:text-base"
            >
              <WhatsAppIcon size={20} /> {t('common.whatsappNow')}
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-sky-500"></div>
              <span className="text-xs uppercase tracking-widest font-bold text-sky-900">{lang === 'te' ? 'భారతదేశం అంతటా సరఫరా' : 'Pan India Delivery'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-sky-500"></div>
              <span className="text-xs uppercase tracking-widest font-bold text-sky-900">{lang === 'te' ? '24/7 డీలర్ సపోర్ట్' : '24/7 Dealer Support'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-sky-500"></div>
              <span className="text-xs uppercase tracking-widest font-bold text-sky-900">{lang === 'te' ? 'ఉత్తమ లాభాలు' : 'Best Margins'}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DealerCTA;
