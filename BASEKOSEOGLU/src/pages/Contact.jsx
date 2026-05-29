import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await base44.entities.ContactMessage.create(form);
    setSending(false);
    setSent(true);
  };

  return (
    <div className="font-body">
      <Navbar />
      <div className="pt-20">
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
                <p className="font-body text-accent text-sm tracking-[0.3em] uppercase mb-4">İletişim</p>
                <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6">
                  Bizimle <span className="text-accent">İletişime</span> Geçin
                </h1>
                <p className="font-body text-muted-foreground text-lg leading-relaxed mb-12">
                  Fındık alım-satım, fiyat bilgisi veya genel sorularınız için
                  bizimle iletişime geçebilirsiniz.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <Phone size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="font-body text-xs text-muted-foreground uppercase tracking-wider">Telefon</p>
                      <a href="tel:+905001234567" className="font-body text-foreground font-medium">+90 500 123 45 67</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <Mail size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="font-body text-xs text-muted-foreground uppercase tracking-wider">E-posta</p>
                      <a href="mailto:info@koseoglufindik.com" className="font-body text-foreground font-medium">info@koseoglufindik.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <MapPin size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="font-body text-xs text-muted-foreground uppercase tracking-wider">Adres</p>
                      <p className="font-body text-foreground font-medium">Gürgentepe, Ordu / Türkiye</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                {sent ? (
                  <div className="bg-secondary rounded-[2rem] p-12 flex flex-col items-center justify-center min-h-[400px] text-center">
                    <CheckCircle size={48} className="text-accent mb-4" />
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Mesajınız Alındı</h3>
                    <p className="font-body text-muted-foreground">En kısa sürede sizinle iletişime geçeceğiz.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="bg-secondary rounded-[2rem] p-8 md:p-12 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Ad Soyad *</label>
                        <Input
                          required
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          className="bg-background border-border rounded-xl h-12"
                        />
                      </div>
                      <div>
                        <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">E-posta *</label>
                        <Input
                          type="email"
                          required
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                          className="bg-background border-border rounded-xl h-12"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Telefon</label>
                        <Input
                          value={form.phone}
                          onChange={e => setForm({ ...form, phone: e.target.value })}
                          className="bg-background border-border rounded-xl h-12"
                        />
                      </div>
                      <div>
                        <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Konu</label>
                        <Input
                          value={form.subject}
                          onChange={e => setForm({ ...form, subject: e.target.value })}
                          className="bg-background border-border rounded-xl h-12"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Mesaj *</label>
                      <Textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        className="bg-background border-border rounded-xl resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={sending}
                      className="w-full h-12 rounded-xl bg-accent text-accent-foreground font-body font-semibold text-sm tracking-wider uppercase hover:brightness-110"
                    >
                      {sending ? 'Gönderiliyor...' : (
                        <span className="flex items-center gap-2">Gönder <Send size={16} /></span>
                      )}
                    </Button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}