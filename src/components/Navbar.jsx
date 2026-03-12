import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import contactContent from '../content/contact.json';

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a] text-gray-400 text-xs py-2 px-6 flex justify-end gap-6 border-b border-gray-800">
        <a href={`tel:${contactContent.phoneHref}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
          <Phone className="w-3 h-3" /> {contactContent.phone}
        </a>
        <a href={`mailto:${contactContent.email}`} className="hover:text-white transition-colors">{contactContent.email}</a>
      </div>

      {/* Main nav */}
      <nav className={`fixed top-8 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-[#0a0a0a]/98 backdrop-blur-md shadow-2xl top-0' : 'bg-[#0a0a0a]/80 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-0 flex items-stretch justify-between">
          <button onClick={() => scrollTo('#accueil')} className="flex items-center gap-3 py-4">
            <img
              src={contactContent.logo}
              alt={contactContent.companyName}
              className="h-12 w-auto"
            />
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-stretch">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 tracking-wide font-medium uppercase text-xs border-b-2 border-transparent hover:border-gray-400"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('#contact')}
              className="ml-4 my-3 px-6 bg-white text-black text-xs font-bold tracking-widest uppercase hover:bg-gray-200 transition-all duration-300"
            >
              Devis gratuit
            </button>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white p-2">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0a0a0a] border-t border-gray-800 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="text-gray-300 hover:text-white text-left text-sm tracking-widest uppercase font-medium py-3 border-b border-gray-900"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollTo('#contact')}
                  className="mt-4 px-6 py-3 bg-white text-black text-xs font-bold tracking-widest uppercase"
                >
                  Devis gratuit
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}