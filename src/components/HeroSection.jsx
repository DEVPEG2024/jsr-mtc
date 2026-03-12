import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import heroContent from '../content/hero.json';

const slides = heroContent.slides;

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const slide = slides[current];

  return (
    <section id="accueil" className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background images */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
          style={{ transform: `translateY(${offsetY * 0.35}px)` }}
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

      {/* Diagonal cut right side */}
      <div
        className="absolute right-0 top-0 bottom-0 w-2/5 hidden xl:block"
        style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <span className="inline-block text-xs tracking-[0.3em] uppercase text-gray-300 bg-white/10 backdrop-blur-sm px-4 py-2 mb-6 border-l-2 border-white">
                {slide.tag}
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6" style={{ whiteSpace: 'pre-line' }}>
                {slide.title}
              </h1>
              <p className="text-gray-300 text-lg mb-10 tracking-wider">{slide.sub}</p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => scrollTo(slide.ctaHref)}
                  className="px-8 py-4 bg-white text-black font-bold tracking-widest uppercase text-sm hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-white/20"
                >
                  {slide.cta}
                </button>
                <button
                  onClick={() => scrollTo('#services')}
                  className="px-8 py-4 border border-white/40 text-white font-semibold tracking-widest uppercase text-sm hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Découvrir
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 ${i === current ? 'w-10 h-1 bg-white' : 'w-4 h-1 bg-white/40'}`}
          />
        ))}
      </div>

      {/* Arrow controls */}
      <button
        onClick={() => setCurrent(c => (c - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => setCurrent(c => (c + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 right-8 text-white/50 hidden md:flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}