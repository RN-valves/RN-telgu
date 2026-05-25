'use client';

import { motion } from 'framer-motion';
import { ClipboardList, UserPlus, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const getMenuItems = (t: any) => [
  {
    icon: ClipboardList,
    label: t('nav.contact'), 
    href: '#lead-form',
    color: 'bg-[#404040]'
  },
  {
    icon: UserPlus,
    label: t('common.becomeDealer'),
    href: '#lead-form',
    color: 'bg-[#404040]'
  },
  {
    icon: Phone,
    label: t('common.callNow'),
    href: 'tel:1800123400400',
    color: 'bg-[#404040]'
  }
];

const FloatingRightMenu = () => {
  const { lang, t } = useLanguage();
  const menuItems = getMenuItems(t);

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[60] flex flex-col gap-[2px]">
      {menuItems.map((item, idx) => {
        const Icon = item.icon;
        return (
          <motion.a
            key={idx}
            href={item.href}
            initial={{ x: 100 }}
            animate={{ x: 0 }}
            transition={{ delay: 0.5 + idx * 0.1, duration: 0.5 }}
            className={`${item.color} text-white flex items-center justify-end group px-4 py-3 rounded-l-md shadow-lg hover:pr-8 transition-all duration-300 w-14 hover:w-56 overflow-hidden`}
          >
          <div className="flex items-center gap-3 w-full">
      <span className="text-xs font-bold uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 max-w-0 group-hover:max-w-[200px] overflow-hidden">
                {item.label}
              </span>
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                <Icon size={20} fill={item.icon === Phone ? "currentColor" : "none"} />
              </div>
            </div>
          </motion.a>
        );
      })}
    </div>
  );
};

export default FloatingRightMenu;
