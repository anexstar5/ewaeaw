import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const products = [
  { name: 'Kabuklu Fındık', image: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/b93cee802_generated_214091eb.png' },
  { name: 'Natürel İç Fındık', image: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/9e6c114ac_generated_9cdba5a1.png' },
  { name: 'Kavrulmuş Fındık', image: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/b28082b46_generated_4578de4d.png' },
  { name: 'Fındık Unu', image: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/5c48bd882_generated_3de4abd0.png' },
];

export default function ProductsPreview() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Ürünlerimiz</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
              Premium Fındık<br />Ürünleri
            </h2>
          </div>
          <Link
            to="/urunler"
            className="hidden md:inline-flex items-center gap-2 font-body text-sm font-semibold text-accent tracking-wider uppercase hover:gap-3 transition-all duration-300"
          >
            Tümünü Gör <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[2rem] bg-secondary aspect-square mb-4">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground text-center">{p.name}</h3>
            </motion.div>
          ))}
        </div>

        <div className="md:hidden mt-8 text-center">
          <Link
            to="/urunler"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-accent tracking-wider uppercase"
          >
            Tümünü Gör <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}