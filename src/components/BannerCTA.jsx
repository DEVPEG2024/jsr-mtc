import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import bannerContent from '../content/banner.json';
import contactContent from '../content/contact.json';

export default function BannerCTA() {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0a]">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={bannerContent.backgroundImage}
          alt=""
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-4">{bannerContent.sectionLabel}</p>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              {bannerContent.title}<br />
              <span className="text-gray-400">{bannerContent.titleAccent}</span><br />
              {bannerContent.titleSuffix}
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
              {bannerContent.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={`tel:${contactContent.phoneHref}`}
                className="flex items-center gap-3 px-8 py-4 bg-white text-black font-bold tracking-widest uppercase text-sm hover:bg-gray-100 transition-all"
              >
                <Phone className="w-4 h-4" />
                {contactContent.phone}
              </a>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-3 px-8 py-4 border border-gray-600 text-white font-bold tracking-widest uppercase text-sm hover:bg-white/10 transition-all"
              >
                Devis en ligne <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {bannerContent.stats.map((item) => (
              <div key={item.label} className="border border-gray-800 p-6 text-center hover:border-gray-600 transition-colors">
                <div className="text-3xl font-black mb-2" style={{
                  background: 'linear-gradient(135deg, #ffffff, #C0C0C0, #8a8a8a)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  {item.val}
                </div>
                <div className="text-xs text-gray-500 tracking-widest uppercase">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}