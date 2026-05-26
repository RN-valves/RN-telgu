'use client';

import React from 'react';
import { MapPin, Mail, Phone, Globe, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

const Footer = () => {
  const { lang, t } = useLanguage();
  return (
    <footer id="contact" className="bg-black text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-1">
            <h2 className="text-2xl font-bold mb-6 font-serif">RN <span className="text-sky-500">{lang === 'te' ? 'వాల్వ్‌లు & కుళాయిలు' : 'Valves & Faucets'}</span></h2>
            <p className="text-gray-500 mb-8 max-w-sm font-light leading-relaxed">
              {t('footer.about')}
            </p>
            <div className="flex space-x-4">
              {[
                { name: 'FB', url: 'https://www.facebook.com/rnvalvesandfaucets/' },
                { name: 'YT', url: 'https://www.youtube.com/@rnvalvesfaucets6841' },
                { name: 'IG', url: 'https://www.instagram.com/rnvalvesandfaucets/' },
                { name: 'LI', url: 'https://www.linkedin.com/company/rn-valves-faucets/' }
              ].map((social, i) => (
                <a key={i} href={social.url} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-sky-500 hover:text-black transition-all duration-300">
                  <span className="text-[10px] font-bold">{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div id="company">
            <h4 className="text-sky-500 font-semibold mb-8 uppercase tracking-[0.2em] text-xs">{t('footer.tag')}</h4>
            <ul className="space-y-4">
              {(lang === 'te' 
                ? ['ఆర్ఎన్ వాల్వ్‌ల గురించి', 'మాతో కెరీర్', 'మా బ్లాగులు', 'మా కాటలాగ్', 'సంప్రదించండి']
                : ['About RN Valves', 'Career with us', 'Our Blogs', 'Our Catalogue', 'Contact Us']).map((item, index) => (
                <li key={index}>
                  <Link href={`#`} className="text-gray-500 hover:text-white transition-colors flex items-center text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sky-500 font-semibold mb-8 uppercase tracking-[0.2em] text-xs">{t('footer.support')}</h4>
            <ul className="space-y-4 mb-8">
               <li>
                  <a href="https://rnvalves.com/guest/login" className="text-gray-500 hover:text-white transition-colors flex items-center text-sm">
                    {t('footer.guestLogin')}
                  </a>
               </li>
               <li>
                  <a href="https://rnvalves.com/guest/register" className="text-gray-500 hover:text-white transition-colors flex items-center text-sm">
                    {t('footer.dealerReg')}
                  </a>
               </li>
            </ul>
            
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h5 className="text-sky-500 text-[10px] uppercase font-bold tracking-widest mb-2">{t('footer.tollFree')}</h5>
              <p className="text-white text-lg font-bold">1800 12340 0400</p>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sky-500 font-semibold mb-8 uppercase tracking-[0.2em] text-xs">{t('footer.office')}</h4>
            <ul className="space-y-6">
              <li className="flex items-start text-gray-500 text-sm leading-relaxed">
                <MapPin className="text-sky-500 mr-4 mt-1 flex-shrink-0" size={18} />
                <span>{lang === 'te' ? 'బి-68 సైట్-4 సాహిబాబాద్, ఘజియాబాద్, ఉత్తర ప్రదేశ్ 201010, ఇండియా' : 'B-68 SITE-4 SAHIBABAD, Ghaziabad, Uttar Pradesh 201010, India'}</span>
              </li>
              <li className="flex items-center text-gray-500 text-sm">
                <Mail className="text-sky-500 mr-4 flex-shrink-0" size={18} />
                <a href="mailto:enquiry@rnvalves.com" className="hover:text-white transition-colors">enquiry@rnvalves.com</a>
              </li>
              <li className="flex items-center text-gray-500 text-sm">
                <Globe className="text-sky-500 mr-4 flex-shrink-0" size={18} />
                <a href="https://www.rnvalves.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">www.rnvalves.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-gray-600">
          <p className="text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} RN Valves & Faucets. {t('footer.rights')}
          </p>
          <div className="flex space-x-8 text-xs font-medium">
            <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">{lang === 'te' ? 'గోప్యతా విధానం' : 'Privacy Policy'}</a>
            <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">{lang === 'te' ? 'నిబంధనలు' : 'Terms'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
