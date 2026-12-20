import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Waves } from 'lucide-react';
import './styles.css';

export const metadata: Metadata = {
  title: 'Lake Manga — Thư viện truyện',
  description: 'Thư viện truyện tranh và trình đọc trực tuyến Lake Manga.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="brand"><span className="brand-icon"><Waves size={23}/></span>Lake Manga</Link>
        <nav><Link href="/" className="nav-link"><BookOpen size={17}/> Thư viện</Link></nav>
      </div>
    </header>
    {children}
    <footer className="footer">Lake Manga <span>·</span> Thư viện truyện demo</footer>
  </body></html>;
}
