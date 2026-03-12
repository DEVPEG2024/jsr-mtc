import React from 'react';
import { motion } from 'framer-motion';
import statsContent from '../content/stats.json';

const stats = statsContent.stats;

export default function StatsBar() {
  return (
    <section className="relative bg-[#0a0a0a] border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className={`py-10 px-8 text-center ${i < stats.length - 1 ? 'border-r border-gray-800' : ''} border-b md:border-b-0 border-gray-800`}
            >
              <div className="text-4xl font-black text-white mb-2" style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #C0C0C0 50%, #8a8a8a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                {stat.number}
              </div>
              <div className="text-xs text-gray-500 tracking-widest uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}