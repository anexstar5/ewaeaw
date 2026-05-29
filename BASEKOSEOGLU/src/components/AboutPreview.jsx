import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutPreview() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-[2.5rem] overflow-hidden">
              <img
                src="https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/21b1828d6_generated_58022245.png"
                alt="Farmer hands holding fresh hazelnuts"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Hakkımızda</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
              Üç Kuşaktır
              <br />
              Fındık <span className="text-accent">Tutkusu</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Köseoğlu ailesi üç nesildir fındık sektörünün içinde yer almaktadır.
              Ordu'nun Gürgentepe ilçesindeki verimli topraklarda yetişen en kaliteli fındıkları
              özenle seçiyor, modern tesislerimizde işliyor ve dünyaya ulaştırıyoruz.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Geçmişten gelen tecrübe ve deneyimimizi genç ve dinamik yapımızla harmanlayarak
              bölgemizin tanıtımına ve ekonomisine katkı sağlıyoruz. Kalite ve gıda güvenliği
              her zaman önceliğimizdir.
            </p>
            <Link
              to="/hakkimizda"
              className="inline-flex items-center gap-2 font-body text-sm font-semibold text-accent tracking-wider uppercase hover:gap-3 transition-all duration-300"
            >
              Daha Fazla <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}