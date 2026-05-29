import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try { await base44.auth.resetPasswordRequest(email); } catch {}
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 font-body">
      <div className="w-full max-w-md">
        <h1 className="font-heading text-4xl font-bold text-center mb-2">KÖSEOĞLU <span className="text-accent">FINDIK</span></h1>
        <p className="text-center text-muted-foreground text-sm mb-8">Şifre Sıfırlama</p>
        {sent ? (
          <div className="text-center space-y-4">
            <p className="text-muted-foreground">Şifre sıfırlama bağlantısı e-postanıza gönderildi.</p>
            <Link to="/login" className="text-accent text-sm">Giriş sayfasına dön</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input placeholder="E-posta adresiniz" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="h-12 rounded-xl" />
            <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-accent text-accent-foreground font-semibold">
              {loading ? 'Gönderiliyor...' : 'Sıfırlama Bağlantısı Gönder'}
            </Button>
            <Link to="/login" className="block text-center text-sm text-muted-foreground">Giriş sayfasına dön</Link>
          </form>
        )}
      </div>
    </div>
  );
}