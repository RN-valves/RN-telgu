'use client';

import { Mail, User } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const BottomNav = () => {
  const { lang, t } = useLanguage();
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="flex items-stretch">
        {/* Enquiry */}
        <a
          href="mailto:info@rnvalves.com"
          className="flex-1 flex flex-col items-center justify-center py-3 gap-1 text-gray-600 hover:text-sky-500 active:bg-gray-50 transition-colors"
        >
          <Mail size={20} />
          <span className="text-[10px] font-medium">{lang === 'te' ? 'విచారణ' : 'Enquiry'}</span>
        </a>

        {/* Divider */}
        <div className="w-px bg-gray-100 my-2" />

        {/* Register */}
        <a
          href="https://rnvalves.com/guest/register"
          className="flex-1 flex flex-col items-center justify-center py-3 gap-1 text-gray-600 hover:text-sky-500 active:bg-gray-50 transition-colors"
        >
          <User size={20} />
          <span className="text-[10px] font-medium">{t('nav.register')}</span>
        </a>

        {/* Divider */}
        <div className="w-px bg-gray-100 my-2" />

        {/* Help - Circular Green Button */}
        <a
          href="https://api.whatsapp.com/send?phone=919811103377&text=Hello"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex flex-col items-center justify-center py-3 gap-1"
        >
          <div className="relative">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-md hover:bg-green-600 transition-colors">
              <span className="text-lg leading-none">👋</span>
            </div>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center">1</span>
          </div>
          <span className="text-[10px] font-medium text-gray-600">{lang === 'te' ? 'సహాయం' : 'Help'}</span>
        </a>
      </div>
    </div>
  );
};

export default BottomNav;
