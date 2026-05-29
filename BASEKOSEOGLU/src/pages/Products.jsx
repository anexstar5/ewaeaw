import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';

const defaultProducts = [
  { id: 1, name: 'Kabuklu Fındık', category: 'Kabuklu Fındık', description: 'Ordu Gürgentepe yöresinin en kaliteli kabuklu fındığı. Dolgun taneli, yüksek randımanlı.', image_url: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/b93cee802_generated_214091eb.png' },
  { id: 2, name: 'Natürel İç Fındık', category: 'Natürel İç Fındık', description: 'Kırma tesisimizde özenle ayrıştırılan, doğal iç fındık. 09-15mm arası kalibrasyon seçenekleri.', image_url: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/9e6c114ac_generated_9cdba5a1.png' },
  { id: 3, name: 'Kavrulmuş İç Fındık', category: 'Kavrulmuş Fındık', description: 'Özel kavurma teknolojisi ile işlenen, aroması korunan kavrulmuş iç fındık.', image_url: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/b28082b46_generated_4578de4d.png' },
  { id: 4, name: 'Fındık Unu', category: 'Fındık Unu', description: 'İnce öğütülmüş fındık unu. Pastacılık ve gıda sanayi için ideal.', image_url: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/5c48bd882_generated_3de4abd0.png' },
  { id: 5, name: 'Kıyılmış Fındık', category: 'Kıyılmış Fındık', description: 'Farklı boyutlarda kıyılmış fındık çeşitleri. Çikolata ve pastacılık sektörü için.', image_url: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/b28082b46_generated_4578de4d.png' },
  { id: 6, name: 'Beyazlatılmış Fındık', category: 'Beyazlatılmış Fındık', description: 'Zarı ayrıştırılmış beyazlatılmış iç fındık. Görsel kalite gerektiren ürünler için.', image_url: 'https://media.base44.com/images/public/6a14a2e4cdf1f1680f9ef7ef/9e6c114ac_generated_9cdba5a1.png' },
];

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await base44.entities.Product.list('order', 50);
      setProducts(data.length > 0 ? data : defaultProducts);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="font-body">
      <Navbar />
      <div className="pt-20">
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">Ürünlerimiz</p>
              <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6">
                Fındık <span className="text-accent">Ürünleri</span>
              </h1>
              <p className="font-body text-muted-foreground text-lg max-w-2xl leading-relaxed">
                Karadeniz'in özenle seçilmiş fındıklarını modern tesislerimizde
                uzmanlıkla işliyoruz. Kabuklu fındıktan fındık ununa kadar geniş ürün yelpazemizi keşfedin.
              </p>
            </motion.div>

            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 border-4 border-secondary border-t-accent rounded-full animate-spin" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}