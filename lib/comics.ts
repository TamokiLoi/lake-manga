import chapterData from './chapters.json';

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const storyTitle = 'Nhất Nhân Chi Hạ';
export const chapters = [...chapterData]
  .sort((a, b) => Number(a.id) - Number(b.id))
  .map(chapter => ({
    ...chapter,
    title: 'Chương ' + chapter.id,
    subtitle: chapter.pages.length + ' trang'
  }));

export function imageUrl(path: string) {
  return basePath + path;
}

export const cover = imageUrl(chapters[0].pages[0]);
