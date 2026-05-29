import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <img
          src="https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/a1302451a_generated_bf861a91.png"
          alt="Premium hazelnuts macro photography"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-6">
            Ordu · Gürgentepe · Karadeniz
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-[0.95] mb-8">
            Toprağın
            <br />
            <span className="text-accent">Altın</span>
            <br />
            Hazinesi
          </h1>
          <p className="font-body text-primary-foreground/70 text-lg md:text-xl leading-relaxed max-w-lg mb-10">
            Üç kuşaktır Karadeniz'in verimli topraklarından dünyaya açılan kapınız.
            En kaliteli fındığı üretiyor, işliyor ve sizlere ulaştırıyoruz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/urunler"
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground font-body font-semibold text-sm tracking-wider uppercase px-8 py-4 rounded-full hover:brightness-110 transition-all duration-300"
            >
              Ürünlerimiz <ArrowRight size={18} />
            </Link>
            <Link
              to="/iletisim"
              className="inline-flex items-center justify-center gap-2 border border-primary-foreground/30 text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase px-8 py-4 rounded-full hover:bg-primary-foreground/10 transition-all duration-300"
            >
              Fiyat Alın
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}