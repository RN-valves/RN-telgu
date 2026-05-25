'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, User, UserPlus, Languages } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Navbar = () => {
  const { lang, setLanguage, t } = useLanguage();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.products'), href: '#products' },
    { name: t('nav.company'), href: '#company' },
    { name: t('nav.contact'), href: '#contact' },
    { name: t('nav.mainWebsite'), href: 'https://rnvalves.com/' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 overflow-visible transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="px-4 lg:px-8">
        
        {/* Navbar Container */}
        <div className="flex items-center justify-between py-1 lg:py-2 overflow-visible">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 relative z-50"
          >
            <img
              src="/logo.png"
              alt="RN Valves & Faucets Logo"
              className="
                h-20
                lg:h-24
                w-auto
                object-contain
                scale-110
                origin-left
                transition-all
                duration-300
              "
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`
                  text-sm
                  tracking-wide
                  font-medium
                  transition-colors
                  hover:text-[#0ea5e9]
                  ${
                    isScrolled
                      ? 'text-gray-800'
                      : 'text-white'
                  }
                `}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3 lg:gap-4 shrink-0">

            {/* Language Switch */}
            <button
              onClick={() =>
                setLanguage(lang === 'en' ? 'te' : 'en')
              }
              className={`
                flex items-center gap-2
                px-3 py-1.5
                text-xs font-bold
                rounded-lg border
                transition-all
                ${
                  isScrolled
                    ? 'border-gray-200 text-gray-700 hover:border-sky-500'
                    : 'border-white/20 text-white hover:bg-white/10'
                }
              `}
            >
              <Languages size={14} />

              {lang === 'en'
                ? 'తెలుగు'
                : 'ENGLISH'}
            </button>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-3">

              {/* Login */}
              <a
                href="https://rnvalves.com/guest/login"
                className={`
                  flex items-center gap-2
                  px-4 py-2
                  text-sm font-medium
                  rounded-full
                  transition
                  ${
                    isScrolled
                      ? 'text-gray-700 hover:bg-gray-100'
                      : 'text-white hover:bg-white/20'
                  }
                `}
              >
                <User size={16} />
                {t('nav.login')}
              </a>

              {/* Register */}
              <a
                href="https://rnvalves.com/guest/register"
                className="
                  flex items-center gap-2
                  px-5 py-2
                  text-sm font-medium
                  text-white
                  bg-[#0ea5e9]
                  hover:bg-[#0284c7]
                  rounded-full
                  shadow-lg
                  transition
                "
              >
                <UserPlus size={16} />
                {t('nav.register')}
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-1"
              onClick={() =>
                setMobileMenuOpen(!mobileMenuOpen)
              }
            >
              {mobileMenuOpen ? (
                <X
                  size={24}
                  className={
                    isScrolled
                      ? 'text-gray-800'
                      : 'text-white'
                  }
                />
              ) : (
                <Menu
                  size={24}
                  className={
                    isScrolled
                      ? 'text-gray-800'
                      : 'text-white'
                  }
                />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="
            lg:hidden
            absolute
            top-full
            left-0
            w-full
            bg-white
            shadow-2xl
            py-5
            px-5
            flex
            flex-col
            space-y-4
            z-50
          ">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="
                  text-gray-800
                  font-medium
                  text-base
                  border-b
                  border-gray-100
                  pb-3
                "
                onClick={() =>
                  setMobileMenuOpen(false)
                }
              >
                {link.name}
              </a>
            ))}

            <div className="flex flex-col gap-3 pt-2">

              {/* Mobile Login */}
              <a
                href="https://rnvalves.com/guest/login"
                className="
                  flex items-center justify-center gap-2
                  w-full
                  py-2.5
                  border border-gray-300
                  rounded-full
                  text-gray-700
                  font-medium
                  text-sm
                "
              >
                <User size={16} />
                {t('nav.login')}
              </a>

              {/* Mobile Register */}
              <a
                href="https://rnvalves.com/guest/register"
                className="
                  flex items-center justify-center gap-2
                  w-full
                  py-2.5
                  bg-[#0ea5e9]
                  text-white
                  rounded-full
                  font-medium
                  text-sm
                "
              >
                <UserPlus size={16} />
                {t('nav.register')}
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;