'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, List } from 'lucide-react';
import { chapters, sceneUrl } from '../../../lib/comics';

export default function Reader({ id }: { id: string }) {
  const index = chapters.findIndex(c => c.id === id);
  const chapter = chapters[index];
  useEffect(() => { localStorage.setItem('lake-last-chapter', id); }, [id]);
  const controls = <div className="reader-controls">
    {index > 0 ? <Link className="secondary" href={'/read/' + chapters[index - 1].id + '/'}><ArrowLeft size={16}/> Trước</Link> : <span/>}
    <select aria-label="Chọn chương" value={id} onChange={e => { window.location.href = process.env.NEXT_PUBLIC_BASE_PATH + '/read/' + e.target.value + '/'; }}>
      {chapters.map(c => <option key={c.id} value={c.id}>Chương {c.id}</option>)}
    </select>
    {index < chapters.length - 1 ? <Link className="secondary" href={'/read/' + chapters[index + 1].id + '/'}>Sau <ArrowRight size={16}/></Link> : <span/>}
  </div>;
  return <main className="reader">
    <Link href="/story/" className="back"><List size={17}/> Danh sách chương</Link>
    <h1>Chương {id} · {chapter.title}</h1>
    {controls}
    <div className="panels">{chapter.pages.map((page, i) => <figure key={i}>
      {/* Static artwork is served directly for GitHub Pages. */}
      <img src={sceneUrl(page.scene)} alt={'Minh họa ' + (i + 1)} loading={i ? 'lazy' : 'eager'}/>
      <figcaption><span>{String(i + 1).padStart(2, '0')}</span>{page.caption}</figcaption>
    </figure>)}</div>
    {controls}
  </main>;
}
