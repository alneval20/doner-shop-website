import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Features from '@/components/Features';
import Branches from '@/components/Branches';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Menu />
      <Features />
      <Branches />
      <Contact />
      
      {/* CTA Section */}
      <section className="py-24 bg-red-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-display text-5xl md:text-7xl uppercase mb-8">
            Acıktın mı? <br /> Hemen Sipariş Ver!
          </h2>
          <p className="text-xl mb-12 opacity-90">
            En yakın şubemizden sıcak ve taze dönerin kapına gelsin.
          </p>
          <Link href="/siparis-ver">
            <button className="px-12 py-6 bg-white text-red-600 font-display text-2xl uppercase hover:bg-black hover:text-white transition-all transform hover:scale-105 cursor-pointer">
              Sipariş Ver
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
