import { motion } from 'framer-motion';

export default function OrchardSection() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <img
        src="https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/36535f194_generated_ac6c37b5.png"
        alt="Misty hazelnut orchard at dawn in Ordu"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl px-6"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Karadeniz'in Bereketli Toprakları
          </h2>
          <p className="font-body text-primary-foreground/70 text-lg md:text-xl leading-relaxed">
            Ordu ili Gürgentepe yöresinin eşsiz iklimi ve verimli toprakları,
            dünya standartlarında fındık üretiminin temelini oluşturur.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
