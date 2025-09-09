import { createClientServer } from '@/lib/supabaseClient';
import Image from 'next/image';
import Video from '@/components/Video';
import LikeButton from './like';
import CommentForm from './comment-form';

export default async function PoemPage({ params }: { params: { id: string } }) {
  const supabase = createClientServer();
  const { data: poem } = await supabase
    .from('poem_full')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!poem) return <div>Nu a fost găsit.</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {poem.cover_image_url && (
        <div className="relative w-full h-72 overflow-hidden rounded-xl">
          <Image src={poem.cover_image_url} alt={poem.title} fill className="object-cover" />
        </div>
      )}
      <h1 className="text-3xl font-semibold">{poem.title}</h1>
      <article className="prose max-w-none whitespace-pre-wrap">{poem.body}</article>
      {poem.video_url && <Video src={poem.video_url} />}
      <div className="flex items-center gap-3">
        {poem.tags?.map((t: any) => <span key={t.tag} className="badge">#{t.tag}</span>)}
      </div>
      <div className="flex items-center gap-4">
        <LikeButton poemId={poem.id} initialCount={poem.like_count} />
        <span className="text-sm text-slate-500">{poem.comment_count} comentarii</span>
      </div>
      <CommentForm poemId={poem.id} />
      <div className="space-y-2">
        {poem.comments?.map((c: any) => (
          <div key={c.id} className="card">
            <div className="text-sm text-slate-500">{new Date(c.created_at).toLocaleString()}</div>
            <div className="whitespace-pre-wrap">{c.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
