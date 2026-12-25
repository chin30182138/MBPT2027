// 學會網站「課程活動」頁的近期活動。新增活動：在 events 加一筆；過了 end 時間會自動收起來。
(() => {
  const events = [
    {
      end: '2027-01-09T16:30:00+08:00',
      tag: '報名中',
      when: '116 年 1 月 9 日（六）下午 1:30－4:30',
      title: '仙人指路「卦師回娘家」：神獸牌卡',
      rows: [
        ['課程內容', '神獸牌卡，共 3 小時'],
        ['地點', '松柏育樂中心（台南市南門路）'],
        ['參加資格', '上過仙人指路中階課程，或曾在大台南總工會上過「神獸七十二型人格」課程的學員'],
        ['費用', '1,600 元，含布袋戲牌卡一組'],
        ['主辦', '仙人指路占卜研究學會']
      ],
      link: 'https://line.me/ti/p/~chin573365',
      button: '用 LINE 報名'
    },
    {
      end: '2027-01-23T11:00:00+08:00',
      tag: '報名中',
      when: '116 年 1 月 23 日（六）上午 9:00－11:00',
      title: '仙人指路卜卦系列「五行化解班」第一堂',
      rows: [
        ['課程堂數', '每月 4 堂，總堂數 48 堂以上'],
        ['地點', '松柏育樂中心（台南市南門路）'],
        ['參加資格', '須先上完仙人指路卜卦中階課程（含財運、婚姻）'],
        ['費用', '每月 2,000 元（4 堂）'],
        ['主辦', '仙人指路占卜研究學會']
      ],
      link: 'https://line.me/ti/p/~chin573365',
      button: '用 LINE 報名'
    }
  ];
  const host = document.getElementById('upcoming-events');
  const open = events.filter((e) => Date.now() < Date.parse(e.end));
  if (!host || !open.length) return;
  const css = document.createElement('style');
  css.textContent = '#upcoming-events{margin-bottom:56px}.up-event{background:#fff;border:1px solid var(--line);border-top:4px solid var(--gold);padding:clamp(24px,4vw,42px)}.up-event+.up-event{margin-top:24px}.up-event time{display:block;margin-top:14px;color:#8a5a14;font-weight:800;font-size:18px}.up-event h3{font:800 clamp(25px,3.4vw,36px)/1.4 var(--serif);color:var(--green);margin:6px 0 20px;text-wrap:balance}.up-event dl{margin:0 0 26px;border-top:1px solid var(--line)}.up-event dl div{display:grid;grid-template-columns:96px 1fr;gap:18px;padding:13px 0;border-bottom:1px solid var(--line);font-size:17px;line-height:1.7}.up-event dt{color:#8a5a14;font-weight:800}.up-event dd{margin:0}@media(max-width:560px){.up-event dl div{grid-template-columns:78px 1fr;gap:12px;font-size:16px}}';
  document.head.append(css);
  host.innerHTML = '<div class="section-title-row"><div><p class="section-kicker">UPCOMING</p><h2>近期活動</h2></div></div>' + open.map((e) => `<article class="up-event"><span class="status-pill">${e.tag}</span><time datetime="${e.end.slice(0, 10)}">${e.when}</time><h3>${e.title}</h3><dl>${e.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><a class="button button-gold" href="${e.link}" target="_blank" rel="noopener noreferrer">${e.button}</a></article>`).join('');
})();
