import { motion } from 'framer-motion';

const stats = [
  { value: '3', label: 'Kuşaktır Sektörde' },
  { value: '20.000+', label: 'Ton/Yıl Kapasite' },
  { value: '25.000', label: 'm² Tesis Alanı' },
  { value: '50+', label: 'Yıllık Deneyim' },
];

export default function StatsSection() {
  return (
    <section className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-heading text-4xl md:text-5xl font-bold text-accent mb-2">{s.value}</div>
              <div className="font-body text-sm text-muted-foreground tracking-wide">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}