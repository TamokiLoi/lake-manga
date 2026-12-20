'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { chapters, sceneUrl } from '../lib/comics';

export default function Home() {
  const [query, setQuery] = useState('');
  const [lastChapter, setLastChapter] = useState('1');
  useEffect(() => { setLastChapter(localStorage.getItem('lake-last-chapter') || '1'); }, []);
  const matches = 'hồ sao'.includes(query.trim().toLowerCase());
  return <main className="container">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="dot"/> TRUYỆN DEMO</div>
        <h1>Hồ Sao</h1>
        <p>Một chuyến đi qua mặt hồ kỳ bí, nơi những vì sao dẫn lối đến một thế giới khác.</p>
        <div className="actions">
          <Link className="primary" href={'/read/' + (chapters.some(c => c.id === lastChapter) ? lastChapter : '1') + '/'}><BookOpen size={18}/> Đọc truyện</Link>
          <Link className="secondary" href="/story/">Xem các chương <ArrowRight size={16}/></Link>
        </div>
      </div>
      <div className="hero-art" style={{ backgroundImage: 'url("' + sceneUrl('lake') + '")' }} aria-label="Minh họa hồ dưới bầu trời sao" role="img"/>
    </section>
    <section className="library">
      <div className="section-head"><div><div className="eyebrow">BỘ SƯU TẬP</div><h2>Thư viện truyện</h2></div>
        <label className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm tên truyện" aria-label="Tìm tên truyện"/></label>
      </div>
      {matches ? <Link href="/story/" className="story-card">
        <div className="cover" style={{ backgroundImage: 'url("' + sceneUrl('gate') + '")' }}/>
        <div><h3>Hồ Sao</h3><p>Phiêu lưu · Kỳ ảo</p><span className="pill">3 chương</span></div>
        <ArrowRight className="card-arrow" size={20}/>
      </Link> : <p className="empty">Không tìm thấy truyện phù hợp.</p>}
    </section>
  </main>;
}
