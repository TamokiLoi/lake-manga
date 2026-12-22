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
  const match = path.match(/^\/comics\/nhat-nhan-chi-ha\/chuong-(\d+)\/(\d+)\.(\w+)$/);
  if (match) {
    const chapter = Number(match[1]);
    if (chapter >= 1 && chapter <= 100) {
      const release = chapter <= 50 ? 'chapters-001-050' : 'chapters-051-100';
      return 'https://github.com/TamokiLoi/lake-manga/releases/download/' + release +
        '/chapter-' + match[1] + '-page-' + match[2] + '.' + match[3];
    }
  }
  return basePath + path;
}

export const cover = imageUrl(chapters[0].pages[0]);
