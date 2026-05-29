import { motion } from 'framer-motion';
import { TreePine, Factory, FlaskConical, Truck } from 'lucide-react';

const steps = [
  { icon: TreePine, title: 'Hasat', desc: 'Ağustos-Eylül aylarında Gürgentepe bahçelerinden özenle toplanan fındıklar.' },
  { icon: Factory, title: 'İşleme', desc: 'Modern tesislerimizde kırma, kavurma ve kalibrasyon işlemleri.' },
  { icon: FlaskConical, title: 'Kalite Kontrol', desc: 'Nem, yağ oranı ve boyut testleri ile uluslararası standartlara uygunluk.' },
  { icon: Truck, title: 'Sevkiyat', desc: 'İç ve dış pazara güvenli ambalajlama ile hızlı teslimat.' },
];

export default function TimelineSection() {
  return (
    <section className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Süreç</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Topraktan <span className="text-accent">Sofraya</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                  <Icon size={28} className="text-accent" />
                </div>
                <div className="font-body text-xs text-accent tracking-[0.2em] uppercase mb-2">
                  0{i + 1}
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}