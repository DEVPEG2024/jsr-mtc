import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import contactContent from '../content/contact.json';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="relative bg-[#f7f7f7] overflow-hidden">
      {/* Top diagonal */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-[#0a0a0a]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 100%)' }} />

      <div className="max-w-7xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">Parlons de votre projet</p>
          <h2 className="text-4xl md:text-5xl font-black text-[#0a0a0a] mb-4">Demandez un devis gratuit</h2>
          <div className="w-12 h-1 bg-[#0a0a0a] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 shadow-2xl">
          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-[#0a0a0a] p-10 flex flex-col justify-between"
          >
            <div>
              <img
                src={contactContent.logo}
                alt={contactContent.companyName}
                className="h-16 w-auto mb-8"
              />
              <h3 className="text-2xl font-black text-white mb-4">{contactContent.companyName}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                {contactContent.tagline}
              </p>
            </div>

            <div className="space-y-6">
              <a href={`tel:${contactContent.phoneHref}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-gray-700 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all">
                  <Phone className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" strokeWidth={1.5} />
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors text-sm">{contactContent.phone}</span>
              </a>
              <a href={`mailto:${contactContent.email}`} className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-gray-700 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all">
                  <Mail className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" strokeWidth={1.5} />
                </div>
                <span className="text-gray-300 group-hover:text-white transition-colors text-sm">{contactContent.email}</span>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-gray-700 flex items-center justify-center mt-0.5 shrink-0">
                  <MapPin className="w-4 h-4 text-gray-500" strokeWidth={1.5} />
                </div>
                <span className="text-gray-500 text-sm leading-relaxed">{contactContent.addressLine1}<br />{contactContent.addressLine2}</span>
              </div>
            </div>
          </motion.div>

          {/* Right panel - form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white p-10"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <CheckCircle className="w-16 h-16 text-green-500 mb-6" strokeWidth={1} />
                <h3 className="text-2xl font-black text-[#0a0a0a] mb-3">Demande envoyée !</h3>
                <p className="text-gray-500">Nous vous recontacterons sous 48h.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-black text-[#0a0a0a] mb-6">Votre demande de devis</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    placeholder="Votre nom *"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 border-gray-200 focus:border-[#0a0a0a] rounded-none text-sm bg-gray-50"
                  />
                  <Input
                    type="email"
                    placeholder="Votre email *"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-12 border-gray-200 focus:border-[#0a0a0a] rounded-none text-sm bg-gray-50"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    type="tel"
                    placeholder="Téléphone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-12 border-gray-200 focus:border-[#0a0a0a] rounded-none text-sm bg-gray-50"
                  />
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="h-12 border border-gray-200 focus:border-[#0a0a0a] rounded-none text-sm bg-gray-50 px-3 text-gray-600 focus:outline-none"
                  >
                    <option value="">Service souhaité</option>
                    <option>Rénovation du bâtiment</option>
                    <option>Aménagement intérieur & extérieur</option>
                    <option>Signalétique</option>
                    <option>Espaces verts</option>
                    <option>Maçonnerie</option>
                    <option>Dépannage d'urgence</option>
                    <option>Serrurerie</option>
                    <option>Conciergerie</option>
                    <option>Menuiserie</option>
                    <option>Réparation sinistres</option>
                  </select>
                </div>
                <Textarea
                  placeholder="Décrivez votre projet en détail... *"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="border-gray-200 focus:border-[#0a0a0a] rounded-none text-sm resize-none bg-gray-50"
                />
                <button
                  type="submit"
                  className="w-full h-14 bg-[#0a0a0a] hover:bg-gray-800 text-white font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-3 transition-all duration-300 group"
                >
                  <Send className="w-4 h-4" />
                  Envoyer ma demande
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}