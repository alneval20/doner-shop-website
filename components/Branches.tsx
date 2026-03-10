'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, ExternalLink, ShoppingCart } from 'lucide-react';

const branches = [
  {
    id: 1,
    name: 'Öncü Döner Söke Merkez',
    address: 'Cumhuriyet Mah. İstasyon Cad. No:45 Söke, Aydın',
    phone: '444 0 123',
    mapUrl: 'https://www.google.com/maps?q=Söke,Aydın',
  },
  {
    id: 2,
    name: 'Öncü Döner Aydın Merkez',
    address: 'Güzelhisar Mah. Adnan Menderes Blv. No:10 Aydın Merkez',
    phone: '444 0 124',
    mapUrl: 'https://www.google.com/maps?q=Aydın+Merkez',
  },
  {
    id: 3,
    name: 'Öncü Döner Kuşadası',
    address: 'Camikebir Mah. İnönü Blv. No:22 Kuşadası, Aydın',
    phone: '444 0 125',
    mapUrl: 'https://www.google.com/maps?q=Kuşadası',
  },
  {
    id: 4,
    name: 'Öncü Döner Nazilli',
    address: 'Altıntaş Mah. İstasyon Blv. No:5 Nazilli, Aydın',
    phone: '444 0 126',
    mapUrl: 'https://www.google.com/maps?q=Nazilli',
  },
];

export default function Branches() {
  return (
    <section id="branches" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-red-600 mb-4 block text-center">
            Size En Yakın Lezzet
          </span>
          <h2 className="font-display text-6xl uppercase leading-none text-center">
            Şubelerimiz
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {branches.map((branch, i) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 border border-gray-100 rounded-3xl hover:border-red-600/20 hover:shadow-2xl hover:shadow-red-600/5 transition-all duration-500 bg-[#fdfcfb]"
            >
              <div className="flex flex-col h-full">
                <div className="mb-6">
                  <h3 className="font-display text-3xl uppercase mb-4 group-hover:text-red-600 transition-colors">
                    {branch.name}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-1" />
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {branch.address}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Phone className="w-5 h-5 text-red-600 shrink-0" />
                      <a 
                        href={`tel:${branch.phone.replace(/\s/g, '')}`}
                        className="text-sm font-bold hover:text-red-600 transition-colors"
                      >
                        {branch.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border border-black text-[10px] uppercase font-bold tracking-widest hover:bg-black hover:text-white transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Haritada Gör
                  </a>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-red-600 text-white text-[10px] uppercase font-bold tracking-widest hover:bg-black transition-all shadow-lg shadow-red-600/20"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Bu Şubeden Sipariş Ver
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
