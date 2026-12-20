import { chapters } from '../../../lib/comics';
import { notFound } from 'next/navigation';
import Reader from './reader';

export const dynamicParams = false;
export function generateStaticParams() {
  return chapters.map(chapter => ({ chapter: chapter.id }));
}

export default async function ReadPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter } = await params;
  if (!chapters.some(c => c.id === chapter)) notFound();
  return <Reader id={chapter}/>;
}
