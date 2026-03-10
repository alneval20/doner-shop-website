'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 0.03, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="font-display text-[40vw] leading-none uppercase"
        >
          DONER
        </motion.h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 bg-red-600 text-white text-[10px] uppercase tracking-[0.3em] font-bold mb-6">
            Efsane Lezzet
          </span>
          <h2 className="font-display text-7xl md:text-9xl leading-[0.85] uppercase mb-8">
            Gerçek <br />
            <span className="text-red-600">Döner</span> <br />
            Keyfi
          </h2>
          <p className="text-lg text-gray-600 max-w-md mb-10 leading-relaxed">
            1990&apos;dan beri değişmeyen geleneksel reçetemiz ve en taze malzemelerimizle, dönerin en saf halini sunuyoruz.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/siparis-ver">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-black text-white uppercase tracking-widest text-xs font-bold hover:bg-red-600 transition-colors cursor-pointer"
              >
                Hemen Sipariş Ver
              </motion.button>
            </Link>
            <Link href="/#menu">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 border border-black uppercase tracking-widest text-xs font-bold hover:bg-black hover:text-white transition-all cursor-pointer"
              >
                Menüyü İncele
              </motion.button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative aspect-square"
        >
          <div className="absolute inset-0 bg-red-600/10 rounded-full blur-3xl" />
          <Image
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop"
            alt="Öncü Döner Restoran"
            fill
            className="object-cover rounded-2xl shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          
          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 -right-6 bg-white p-6 rounded-full shadow-xl border border-gray-100 hidden md:block"
          >
            <div className="text-center">
              <span className="block font-display text-3xl leading-none">100%</span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Dana Eti</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">Keşfet</span>
        <div className="w-px h-12 bg-gradient-to-b from-gray-300 to-transparent" />
      </motion.div>
    </section>
  );
}
