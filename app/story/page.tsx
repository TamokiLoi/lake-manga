import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { chapters, cover, storyTitle } from '../../lib/comics';

export default function Story() {
  return <main className="container narrow">
    <Link className="back" href="/"><ArrowLeft size={16}/> Thư viện</Link>
    <section className="story-intro">
      <div className="cover large" style={{ backgroundImage: 'url("' + cover + '")' }}/>
      <div><div className="eyebrow">HÀNH ĐỘNG · SIÊU NHIÊN</div><h1>{storyTitle}</h1>
        <p>{chapters.length} chương đầu của Nhất Nhân Chi Hạ.</p>
        <Link className="primary" href="/read/1/"><BookOpen size={18}/> Đọc từ đầu</Link>
      </div>
    </section>
    <h2>Danh sách chương</h2>
    <div className="chapter-list">{chapters.map(c => <Link key={c.id} href={'/read/' + c.id + '/'} className="chapter-row">
      <span className="chapter-number">{c.id.padStart(2, '0')}</span><span><strong>{c.title}</strong><small>{c.subtitle}</small></span><ArrowRight size={18}/>
    </Link>)}</div>
  </main>;
}
