'use client';

import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter, Phone, Clock, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <span className="font-display text-3xl tracking-tighter text-red-600">ÖNCÜ</span>
              <span className="font-display text-3xl tracking-tighter">DÖNER</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-8">
              Lezzetin öncüsü olarak, geleneksel döner keyfini modern bir dokunuşla sofralarınıza taşıyoruz.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3, color: '#dc2626' }}
                  className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase mb-8 tracking-widest">Hızlı Linkler</h4>
            <ul className="space-y-4">
              {['Anasayfa', 'Menü', 'Hakkımızda', 'Şubelerimiz', 'Franchise'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-red-600 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase mb-8 tracking-widest">İletişim</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-red-600 shrink-0" />
                <span className="text-sm text-gray-500">Cumhuriyet Mah. İstasyon Cad. No:45 Söke, Aydın</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-red-600 shrink-0" />
                <span className="text-sm text-gray-500">444 0 123</span>
              </li>
              <li className="flex items-center gap-4">
                <Clock className="w-5 h-5 text-red-600 shrink-0" />
                <span className="text-sm text-gray-500">10:00 – 23:00</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase mb-8 tracking-widest">Bülten</h4>
            <p className="text-sm text-gray-500 mb-6">Kampanyalardan haberdar olmak için abone olun.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="w-full px-4 py-4 bg-gray-50 border-none text-sm focus:ring-2 focus:ring-red-600 outline-none"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-black text-white text-[10px] uppercase font-bold tracking-widest hover:bg-red-600 transition-colors">
                Katıl
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">
            © 2024 Öncü Döner. Tüm Hakları Saklıdır.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-black">Gizlilik Politikası</a>
            <a href="#" className="text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-black">Kullanım Şartları</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
