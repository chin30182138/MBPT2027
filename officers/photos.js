// 學會網站理監事頁與顧問頁的相片對照。日後新增相片：把圖放進本資料夾，並在這裡加一行「姓名: 檔名」。
(() => {
  const photos = {
    '蔡瀚文': 'cai-hanwen', '康瓊真': 'kang-qiongzhen',
    '劉芳利': 'liu-fangli',
    '洪櫻芬': 'hong-yingfen',
    '楊淑忻': 'yang-shuxin', '劉慧美': 'liu-huimei', '蔡仁欣': 'cai-renxin',
    '林蔚青': 'lin-weiqing', '蔡粟涵': 'cai-suhan', '杜銘忠': 'du-mingzhong', '洪嘉鎂': 'hong-jiamei',
    '吳燿州': 'wu-yaozhou', '許逸偉': 'xu-yiwei', '李美玉': 'li-meiyu', '陳誌誠': 'chen-zhicheng', '王宗宸': 'wang-zongchen', '王金津': 'wang-jinjin', '蘇美圜': 'su-meiyuan', '林婷秋': 'lin-tingqiu', '孫立昇': 'sun-lisheng', '許茗惠': 'xu-minghui'
  };
  document.querySelectorAll('.officer-card').forEach((card) => {
    const name = card.querySelector('h3')?.textContent.trim();
    const box = card.querySelector('.officer-photo');
    if (!photos[name] || !box || box.querySelector('img')) return;
    const img = new Image(104, 130);
    img.alt = (card.querySelector('.officer-role')?.textContent || '') + name;
    img.onload = () => { box.replaceChildren(img); box.removeAttribute('aria-hidden'); };
    img.src = 'https://mbpt-2027.vercel.app/officers/' + photos[name] + '.jpg';
  });
})();
