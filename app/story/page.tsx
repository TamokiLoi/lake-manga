import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { chapters, sceneUrl } from '../../lib/comics';

export default function Story() {
  return <main className="container narrow">
    <Link className="back" href="/"><ArrowLeft size={16}/> Thư viện</Link>
    <section className="story-intro">
      <div className="cover large" style={{ backgroundImage: 'url("' + sceneUrl('gate') + '")' }}/>
      <div><div className="eyebrow">PHIÊU LƯU · KỲ ẢO</div><h1>Hồ Sao</h1>
        <p>Một chuyến đi qua mặt hồ kỳ bí, nơi những vì sao dẫn lối đến một thế giới khác.</p>
        <Link className="primary" href="/read/1/"><BookOpen size={18}/> Đọc từ đầu</Link>
      </div>
    </section>
    <h2>Danh sách chương</h2>
    <div className="chapter-list">{chapters.map(c => <Link key={c.id} href={'/read/' + c.id + '/'} className="chapter-row">
      <span className="chapter-number">{c.id.padStart(2, '0')}</span><span><strong>Chương {c.id} · {c.title}</strong><small>{c.subtitle}</small></span><ArrowRight size={18}/>
    </Link>)}</div>
  </main>;
}
