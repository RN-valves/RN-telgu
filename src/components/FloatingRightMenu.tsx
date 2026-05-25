'use client';

import { motion } from 'framer-motion';
import { ClipboardList, UserPlus } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

// Premium Solid Phone Icon
const PhoneIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.95 21q-3.125 0-6.175-1.362t-5.35-3.663q-2.3-2.3-3.662-5.35T3.4 4.45q0-.35.125-.663t.375-.537l2.125-2.125q.3-.3.7-.3t.7.3l2.85 2.85q.275.275.275.663t-.275.687L8.6 7.15q-.2.2-.25.425t.025.45q.25.475.588.938t.737.887q.4.4.888.738t.937.587q.225.075.45.025t.425-.25l1.725-1.725q.275-.275.675-.275t.675.275l2.85 2.85q.3.3.3.713t-.3.687l-2.125 2.125q-.225.225-.538.35T19.95 21Z"/>
  </svg>
);

const getMenuItems = (t: any) => [
  {
    icon: ClipboardList,
    label: t('nav.contact'), // Reusing Contact for Call Back Request simplified or could add specific key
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
    icon: PhoneIcon,
    label: t('common.callNow'),
    href: 'tel:1800123400',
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
            <span className="text-xs font-bold uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 mr-4">
              {item.label}
            </span>
            <div className="min-w-[24px] flex justify-center">
              <Icon size={20} />
            </div>
          </motion.a>
        );
      })}
    </div>
  );
};

export default FloatingRightMenu;
