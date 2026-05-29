import { motion } from 'framer-motion';

const prices = [
  { label: '09-11 mm İç Fındık', unit: 'KG', price: '₺280,00' },
  { label: '11-13 mm İç Fındık', unit: 'KG', price: '₺427,00' },
  { label: '13-15 mm İç Fındık', unit: 'KG', price: '₺476,00' },
  { label: 'Fındık Kabuğu', unit: 'KG', price: '₺7,00' },
  { label: '50 Randıman Brüt', unit: '', price: '₺185,00' },
];

export default function PriceBoard() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Güncel Fiyatlar</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Fabrika Günlük
              <br />
              <span className="text-accent">Alış Fiyatları</span>
            </h2>
            <p className="font-body text-primary-foreground/60 leading-relaxed mb-6">
              Fındık fiyatlarımız piyasa koşullarına göre güncellenmektedir.
              Güncel fiyat bilgisi için bizimle iletişime geçebilirsiniz.
            </p>
            <p className="font-body text-xs text-primary-foreground/40">
              Not: Fındık fiyatlarımız değişmediği sürece bir önceki fiyat geçerlidir.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-[2rem] p-8"
          >
            <div className="space-y-0">
              {prices.map((item, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between py-4 ${
                    i < prices.length - 1 ? 'border-b border-primary-foreground/10' : ''
                  }`}
                >
                  <div>
                    <span className="font-body text-sm text-primary-foreground/80">{item.label}</span>
                    {item.unit && (
                      <span className="font-body text-xs text-primary-foreground/40 ml-2">{item.unit}</span>
                    )}
                  </div>
                  <span className="font-heading text-xl font-bold text-accent">{item.price}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

