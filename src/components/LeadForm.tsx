'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

// Premium Solid Phone Icon
const PhoneIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.95 21q-3.125 0-6.175-1.362t-5.35-3.663q-2.3-2.3-3.662-5.35T3.4 4.45q0-.35.125-.663t.375-.537l2.125-2.125q.3-.3.7-.3t.7.3l2.85 2.85q.275.275.275.663t-.275.687L8.6 7.15q-.2.2-.25.425t.025.45q.25.475.588.938t.737.887q.4.4.888.738t.937.587q.225.075.45.025t.425-.25l1.725-1.725q.275-.275.675-.275t.675.275l2.85 2.85q.3.3.3.713t-.3.687l-2.125 2.125q-.225.225-.538.35T19.95 21Z"/>
  </svg>
);

const LeadForm = () => {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', phone: '', city: '', businessType: '' });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(lang === 'te' ? 'సంప్రదించినందుకు ధన్యవాదాలు! మా డీలర్ సపోర్ట్ టీమ్ 24 గంటల్లో మిమ్మల్ని సంప్రదిస్తుంది.' : 'Thank you for reaching out! Our dealer support team will contact you within 24 hours.');
    setFormData({ name: '', phone: '', city: '', businessType: '' });
  };

  return (
    <section id="lead-form" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto bg-black text-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/5"
        >
          
          {/* Form Side */}
          <div className="w-full md:w-3/5 p-8 md:p-12 lg:p-16 bg-white text-black">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span className="text-sky-500 font-semibold tracking-wider uppercase text-sm mb-2 block font-sans">{t('leadForm.tag')}</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 font-serif">{t('leadForm.title')}</h2>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('leadForm.fullName')}</label>
                    <input required type="text" value={formData.name} onChange={v => setFormData({...formData, name: v.target.value})} className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all" placeholder={lang === 'te' ? 'మీ పేరు నమోదు చేయండి' : "Enter your name"} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('leadForm.phone')}</label>
                    <input required type="tel" value={formData.phone} onChange={v => setFormData({...formData, phone: v.target.value})} className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all" placeholder={lang === 'te' ? 'మీ నంబర్ నమోదు చేయండి' : "Enter your number"} />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('leadForm.city')}</label>
                  <input required type="text" value={formData.city} onChange={v => setFormData({...formData, city: v.target.value})} className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all" placeholder={lang === 'te' ? 'మీ నగరం నమోదు చేయండి' : "Enter your city"} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('leadForm.businessType')}</label>
                  <select required value={formData.businessType} onChange={v => setFormData({...formData, businessType: v.target.value})} className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all appearance-none cursor-pointer">
                    <option value="" disabled>{t('leadForm.select')}</option>
                    <option value="Dealer">{lang === 'te' ? 'డీలర్ / పంపిణీదారు' : 'Dealer / Distributor'}</option>
                    <option value="Builder">{lang === 'te' ? 'బిల్డర్ / డెవలపర్' : 'Builder / Developer'}</option>
                    <option value="Architect">{lang === 'te' ? 'ఆర్కిటెక్ట్ / ఇంటీరియర్ డిజైనర్' : 'Architect / Interior Designer'}</option>
                    <option value="Retailer">{lang === 'te' ? 'రిటైల్ షాప్ యజమాని' : 'Retail Shop Owner'}</option>
                    <option value="Other">{lang === 'te' ? 'ఇతర' : 'Other'}</option>
                  </select>
                </div>

                <button type="submit" className="w-full bg-black hover:bg-sky-500 text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 mt-4 transform hover:-translate-y-1">
                  {t('leadForm.submit')} <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
          
          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="w-full md:w-2/5 bg-black text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6 font-serif">{lang === 'te' ? 'మీ వ్యాపారాన్ని వృద్ధి చేసుకోండి' : 'Grow Your Business'} <br /><span className="text-sky-400 italic">{lang === 'te' ? 'ఆర్ఎన్ వాల్వ్‌లతో' : 'with RN Valves'}</span></h3>
              <p className="text-gray-400 font-light leading-relaxed mb-10">
                {lang === 'te' 
                  ? 'భారతదేశం అంతటా మా 1000+ విజయవంతమైన డీలర్ల నెట్‌వర్క్‌లో చేరండి మరియు అధిక లాభాలతో కూడిన ప్రీమియం ఉత్పత్తులను పొందండి.'
                  : 'Join our network of 1000+ successful dealers across India and get access to premium products with high margins.'}
              </p>
              
              <div className="space-y-8">
                {[
                  { icon: PhoneIcon, label: lang === 'te' ? 'డీలర్ సపోర్ట్' : 'Dealer Support', text: '1800 12340 0400' },
                  { icon: Mail, label: lang === 'te' ? 'భాగస్వామ్య ఇమెయిల్' : 'Partnership Email', text: 'dealer@rnvalves.com' },
                  { icon: MapPin, label: lang === 'te' ? 'తయారీ కేంద్రం' : 'Manufacturing Hub', text: 'B-68 SITE-4 SAHIBABAD, UP 201010' }
                ].map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.7 + idx * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-sky-400" size={22} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">{item.label}</p>
                      <p className="font-semibold text-lg hover:text-sky-400 transition-colors cursor-pointer">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-gray-800 flex items-center justify-center text-[10px] overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Dealer" />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-400"><span className="text-white font-bold">1k+ {lang === 'te' ? 'డీలర్లు' : 'Dealers'}</span> {lang === 'te' ? 'ఇప్పటికే చేరారు' : 'already joined'}</p>
              </div>
            </div>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
};

export default LeadForm;
