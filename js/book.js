// 這一卷書的基本資料：書名、存檔名稱、封面經文
export const BOOK = {
  id: 'ezekiel', // 和目錄 books.js、網址用同一個代號
  name: '以西結書',
  chapterCount: 48,
  saveKey: 'ezekiel-journey',
  cover: { text: '我必將我的靈放在你們裡面，你們就要活了。', ref: '以西結書 37:14' }, // 信望愛站 FHL和合本
  closing: '以西結書四十八章，到這裡走完了',
};
// 四十八章，章節頁分成五段
export const SECTIONS = [{ name: '異象', first: 1, last: 11 }, { name: '預兆', first: 12, last: 24 }, { name: '列國', first: 25, last: 32 }, { name: '復活', first: 33, last: 39 }, { name: '新殿', first: 40, last: 48 }];
