export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const chapters = [
  { id: '1', title: 'Mặt hồ thức giấc', subtitle: 'Một tín hiệu dưới làn nước', pages: [
    { scene: 'lake', caption: 'Đêm ấy, mặt hồ sáng lên như có một ngôi sao rơi xuống.' },
    { scene: 'boat', caption: 'An chèo thuyền về phía ánh sáng. Những vòng sóng cứ lan mãi.' },
    { scene: 'gate', caption: 'Giữa màn sương, một cánh cổng hiện ra.' }
  ] },
  { id: '2', title: 'Bên kia màn sương', subtitle: 'Hành trình qua cánh cổng', pages: [
    { scene: 'gate', caption: 'Cánh cổng mở ra khi An đặt tay lên đá.' },
    { scene: 'lake', caption: 'Phía bên kia, những vì sao trôi trong lòng hồ.' },
    { scene: 'boat', caption: 'Một chiếc thuyền đợi sẵn bên bờ.' }
  ] },
  { id: '3', title: 'Ngọn đèn cuối hồ', subtitle: 'Lời nhắn từ bờ xa', pages: [
    { scene: 'boat', caption: 'Con thuyền lặng lẽ trôi qua làn nước bạc.' },
    { scene: 'gate', caption: 'Trên bờ, một ngọn đèn vẫn sáng.' },
    { scene: 'lake', caption: 'An biết hành trình mới chỉ vừa bắt đầu.' }
  ] }
];

export function sceneUrl(scene: string) {
  return basePath + '/art/' + scene + '.svg';
}
