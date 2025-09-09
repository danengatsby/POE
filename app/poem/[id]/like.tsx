'use client';
import { useState } from 'react';
import { createClientBrowser } from '@/lib/supabaseClient';

export default function LikeButton({ poemId, initialCount }: { poemId: string, initialCount: number }) {
  const supabase = createClientBrowser();
  const [count, setCount] = useState(initialCount);
  const [liked, setLiked] = useState(false);
  const like = async () => {
    if (liked) return;
    const { error } = await supabase.from('likes').insert({ poem_id: poemId });
    if (!error) { setLiked(true); setCount(c => c + 1); }
  };
  return (
    <button className="btn" onClick={like} disabled={liked}>
      {liked ? '♥ Aprecieri' : '♡ Apreciază'} ({count})
    </button>
  );
}
