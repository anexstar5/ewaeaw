import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-heading text-3xl font-bold mb-4">
              KÖSEOĞLU<span className="text-accent"> FINDIK</span>
            </h3>
            <p className="font-body text-sm leading-relaxed opacity-70">
              Karadeniz'in verimli topraklarından sofralarınıza, üç kuşaktır süren fındık geleneği.
              Kalite, güven ve lezzet bir arada.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-xl font-semibold mb-4">Hızlı Bağlantılar</h4>
            <div className="space-y-2">
              {[
                { to: '/', label: 'Ana Sayfa' },
                { to: '/urunler', label: 'Ürünler' },
                { to: '/hakkimizda', label: 'Hakkımızda' },
                { to: '/iletisim', label: 'İletişim' },
              ].map(l => (
                <Link key={l.to} to={l.to} className="block font-body text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-xl font-semibold mb-4">İletişim</h4>
            <div className="space-y-3">
              <a href="tel:+905001234567" className="flex items-center gap-3 font-body text-sm opacity-70 hover:opacity-100">
                <Phone size={16} /> +90 500 123 45 67
              </a>
              <a href="mailto:info@koseoglufindik.com" className="flex items-center gap-3 font-body text-sm opacity-70 hover:opacity-100">
                <Mail size={16} /> info@koseoglufindik.com
              </a>
              <div className="flex items-start gap-3 font-body text-sm opacity-70">
                <MapPin size={16} className="mt-0.5 shrink-0" /> Ordu / Gürgentepe, Türkiye
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 text-center">
          <p className="font-body text-xs opacity-50">
            © {new Date().getFullYear()} Köseoğlu Fındık. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}