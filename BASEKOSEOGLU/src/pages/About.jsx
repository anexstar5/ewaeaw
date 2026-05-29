import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StatsSection from '../components/StatsSection';
import TimelineSection from '../components/TimelineSection';
import { motion } from 'framer-motion';
import { Shield, Leaf, Users } from 'lucide-react';

const values = [
  { icon: Shield, title: 'Kalite & Güvenlik', desc: 'Üretim öncesi, süreci ve sonrası bütün aşamaları takip ediyor, ulusal ve uluslararası standartlara uygun ürünler üretiyoruz.' },
  { icon: Leaf, title: 'Çevresel Sorumluluk', desc: 'Enerji verimliliği geliştirerek gelecek nesillere daha yaşanabilir bir çevre sağlamak için çalışıyoruz.' },
  { icon: Users, title: 'Toplumsal Katkı', desc: 'Tarımla uğraşan insanların daha iyi bir yaşam standardına ulaşması için çabalıyoruz.' },
];

export default function About() {
  return (
    <div className="font-body">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <img
            src="https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/6f372aac0_generated_5ec71fb9.png"
            alt="Modern hazelnut processing factory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 flex items-center">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Hakkımızda</p>
                <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground">
                  Köseoğlu<br /><span className="text-accent">Fındık</span>
                </h1>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  Üç Nesil,<br />Bir <span className="text-accent">Tutku</span>
                </h2>
                <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
                  <p>
                    Köseoğlu ailesi üç nesildir fındık sektörünün içinde bulunmaktadır.
                    Çalışmalarımızı kabuklu, kabuksuz ve natürel iç fındık olarak
                    Ordu Gürgentepe'de bulunan modern tesislerimizde sürdürmekteyiz.
                  </p>
                  <p>
                    25.000 m² toplam alan üzerine kurulu tesislerimizde, 20.000 m²'si kapalı
                    alan olup, yıllık 20.000 ton üzerinde işleme kapasitesine sahibiz.
                  </p>
                  <p>
                    Geçmişten gelen tecrübe ve deneyimimizi genç ve dinamik yapımızla harmanlayarak
                    bölgemizin tanıtımına ve ekonomisine katkı sağlıyoruz.
                    Müşteri odaklı, yasalara uygun ve özgün ürünler üretmek temel ilkemizdir.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                <div className="rounded-[2.5rem] overflow-hidden">
                  <img
                    src="https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/21b1828d6_generated_58022245.png"
                    alt="Farmer with fresh hazelnuts"
                    className="w-full h-80 lg:h-[500px] object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Değerlerimiz</p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
                Sürdürülebilir <span className="text-accent">Üretim</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="bg-background rounded-[2rem] p-8"
                  >
                    <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-5">
                      <Icon size={24} className="text-accent" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{v.title}</h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <StatsSection />
        <TimelineSection />
      </div>
      <Footer />
    </div>
  );
}