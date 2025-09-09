'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createClientBrowser } from '@/lib/supabaseClient';
import { useEffect, useState } from 'react';

export default function Nav() {
  const pathname = usePathname();
  const supabase = createClientBrowser();
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setSession(session));
    return () => { sub.subscription.unsubscribe(); };
  }, []);

  return (
    <nav className="border-b">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="font-semibold text-lg">Poeme</Link>
        <div className="flex items-center gap-4">
          <Link className={`badge ${pathname==='/explore'?'bg-slate-100':''}`} href="/explore">Explorează</Link>
          {session ? (
            <>
              <Link className={`badge ${pathname==='/create'?'bg-slate-100':''}`} href="/create">Creează poem</Link>
              <button className="btn" onClick={() => supabase.auth.signOut()}>Ieșire</button>
            </>
          ) : (
            <Link className="btn" href="/login">Autentificare</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
