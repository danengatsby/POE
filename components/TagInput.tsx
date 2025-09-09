'use client';
import { useState } from 'react';
import clsx from 'clsx';

export default function TagInput({ onChange }: { onChange: (tags: string[]) => void }) {
  const [input, setInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const add = (tag: string) => {
    tag = tag.trim().toLowerCase();
    if (!tag) return;
    if (tags.includes(tag)) return;
    const next = [...tags, tag];
    setTags(next);
    onChange(next);
  };
  const remove = (tag: string) => {
    const next = tags.filter(t => t !== tag);
    setTags(next);
    onChange(next);
  };
  return (
    <div>
      <label className="label">Tags</label>
      <div className="flex gap-2">
        <input className="input" placeholder="ex: dragoste, natură" value={input}
          onChange={e=>setInput(e.target.value)} onKeyDown={(e)=>{
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault(); add(input); setInput('');
            }
          }}/>
        <button type="button" className="btn" onClick={()=>{add(input); setInput('');}}>Add</button>
      </div>
      <div className="mt-2 flex gap-2 flex-wrap">
        {tags.map(t => (
          <button type="button" key={t} onClick={()=>remove(t)}
            className={clsx('badge', 'hover:bg-slate-100')}>
            #{t} ✕
          </button>
        ))}
      </div>
    </div>
  );
}
