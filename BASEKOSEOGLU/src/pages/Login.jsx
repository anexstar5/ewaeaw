import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await base44.auth.loginViaEmailPassword(email, password);
      window.location.href = '/';
    } catch (err) {
      setError(err.message || 'Giriş başarısız');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 font-body">
      <div className="w-full max-w-md">
        <h1 className="font-heading text-4xl font-bold text-center mb-2">KÖSEOĞLU <span className="text-accent">FINDIK</span></h1>
        <p className="text-center text-muted-foreground text-sm mb-8">Yönetim Paneline Giriş</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-destructive text-sm text-center">{error}</p>}
          <Input placeholder="E-posta" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="h-12 rounded-xl" />
          <Input placeholder="Şifre" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="h-12 rounded-xl" />
          <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-accent text-accent-foreground font-semibold">
            {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
          </Button>
        </form>
        <div className="flex justify-between mt-4 text-sm">
          <Link to="/forgot-password" className="text-muted-foreground hover:text-foreground">Şifremi Unuttum</Link>
          <Link to="/register" className="text-accent hover:underline">Kayıt Ol</Link>
        </div>
        <button
          onClick={() => base44.auth.loginWithProvider('google', '/')}
          className="w-full mt-4 h-12 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-secondary transition-colors"
        >
          Google ile Giriş Yap
        </button>
      </div>
    </div>
  );
}