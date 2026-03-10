'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ShieldCheck, Zap, Heart, Award } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'Güvenilir Et',
    description: 'Tüm etlerimiz helal sertifikalı ve veteriner kontrolünden geçmiş yerli besidir.',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Hızlı Servis',
    description: 'Sıcak ve taze lezzeti en kısa sürede kapınıza ulaştırıyoruz.',
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Geleneksel Reçete',
    description: '30 yılı aşkın tecrübemizle değişmeyen o efsane sos ve baharat karışımı.',
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: 'Yüksek Kalite',
    description: 'Hijyen standartlarımızdan ödün vermeden, en kaliteli malzemeleri kullanıyoruz.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[#1a1a1a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-red-600 mb-6 block">
              Neden Biz?
            </span>
            <h2 className="font-display text-6xl md:text-7xl uppercase leading-[0.9] mb-12">
              Lezzetin <br /> <span className="text-red-600">Öncüsü</span> <br /> Olmamızın Sırrı
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="font-display text-xl uppercase mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-10 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://i.pinimg.com/1200x/49/ed/ef/49edefad62db477197e8ccbfb59316de.jpg"
                alt="Chef preparing doner"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10">
                <p className="font-display text-4xl uppercase">Ustalıkla <br /> Hazırlanır</p>
              </div>
            </motion.div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-t-2 border-r-2 border-red-600/30" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border-b-2 border-l-2 border-red-600/30" />
          </div>
        </div>
      </div>
    </section>
  );
}
