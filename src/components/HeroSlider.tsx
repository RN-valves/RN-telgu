'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const videos = [
  'https://rnvalves.media/Catalogue/bannerVideo4.mp4',
  'https://rnvalves.media/Catalogue/bannerVideo2.mp4',
  'https://rnvalves.media/Catalogue/bannerVideo3.mp4',
];

const VideoBackground = ({ src, isActive }: { src: string; isActive: boolean }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isActive) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isActive]);

  return (
    <div className="absolute inset-0 bg-black">
      <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover"
        muted
        loop
        playsInline
        autoPlay={isActive}
        preload="auto"
        style={{
          opacity: isActive ? 0.65 : 0,
          transition: 'opacity 0.8s ease-in-out',
          willChange: 'opacity',
        }}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
};

// Typewriter effect hook
const useTypewriter = (words: string[], speed = 80, pause = 2000) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length === current.length) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setWordIndex((i) => i + 1);
        }
      }
    }, isDeleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, speed, pause]);

  return text;
};

const HeroContent = () => {
  const { lang, t } = useLanguage();
  const typewriterWords = lang === 'te' 
    ? ['ఆవిష్కరణ.', 'నాణ్యత.', 'ఖచ్చితత్వం.', 'శ్రేష్ఠత.'] 
    : ['Innovation.', 'Quality.', 'Precision.', 'Excellence.'];
  const typedWord = useTypewriter(typewriterWords);
  return (
    <div className="px-5 py-10 bg-white lg:hidden">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-3">
          PTMT | <span className="text-sky-500">{lang === 'te' ? 'హై గ్రేడ్ ఇంజనీరింగ్ పాలిమర్ టాప్స్' : 'High Grade Engineering Polymer Taps'}</span>
        </h1>
        <p className="text-lg font-medium text-gray-600 mb-1">
          {lang === 'te' ? 'వీటి కోసం రూపొందించబడింది ' : 'Engineered for '}
          <strong className="text-gray-900">{typedWord}<span className="animate-pulse text-sky-500">|</span></strong>
        </p>
        <p className="text-sm text-gray-500 mt-3 leading-relaxed">
          {t('hero.subtitle')}
        </p>
        <div className="flex flex-row gap-3 mt-6">
          <a href="#lead-form" className="flex-1 flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 px-4 rounded-full text-sm transition-all shadow-md whitespace-nowrap">
            {t('hero.cta')} <ArrowRight size={16} />
          </a>
          <a href="https://rnvalves.media/Catalogue/RN-Main-Catalogue-2024.pdf" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center bg-white border border-gray-300 text-gray-700 font-semibold py-3 px-4 rounded-full text-sm transition-all whitespace-nowrap">
            {lang === 'te' ? 'కాటలాగ్' : 'Catalogue'}
          </a>
        </div>
      </motion.div>
    </div>
  );
};

const HeroSlider = () => {
  const { lang, t } = useLanguage();
  return (
    <>
      {/* ======================== */}
      {/*  MOBILE LAYOUT            */}
      {/* ======================== */}
      <div className="lg:hidden w-full">
        {/* Slider on Top */}
        <div className="relative w-full h-[60vw] min-h-[260px] bg-black overflow-hidden">
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop={true}
            autoplay={{ delay: 8000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={true}
            modules={[Autoplay, EffectFade, Pagination, Navigation]}
            className="h-full w-full"
          >
            {videos.map((src, index) => (
              <SwiperSlide key={index}>
                {({ isActive }) => (
                  <div className="relative h-full w-full bg-black">
                    <VideoBackground src={src} isActive={isActive} />
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Text Content Below Slider */}
        <HeroContent />
      </div>

      {/* ======================== */}
      {/*  DESKTOP LAYOUT           */}
      {/* ======================== */}
      <div className="hidden lg:block relative h-screen w-full bg-black">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop={true}
          autoplay={{ delay: 8000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Autoplay, EffectFade, Pagination, Navigation]}
          className="h-full w-full"
        >
          {videos.map((src, index) => (
            <SwiperSlide key={index}>
              {({ isActive }) => (
                <div className="relative h-full w-full flex items-center justify-center bg-black">
                  <VideoBackground src={src} isActive={isActive} />
                  <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
                    <motion.span
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                      className="text-sky-400 font-semibold tracking-[0.2em] mb-4 uppercase text-sm"
                    >
                      {lang === 'te' ? '20+ సంవత్సరాల తయారీ అనుభవం' : '20+ Years of Manufacturing Excellence'}
                    </motion.span>
                    <motion.h1
                      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                      className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                    >
                      {t('hero.title1')} <br />
                      <span className="font-light italic font-serif text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-white">
                        {t('hero.title2')}
                      </span>
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
                      className="text-lg text-gray-200 mb-10 max-w-2xl font-light"
                    >
                      {t('hero.subtitle')}
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
                      className="flex flex-row gap-4"
                    >
                      <a href="#lead-form" className="flex items-center gap-2 bg-[#0ea5e9] hover:bg-white hover:text-black transition-all text-white font-medium py-3 px-8 rounded-full shadow-[0_0_20px_rgba(14,165,233,0.4)]">
                        {t('hero.cta')} <ArrowRight size={18} />
                      </a>
                      <a href="https://rnvalves.media/Catalogue/RN-Main-Catalogue-2024.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-transparent border border-white hover:bg-white hover:text-black transition-all text-white font-medium py-3 px-8 rounded-full">
                        {lang === 'te' ? 'కాటలాగ్ డౌన్‌లోడ్ చేయండి' : 'Download Catalogue'}
                      </a>
                    </motion.div>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default HeroSlider;
