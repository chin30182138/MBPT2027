// 學會網站理監事頁與顧問頁的相片對照。日後新增相片：把圖放進本資料夾，並在這裡加一行「姓名: 檔名」。
(() => {
  const photos = {
    '蔡志祥': 'cai-zhixiang',
    '蔡瀚文': 'cai-hanwen', '康瓊眞': 'kang-qiongzhen',
    '劉芳利': 'liu-fangli',
    '洪櫻芬': 'hong-yingfen',
    '楊淑忻': 'yang-shuxin', '劉慧美': 'liu-huimei', '蔡仁欣': 'cai-renxin',
    '林蔚青': 'lin-weiqing', '蔡粟涵': 'cai-suhan', '杜銘忠': 'du-mingzhong', '洪嘉鎂': 'hong-jiamei',
    '吳燿州': 'wu-yaozhou', '許逸偉': 'xu-yiwei', '李美玉': 'li-meiyu', '陳誌誠': 'chen-zhicheng', '王宗宸': 'wang-zongchen', '王金津': 'wang-jinjin', '蘇美圜': 'su-meiyuan', '林婷秋': 'lin-tingqiu', '孫立昇': 'sun-lisheng', '許茗惠': 'xu-minghui'
  };
  // 個人介紹：顯示在相片下方，一行一項。
  const bios = {
    '蔡瀚文': ['中華楊救貧堪輿學術協會　現任理事長', '中華道教象天道派　掌門宗師'],
    '康瓊眞': ['台南市堪輿文化學會　理事長'],
    '許茗惠': ['國際認證芳療師・NLP 執行師', '艾瑪藝森療育工作室　主理人', '台南市堪輿文化學會　監事', '靜宜大學化粧品科學系　碩士', '英國 IFPA、美國 NAHA 國際專業芳療師認證']
  };
  // 姓名用字校正：頁面原稿的字 → 本人正確用字
  const fixes = { '康瓊真': '康瓊眞' };
  document.querySelectorAll('.officer-card').forEach((card) => {
    const title = card.querySelector('h3');
    if (title && fixes[title.textContent.trim()]) title.textContent = fixes[title.textContent.trim()];
    const name = title?.textContent.trim();
    const box = card.querySelector('.officer-photo');
    if (bios[name] && !card.querySelector('.officer-bio')) {
      const bio = document.createElement('div');
      bio.className = 'officer-bio';
      bio.style.cssText = 'grid-column:1/-1;border-top:1px solid var(--line);padding-top:12px';
      bios[name].forEach((line, i) => {
        const p = document.createElement('p');
        p.textContent = line;
        p.style.cssText = 'font-size:14px;line-height:1.7;margin:' + (i ? '4px' : '0') + ' 0 0';
        bio.append(p);
      });
      card.append(bio);
    }
    if (!photos[name] || !box || box.querySelector('img')) return;
    const img = new Image(104, 130);
    img.alt = (card.querySelector('.officer-role')?.textContent || '') + name;
    img.onload = () => { box.replaceChildren(img); box.removeAttribute('aria-hidden'); };
    img.src = 'https://mbpt-2027.vercel.app/officers/' + photos[name] + '.jpg';
  });
})();
