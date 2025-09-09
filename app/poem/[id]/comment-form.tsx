'use client';
import { useState } from 'react';
import { createClientBrowser } from '@/lib/supabaseClient';

export default function CommentForm({ poemId }: { poemId: string }) {
  const supabase = createClientBrowser();
  const [body, setBody] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    const { error } = await supabase.from('comments').insert({ poem_id: poemId, body });
    if (!error) { setBody(''); location.reload(); }
  };

  return (
    <form onSubmit={submit} className="card space-y-2">
      <label className="label">Adaugă un comentariu</label>
      <textarea className="input h-24" value={body} onChange={e=>setBody(e.target.value)} />
      <button className="btn">Publică</button>
    </form>
  );
}
