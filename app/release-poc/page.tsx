'use client';

import Link from 'next/link';
import { useState } from 'react';
import { chapters } from '../../lib/comics';

const releaseUrl = 'https://github.com/TamokiLoi/lake-manga/releases/download/lake-manga-image-poc/';

export default function ReleasePoc() {
  const [chapterId, setChapterId] = useState('1');
  const chapter = chapters.find(item => item.id === chapterId)!;
  return <main className="reader">
    <Link className="back" href="/">← Thư viện</Link>
    <div className="eyebrow">GITHUB RELEASE</div>
    <h1>Nhất Nhân Chi Hạ · POC</h1>
    <div className="reader-controls">
      <span/>
      <select aria-label="Chọn chương POC" value={chapterId} onChange={event => {
        setChapterId(event.target.value);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}>
        <option value="1">Chương 1</option>
        <option value="2">Chương 2</option>
      </select>
      <span/>
    </div>
    <div className="panels" key={chapterId}>
      {chapter.pages.map((path, index) => {
        const extension = path.split('.').pop();
        const filename = 'chapter-' + chapterId.padStart(3, '0') + '-page-' + String(index + 1).padStart(3, '0') + '.' + extension;
        return <figure key={filename}>
          <img src={releaseUrl + filename} alt={'Chương ' + chapterId + ', trang ' + (index + 1)} loading={index ? 'lazy' : 'eager'}/>
        </figure>;
      })}
    </div>
    <div className="actions">
      <button className="secondary" disabled={chapterId === '1'} onClick={() => { setChapterId('1'); window.scrollTo(0, 0); }}>Chương trước</button>
      <button className="secondary" disabled={chapterId === '2'} onClick={() => { setChapterId('2'); window.scrollTo(0, 0); }}>Chương sau</button>
    </div>
  </main>;
}
