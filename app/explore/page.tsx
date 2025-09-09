'use client';
import { useEffect, useState } from 'react';
import PoemCard, { Poem } from '@/components/PoemCard';
import { createClientBrowser } from '@/lib/supabaseClient';

export default function Explore() {
  const supabase = createClientBrowser();
  const [q, setQ] = useState('');
  const [rows, setRows] = useState<Poem[]>([]);

  const search = async () => {
    const { data, error } = await supabase.rpc('search_poems', { query: q });
    if (!error) setRows(data as any);
  };
  useEffect(()=>{ search(); }, []);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input className="input" placeholder="Caută după titlu, text, tag..."
          value={q} onChange={(e)=>setQ(e.target.value)} />
        <button className="btn" onClick={search}>Caută</button>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {rows?.map((p) => <PoemCard key={p.id} poem={p} />)}
      </div>
    </div>
  );
}
