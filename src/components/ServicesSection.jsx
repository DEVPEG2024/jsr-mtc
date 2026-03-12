import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Hammer, Home, Signpost, TreePine, Wrench,
  Siren, Lock, Building2, DoorOpen, ShieldAlert, ArrowRight
} from 'lucide-react';
import servicesContent from '../content/services.json';

const iconMap = { Hammer, Home, Signpost, TreePine, Wrench, Siren, Lock, Building2, DoorOpen, ShieldAlert };

const services = servicesContent.services;

export default function ServicesSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="services" className="relative bg-[#f7f7f7] py-24 overflow-hidden">
      {/* Top diagonal */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-white" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 100%)' }} />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Ce que nous faisons</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#0a0a0a] leading-tight">
              Nos Services
            </h2>
          </div>
          <p className="text-gray-500 max-w-xs text-sm leading-relaxed">
            Une expertise complète pour tous vos projets de construction, rénovation et aménagement en Suisse.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Highlight card - full width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="sm:col-span-2 relative overflow-hidden group cursor-pointer"
            onMouseEnter={() => setHovered('signage')}
            onMouseLeave={() => setHovered(null)}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={servicesContent.highlightImage}
                alt="Signalétique"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="text-xs tracking-[0.2em] uppercase text-gray-300 bg-white/10 px-3 py-1 mb-3 inline-block border-l-2 border-white">
                Expertise Spéciale
              </span>
              <h3 className="text-2xl font-black text-white mb-2">Signalétique & Enseignes</h3>
              <p className="text-gray-300 text-sm mb-4">Enseignes, totems, lettrages de bâtiments et grandes signalisations sur mesure.</p>
              <div className="flex items-center gap-2 text-white text-sm font-semibold">
                En savoir plus <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </div>
            </div>
          </motion.div>

          {/* Regular service cards */}
          {services.map((service, i) => {
            const IconComponent = iconMap[service.icon] || Hammer;
            return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              className="bg-white p-7 group hover:bg-[#0a0a0a] transition-all duration-500 cursor-pointer border border-transparent hover:border-gray-700"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <IconComponent
                className="w-8 h-8 mb-5 text-gray-300 group-hover:text-white transition-colors duration-300"
                strokeWidth={1.5}
              />
              <h3 className="text-base font-bold text-[#0a0a0a] group-hover:text-white mb-2 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-sm text-gray-500 group-hover:text-gray-400 leading-relaxed transition-colors duration-300">
                {service.desc}
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-gray-400 group-hover:text-gray-300 font-semibold tracking-wider uppercase">
                Détails <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}