import { createClientServer } from '@/lib/supabaseClient';
import PoemCard from '@/components/PoemCard';
import Link from 'next/link';

export default async function Home() {
  const supabase = createClientServer();
  const { data: poems } = await supabase
    .from('poems_public')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(12);

  return (
    <div className="space-y-6">
      <section className="card">
        <h1 className="text-2xl font-semibold">Showcase de Poezii</h1>
        <p className="text-slate-600">Text • Imagine • Video — alimentat de Supabase</p>
        <div className="mt-3 flex gap-3">
          <Link href="/explore" className="btn">Acces liber poeme</Link>
          <Link href="/create" className="btn">Publică un poem</Link>
        </div>
      </section>
      <div className="grid gap-6 md:grid-cols-2">
        {poems?.map((p:any) => <PoemCard key={p.id} poem={p} />)}
      </div>
    </div>
  );
}
