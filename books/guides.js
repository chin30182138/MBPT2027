// 學會網站「研究出版」頁的牌卡說明書清單；增減書本改這裡即可
(() => {
  const base = 'https://mbpt-2027.vercel.app/books/';
  const books = [
    ['beast-cards-guide', '牌卡系列 01', '神獸牌卡使用說明書', '從一件事開始，看懂彼此的互動', '風格、角色、本質三張牌，三個觀察角度。先用一組牌練習，再對照「我方、對方、事件」三組牌，把牌面上的線索放回生活情境。'],
    ['beast-oracle-guide', '牌卡系列 02', '神獸問籤教學講義', 'MBPT神獸七十二型人格學 × 六十四卦籤', '以六十四卦籤為起點，先讀籤意，再對照神獸牌卡，把籤詩、牌卡和真實情境放在一起練習判讀。'],
    ['three-elements-guide', '三元素組合', '神獸人格三元素組合說明書', '風格、角色、本質，怎麼合成一個人的態度', '說明三元素各管什麼、怎麼組合，並收錄 72 型綽號總表，以及三十種動物的特性與對應方式。']
  ];
  const grid = document.getElementById('guide-grid');
  if (grid) grid.innerHTML = books.map(([file, tag, name, sub, text]) => `<article class="guide-card"><div class="guide-stage"><img src="${base}${file}.jpg" alt="《${name}》封面" width="932" height="1316" loading="lazy"></div><div class="guide-text"><small>${tag}</small><h3>《${name}》</h3><p class="guide-sub">${sub}</p><p>${text}</p></div></article>`).join('');
})();
