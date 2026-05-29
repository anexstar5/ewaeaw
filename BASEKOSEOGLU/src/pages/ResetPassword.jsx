import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ResetPassword() {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) { setError('Şifreler eşleşmiyor'); return; }
    setError(''); setLoading(true);
    try {
      await base44.auth.resetPassword({ resetToken: token, newPassword: password });
      setDone(true);
      setTimeout(() => { window.location.href = '/login'; }, 2000);
    } catch (err) { setError(err.message || 'Sıfırlama başarısız'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 font-body">
      <div className="w-full max-w-md">
        <h1 className="font-heading text-4xl font-bold text-center mb-8">KÖSEOĞLU <span className="text-accent">FINDIK</span></h1>
        {done ? (
          <p className="text-center text-muted-foreground">Şifreniz başarıyla değiştirildi. Giriş sayfasına yönlendiriliyorsunuz...</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <p className="text-destructive text-sm text-center">{error}</p>}
            <Input placeholder="Yeni Şifre" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="h-12 rounded-xl" />
            <Input placeholder="Şifre Tekrar" type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} className="h-12 rounded-xl" />
            <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-accent text-accent-foreground font-semibold">
              {loading ? 'Kaydediliyor...' : 'Şifreyi Değiştir'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}