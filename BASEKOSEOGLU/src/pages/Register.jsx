import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Register() {
  const [step, setStep] = useState('register');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirm) { setError('Şifreler eşleşmiyor'); return; }
    setError(''); setLoading(true);
    try {
      await base44.auth.register({ email, password });
      setStep('otp');
    } catch (err) { setError(err.message || 'Kayıt başarısız'); }
    finally { setLoading(false); }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await base44.auth.verifyOtp({ email, otpCode: otp });
      base44.auth.setToken(res.access_token);
      window.location.href = '/';
    } catch (err) { setError(err.message || 'Doğrulama başarısız'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 font-body">
      <div className="w-full max-w-md">
        <h1 className="font-heading text-4xl font-bold text-center mb-2">KÖSEOĞLU <span className="text-accent">FINDIK</span></h1>
        <p className="text-center text-muted-foreground text-sm mb-8">{step === 'register' ? 'Yeni Hesap Oluştur' : 'E-posta Doğrulama'}</p>
        {step === 'register' ? (
          <form onSubmit={handleRegister} className="space-y-4">
            {error && <p className="text-destructive text-sm text-center">{error}</p>}
            <Input placeholder="E-posta" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="h-12 rounded-xl" />
            <Input placeholder="Şifre" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="h-12 rounded-xl" />
            <Input placeholder="Şifre Tekrar" type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} className="h-12 rounded-xl" />
            <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-accent text-accent-foreground font-semibold">
              {loading ? 'Kaydediliyor...' : 'Kayıt Ol'}
            </Button>
            <p className="text-center text-sm text-muted-foreground">Zaten hesabınız var mı? <Link to="/login" className="text-accent">Giriş Yap</Link></p>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            {error && <p className="text-destructive text-sm text-center">{error}</p>}
            <p className="text-sm text-muted-foreground text-center">E-postanıza gönderilen kodu girin</p>
            <Input placeholder="Doğrulama Kodu" required value={otp} onChange={e => setOtp(e.target.value)} className="h-12 rounded-xl text-center text-lg tracking-widest" />
            <Button type="submit" disabled={loading} className="w-full h-12 rounded-xl bg-accent text-accent-foreground font-semibold">
              {loading ? 'Doğrulanıyor...' : 'Doğrula'}
            </Button>
            <button type="button" onClick={() => base44.auth.resendOtp(email)} className="w-full text-sm text-accent">Kodu Tekrar Gönder</button>
          </form>
        )}
      </div>
    </div>
  );
}