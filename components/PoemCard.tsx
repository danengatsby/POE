import Image from 'next/image';
import Link from 'next/link';

export type Poem = {
  id: string;
  title: string;
  body: string;
  cover_image_url: string | null;
  video_url: string | null;
  created_at: string;
  like_count: number;
  comment_count: number;
  tags: { tag: string }[];
};

export default function PoemCard({ poem }: { poem: Poem }) {
  return (
    <div className="card space-y-3">
      {poem.cover_image_url && (
        <div className="relative w-full h-56 overflow-hidden rounded-xl">
          <Image src={poem.cover_image_url} alt={poem.title} fill className="object-cover" />
        </div>
      )}
      <div className="flex items-start justify-between gap-2">
        <Link href={`/poem/${poem.id}`} className="text-xl font-semibold">{poem.title}</Link>
        <div className="text-sm text-slate-600 whitespace-nowrap">{new Date(poem.created_at).toLocaleDateString()}</div>
      </div>
      <p className="text-slate-700 line-clamp-3">{poem.body}</p>
      <div className="flex items-center gap-2 flex-wrap">
        {poem.tags?.map((t) => (
          <span key={t.tag} className="badge">#{t.tag}</span>
        ))}
        <span className="ml-auto text-sm text-slate-500">{poem.like_count} ♥ · {poem.comment_count} 💬</span>
      </div>
    </div>
  );
}
