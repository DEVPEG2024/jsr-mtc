import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import contactContent from '../content/contact.json';

export default function FooterSection() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <img
              src={contactContent.logo}
              alt={contactContent.companyName}
              className="h-16 w-auto mb-6"
            />
            <p className="text-gray-600 text-sm leading-relaxed max-w-xs mb-6">
              {contactContent.footerDescription}
            </p>
            <div className="flex gap-3">
              {['Facebook', 'Instagram', 'LinkedIn'].map(social => (
                <span key={social} className="w-9 h-9 border border-gray-800 flex items-center justify-center text-gray-600 hover:border-gray-500 hover:text-gray-300 transition-all cursor-pointer text-xs">
                  {social[0]}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-6">Navigation</h4>
            <div className="space-y-3">
              {[
                { label: 'Accueil', href: '#accueil' },
                { label: 'À propos', href: '#apropos' },
                { label: 'Services', href: '#services' },
                { label: 'Réalisations', href: '#realisations' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="block text-gray-600 hover:text-gray-300 transition-colors text-sm"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-wider uppercase text-xs mb-6">Contact</h4>
            <div className="space-y-4">
              <a href={`tel:${contactContent.phoneHref}`} className="flex items-center gap-3 text-gray-600 hover:text-gray-300 transition-colors text-sm">
                <Phone className="w-4 h-4 shrink-0" />{contactContent.phone}
              </a>
              <a href={`mailto:${contactContent.email}`} className="flex items-center gap-3 text-gray-600 hover:text-gray-300 transition-colors text-sm">
                <Mail className="w-4 h-4 shrink-0" />{contactContent.email}
              </a>
              <div className="flex items-start gap-3 text-gray-600 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                {contactContent.addressLine1}<br />{contactContent.addressLine2}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-xs tracking-wider">
            © {new Date().getFullYear()} JSR MTC – Multi Travaux Concept. Tous droits réservés.
          </p>
          <p className="text-gray-800 text-xs">Saxon, Valais – Suisse</p>
        </div>
      </div>
    </footer>
  );
}