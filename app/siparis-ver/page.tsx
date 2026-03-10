'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShoppingBag, Phone, MapPin, Clock } from 'lucide-react';

export default function OrderPage() {
  return (
    <main className="relative bg-[#fdfcfb]">
      <Navbar />
      
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-6xl md:text-8xl uppercase mb-6">Sipariş Ver</h1>
            <p className="text-xl text-gray-600">Öncü Döner lezzeti bir tık uzağınızda.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Online Order */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center text-center group hover:border-red-600 transition-colors"
            >
              <div className="w-20 h-20 bg-red-600 text-white rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <ShoppingBag size={40} />
              </div>
              <h2 className="font-display text-3xl uppercase mb-4">Online Sipariş</h2>
              <p className="text-gray-600 mb-8">Yemeksepeti, GetirYemek veya Trendyol Yemek üzerinden hemen sipariş verin.</p>
              <div className="flex flex-col gap-3 w-full">
                <button className="w-full py-4 bg-[#ea0029] text-white font-bold rounded-lg hover:opacity-90 transition-opacity">Yemeksepeti</button>
                <button className="w-full py-4 bg-[#5d3ebd] text-white font-bold rounded-lg hover:opacity-90 transition-opacity">GetirYemek</button>
                <button className="w-full py-4 bg-[#ff6000] text-white font-bold rounded-lg hover:opacity-90 transition-opacity">Trendyol Yemek</button>
              </div>
            </motion.div>

            {/* Phone Order */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-black text-white p-10 rounded-2xl shadow-xl flex flex-col items-center text-center group hover:bg-red-600 transition-colors"
            >
              <div className="w-20 h-20 bg-white text-black rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Phone size={40} />
              </div>
              <h2 className="font-display text-3xl uppercase mb-4">Telefonla Sipariş</h2>
              <p className="text-gray-300 mb-8">Bizi arayın, en taze dönerinizi kapınıza getirelim.</p>
              <div className="text-4xl font-display mb-8">444 0 123</div>
              <div className="space-y-4 text-sm text-gray-400 w-full text-left">
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-red-500" />
                  <span>Çalışma Saatleri: 10:00 - 22:00</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-red-500" />
                  <span>Tüm Türkiye&apos;de 100+ Şube</span>
                </div>
              </div>
              <button className="mt-auto w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors">Hemen Ara</button>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
