import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import aboutContent from '../content/about.json';

export default function AboutSection() {
  return (
    <section id="apropos" className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative h-[500px] lg:h-auto overflow-hidden"
          >
            <img
              src={aboutContent.image}
              alt="JSR MTC"
              className="w-full h-full object-cover"
            />
            {/* Diagonal overlay */}
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background: 'linear-gradient(to right, transparent 60%, white 100%)',
              }}
            />
            {/* Badge */}
            <div className="absolute bottom-8 left-8 bg-[#0a0a0a] text-white p-6">
              <div className="text-3xl font-black mb-1" style={{
                background: 'linear-gradient(135deg, #ffffff, #C0C0C0)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>{aboutContent.badgeTitle}</div>
              <div className="text-xs text-gray-400 tracking-widest uppercase">{aboutContent.badgeSubtitle}</div>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="px-8 md:px-16 py-20 flex flex-col justify-center"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">{aboutContent.sectionLabel}</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a0a0a] leading-tight mb-6">
              {aboutContent.title}<br />
              <span className="text-gray-400">{aboutContent.titleAccent}</span>
            </h2>
            <div className="w-12 h-1 bg-[#0a0a0a] mb-8" />
            <p className="text-gray-600 leading-relaxed mb-6 text-base">
              {aboutContent.description1}
            </p>
            <p className="text-gray-600 leading-relaxed mb-10 text-base">
              {aboutContent.description2}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {aboutContent.points.map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gray-400 shrink-0" strokeWidth={1.5} />
                  <span className="text-sm text-gray-700">{point}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-fit px-8 py-4 bg-[#0a0a0a] text-white font-bold tracking-widest uppercase text-sm hover:bg-gray-800 transition-all duration-300"
            >
              Nous contacter
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}