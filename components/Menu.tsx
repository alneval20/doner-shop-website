'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

const categories = ['Tümü', 'Dürüm', 'Porsiyon', 'İçecekler', 'Tatlılar'];
// ... (rest of menuItems remains same)
const menuItems = [
  {
    id: 1,
    name: 'Öncü Dürüm',
    description: 'Özel soslu lavaş, bol döner, turşu ve patates.',
    price: '120 TL',
    category: 'Dürüm',
    image: 'https://i.pinimg.com/736x/66/a3/7b/66a37b2432bf1cb9aa277bb18aff0bc7.jpg',
  },
  {
    id: 2,
    name: 'Zurna Dürüm',
    description: '70cm dev lavaş, ekstra sos ve bol malzeme.',
    price: '180 TL',
    category: 'Dürüm',
    image: 'https://i.pinimg.com/736x/37/64/87/37648797115b6c41fe2c2afda620e4f1.jpg',
  },
  {
    id: 3,
    name: 'İskender',
    description: 'Tereyağlı pide, özel domates sos ve yoğurt ile.',
    price: '240 TL',
    category: 'Porsiyon',
    image: 'https://i.pinimg.com/736x/fc/4f/91/fc4f915809e7dd85391970caaebb6d61.jpg',
  },
  {
    id: 4,
    name: 'Pilav Üstü Döner',
    description: 'Tereyağlı pirinç pilavı üzerinde yaprak döner.',
    price: '210 TL',
    category: 'Porsiyon',
    image: 'https://i.pinimg.com/736x/27/f3/87/27f38780fd5e5c64bac632fc8a683e8f.jpg',
  },
  {
    id: 5,
    name: 'Ayran',
    description: 'Bol köpüklü geleneksel yayık ayranı.',
    price: '30 TL',
    category: 'İçecekler',
    image: 'https://i.pinimg.com/1200x/c8/d5/42/c8d5420098b13bdd214736356396c56c.jpg',
  },
  {
    id: 6,
    name: 'Künefe',
    description: 'Sıcak şerbetli, bol peynirli ve antep fıstıklı.',
    price: '110 TL',
    category: 'Tatlılar',
    image: 'https://i.pinimg.com/736x/8b/da/b4/8bdab4ead99cebeb8bc0f0630f4c0bd9.jpg',
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const filteredItems = activeCategory === 'Tümü' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-red-600 mb-4 block">
              Lezzet Seçenekleri
            </span>
            <h2 className="font-display text-6xl uppercase leading-none">
              Menümüzü <br /> Keşfedin
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-[10px] uppercase tracking-widest font-bold transition-all border ${
                  activeCategory === cat 
                    ? 'bg-black text-white border-black' 
                    : 'bg-transparent text-gray-400 border-gray-100 hover:border-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col h-full"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-gray-50">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 font-display text-lg">
                    {item.price}
                  </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-display text-2xl uppercase">{item.name}</h3>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mt-2">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-grow">
                  {item.description}
                </p>
                
                <Link href="/siparis-ver" className="mt-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-black text-white text-[10px] uppercase tracking-widest font-bold hover:bg-red-600 transition-colors cursor-pointer"
                  >
                    Hemen Sipariş Ver
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
