'use client';

import { motion } from 'motion/react';
import { Phone, MapPin, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#fdfcfb]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-red-600 mb-4 block">
            Bize Ulaşın
          </span>
          <h2 className="font-display text-6xl uppercase leading-none">
            İletişim & <br /> Konum
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <Phone className="w-8 h-8 text-red-600 mb-4" />
                <h4 className="font-display text-xl uppercase mb-2">Telefon</h4>
                <p className="text-gray-500 text-sm mb-4">Sipariş ve bilgi için arayın.</p>
                <a href="tel:4440123" className="text-xl font-bold hover:text-red-600 transition-colors">
                  444 0 123
                </a>
              </div>

              <div className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <Clock className="w-8 h-8 text-red-600 mb-4" />
                <h4 className="font-display text-xl uppercase mb-2">Çalışma Saatleri</h4>
                <p className="text-gray-500 text-sm mb-4">Haftanın her günü hizmetinizdeyiz.</p>
                <p className="text-xl font-bold">10:00 – 23:00</p>
              </div>

              <div className="p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow md:col-span-2">
                <MapPin className="w-8 h-8 text-red-600 mb-4" />
                <h4 className="font-display text-xl uppercase mb-2">Adres</h4>
                <p className="text-gray-500 text-sm mb-2">Lezzetin kalbi Söke&apos;de.</p>
                <p className="text-lg font-medium">Cumhuriyet Mah. İstasyon Cad. No:45 Söke, Aydın</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/905000000000"
                target="_blank"
                className="flex-1 flex items-center justify-center gap-3 bg-[#25D366] text-white py-5 rounded-xl font-bold uppercase tracking-widest text-sm shadow-lg shadow-green-200"
              >
                <MessageCircle className="w-6 h-6" />
                WhatsApp Hızlı Sipariş
              </motion.a>
              
              <div className="flex gap-4">
                <motion.a
                  whileHover={{ y: -5 }}
                  href="#"
                  className="w-16 h-16 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#E1306C] transition-colors shadow-sm"
                >
                  <Instagram className="w-8 h-8" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -5 }}
                  href="#"
                  className="w-16 h-16 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#1877F2] transition-colors shadow-sm"
                >
                  <Facebook className="w-8 h-8" />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white relative"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.786542614761!2d27.4042213!3d37.7533333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14be95908973699b%3A0x7d9f9f9f9f9f9f9f!2zU8O2a2UsIEF5ZMSxbg!5e0!3m2!1str!2str!4v1710000000000!5m2!1str!2str"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-700"
            ></iframe>
            <div className="absolute bottom-6 left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Konumumuz</p>
                <p className="font-display text-lg uppercase">Söke, Aydın</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
