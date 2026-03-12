import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import ImageLightbox from './ImageLightbox';
import portfolioContent from '../content/portfolio.json';

const travauxImages = portfolioContent.travaux.map(item => item.image);
const travauxLabels = portfolioContent.travaux.map(item => item.label);
const signaletiqueImages = portfolioContent.signaletique.map(item => item.image);
const signaletiqueLabels = portfolioContent.signaletique.map(item => item.label);

function MosaicGallery({ images, labels, onImageClick, dark }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
      {images.map((img, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.04 * i }}
          className={`relative overflow-hidden cursor-pointer group ${
            i === 0 ? 'md:col-span-2 md:row-span-2' : ''
          }`}
          style={{ aspectRatio: i === 0 ? '1/1' : '4/3' }}
          onClick={() => onImageClick(i)}
        >
          <img
            src={img}
            alt={labels[i]}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className={`absolute inset-0 transition-all duration-500 group-hover:opacity-100 opacity-0 flex flex-col justify-end p-4 ${
            dark
              ? 'bg-gradient-to-t from-black/90 to-black/20'
              : 'bg-gradient-to-t from-black/80 to-transparent'
          }`}>
            <span className="text-white text-xs font-semibold tracking-wider">{labels[i]}</span>
            <div className="flex items-center gap-1 mt-1">
              <ZoomIn className="w-3 h-3 text-gray-300" />
              <span className="text-gray-300 text-xs">Voir</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function PortfolioSection() {
  const [lightbox, setLightbox] = useState({ images: [], index: null });

  const openLightbox = (images, index) => setLightbox({ images, index });
  const closeLightbox = () => setLightbox({ images: [], index: null });
  const prevImage = () => setLightbox(prev => ({ ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }));
  const nextImage = () => setLightbox(prev => ({ ...prev, index: (prev.index + 1) % prev.images.length }));

  return (
    <section id="realisations" className="relative">
      {/* Travaux */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-3">Portfolio</p>
              <h2 className="text-4xl md:text-5xl font-black text-[#0a0a0a]">Travaux & Rénovation</h2>
            </div>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">Nos chantiers en images — construction, rénovation et aménagement.</p>
          </motion.div>
          <MosaicGallery
            images={travauxImages}
            labels={travauxLabels}
            onImageClick={(i) => openLightbox(travauxImages, i)}
            dark={false}
          />
        </div>
      </div>

      {/* Signalétique */}
      <div className="bg-[#0a0a0a] py-24 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-16 bg-white"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 100%)' }}
        />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-3 inline-block border-b border-gray-700 pb-2">Expertise spéciale</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mt-3">Signalétique & Enseignes</h2>
            </div>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              Conception et réalisation d'enseignes, totems, lettrages de bâtiments et grandes signalisations sur mesure.
            </p>
          </motion.div>
          <MosaicGallery
            images={signaletiqueImages}
            labels={signaletiqueLabels}
            onImageClick={(i) => openLightbox(signaletiqueImages, i)}
            dark={true}
          />
        </div>
      </div>

      {lightbox.index !== null && (
        <ImageLightbox
          images={lightbox.images}
          currentIndex={lightbox.index}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
}