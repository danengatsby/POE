'use client';
import { useState } from 'react';
import { createClientBrowser } from '@/lib/supabaseClient';
import TagInput from '@/components/TagInput';

export default function CreatePoemPage() {
  const supabase = createClientBrowser();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    let cover_image_url: string | null = null;
    let video_url: string | null = null;
    const uid = crypto.randomUUID();
    if (imageFile) {
      const { data, error } = await supabase.storage.from('images').upload(`${uid}/${imageFile.name}`, imageFile, { upsert: true });
      if (!error) { cover_image_url = supabase.storage.from('images').getPublicUrl(data.path).data.publicUrl; }
    }
    if (videoFile) {
      const { data, error } = await supabase.storage.from('videos').upload(`${uid}/${videoFile.name}`, videoFile, { upsert: true });
      if (!error) { video_url = supabase.storage.from('videos').getPublicUrl(data.path).data.publicUrl; }
    }
    const { data: poem, error: insErr } = await supabase
      .from('poems')
      .insert({ title, body, cover_image_url, video_url, visibility: 'public' })
      .select()
      .single();
    if (insErr) { alert(insErr.message); setLoading(false); return; }
    if (tags.length) { await supabase.rpc('ensure_tags_and_link', { poem_id: poem.id, tags }); }
    setLoading(false);
    location.href = `/poem/${poem.id}`;
  };

  return (
    <form onSubmit={onSubmit} className="max-w-2xl mx-auto card space-y-3">
      <h1 className="text-xl font-semibold">Creează poem</h1>
      <div>
        <label className="label">Titlu</label>
        <input className="input" value={title} onChange={e=>setTitle(e.target.value)} required />
      </div>
      <div>
        <label className="label">Text</label>
        <textarea className="input h-48" value={body} onChange={e=>setBody(e.target.value)} required />
      </div>
      <div>
        <label className="label">Imagine de copertă</label>
        <input type="file" accept="image/*" onChange={e=>setImageFile(e.target.files?.[0] ?? null)} />
      </div>
      <div>
        <label className="label">Video (mp4/webm)</label>
        <input type="file" accept="video/*" onChange={e=>setVideoFile(e.target.files?.[0] ?? null)} />
      </div>
      <TagInput onChange={setTags} />
      <button disabled={loading} className="btn">{loading ? 'Se publică...' : 'Publică'}</button>
    </form>
  );
}
