'use client';
import { createClientBrowser } from '@/lib/supabaseClient';
import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const supabase = createClientBrowser();
  const [email, setEmail] = useState('');

  const sendMagicLink = async () => {
    await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: `${location.origin}/` } });
    alert('Verifică emailul pentru linkul magic.');
  };

  return (
    <div className="max-w-md mx-auto card space-y-3 text-center">
      <h1 className="text-2xl font-semibold">Autentificare</h1>
      <p className="text-slate-600">Login • Acces liber poeme!</p>
      <div className="text-left">
        <label className="label">Email</label>
        <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu@exemplu.com" />
      </div>
      <button className="btn w-full" onClick={sendMagicLink}>Trimite link magic</button>
      <div className="text-sm text-slate-600">sau</div>
      <Link href="/explore" className="btn w-full">Acces liber poeme</Link>
    </div>
  );
}
