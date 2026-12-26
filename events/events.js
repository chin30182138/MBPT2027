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
        ['停課', '政府排定的連假一律停課，課程順延一週（近期：2 月 6 日春節、2 月 27 日 228 連假）'],
        ['主辦', '仙人指路占卜研究學會']
      ],
      link: 'https://line.me/ti/p/~chin573365',
      button: '用 LINE 報名'
    }
  ];
  // 行事曆：type 用 event（活動）、class（上課）、off（停課）。整個月過完會自動收起來。
  const days = [
    ['2027-01-09', 'event', '回娘家', '下午 1:30－4:30　卦師回娘家：神獸牌卡'],
    ['2027-01-23', 'class', '五行', '上午 9:00－11:00　五行化解班第一堂'],
    ['2027-01-30', 'class', '五行', '上午 9:00－11:00　五行化解班'],
    ['2027-02-06', 'off', '停課', '春節連假，五行化解班停課'],
    ['2027-02-13', 'class', '五行', '上午 9:00－11:00　五行化解班'],
    ['2027-02-20', 'class', '五行', '上午 9:00－11:00　五行化解班'],
    ['2027-02-27', 'off', '停課', '228 連假，五行化解班停課'],
    ['2027-03-06', 'class', '五行', '上午 9:00－11:00　五行化解班'],
    ['2027-03-13', 'class', '五行', '上午 9:00－11:00　五行化解班'],
    ['2027-03-20', 'class', '五行', '上午 9:00－11:00　五行化解班'],
    ['2027-03-27', 'class', '五行', '上午 9:00－11:00　五行化解班']
  ];
  // 學會首頁的精簡版：只列標題、時間、地點和費用，細節連到「課程活動」頁
  const home = document.getElementById('home-events');
  const soon = events.filter((e) => Date.now() < Date.parse(e.end));
  if (home && soon.length) {
    const style = document.createElement('style');
    style.textContent = '#home-events .he{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:22px;margin-bottom:26px}#home-events article{display:flex;flex-direction:column;align-items:flex-start;background:#174f45;color:#fff;border-radius:24px;padding:clamp(22px,3vw,34px)}#home-events time{color:#f0d79f;font-weight:800;font-size:17px}#home-events h3{font-size:clamp(22px,2.6vw,29px);line-height:1.4;margin:8px 0 12px;color:#fff;text-wrap:balance}#home-events article p{margin:0 0 4px;font-size:16px;line-height:1.75;color:#e4f0ec}#home-events .v2-button{margin-top:auto;background:#f0d79f;color:#152421}#home-events article p:last-of-type{margin-bottom:20px}';
    document.head.append(style);
    const row = (e, k) => (e.rows.find((r) => r[0] === k) || [])[1];
    home.innerHTML = '<div class="v2-heading"><p class="v2-kicker">UPCOMING</p><h2>近期活動</h2></div><div class="he">' + soon.map((e) => `<article><time datetime="${e.end.slice(0, 10)}">${e.when}</time><h3>${e.title}</h3><p>地點：${row(e, '地點')}</p><p>費用：${row(e, '費用')}</p><a class="v2-button" href="/activities.html">看詳情與報名</a></article>`).join('') + '</div><a class="text-link-v2" href="/activities.html#course-calendar">看課程行事曆 →</a>';
    home.hidden = false;
  }
  const host = document.getElementById('upcoming-events');
  const open = events.filter((e) => Date.now() < Date.parse(e.end));
  const today = new Date(Date.now() + 288e5).toISOString().slice(0, 10);
  const months = [...new Set(days.map((d) => d[0].slice(0, 7)))].filter((m) => m >= today.slice(0, 7));
  if (!host || (!open.length && !months.length)) return;
  const month = (m) => {
    const [y, n] = m.split('-').map(Number), lead = new Date(Date.UTC(y, n - 1, 1)).getUTCDay(), total = new Date(Date.UTC(y, n, 0)).getUTCDate();
    const mine = days.filter((d) => d[0].startsWith(m));
    let cells = '<i></i>'.repeat(lead);
    for (let k = 1; k <= total; k++) { const hit = mine.find((d) => +d[0].slice(8) === k); cells += hit ? `<b class="${hit[1]}">${k}<small>${hit[2]}</small></b>` : `<span>${k}</span>`; }
    return `<section class="cal-month"><h3>${y - 1911} 年 ${n} 月</h3><div class="cal-grid" aria-hidden="true">${[...'日一二三四五六'].map((w) => `<em>${w}</em>`).join('')}${cells}</div><ul>${mine.map((d) => `<li class="${d[1]}"><b>${n}/${+d[0].slice(8)}</b>${d[3]}</li>`).join('')}</ul></section>`;
  };
  const css = document.createElement('style');
  css.textContent = '#upcoming-events{margin-bottom:56px}.up-event{background:#fff;border:1px solid var(--line);border-top:4px solid var(--gold);padding:clamp(24px,4vw,42px)}.up-event+.up-event{margin-top:24px}.up-event time{display:block;margin-top:14px;color:#8a5a14;font-weight:800;font-size:18px}.up-event h3{font:800 clamp(25px,3.4vw,36px)/1.4 var(--serif);color:var(--green);margin:6px 0 20px;text-wrap:balance}.up-event dl{margin:0 0 26px;border-top:1px solid var(--line)}.up-event dl div{display:grid;grid-template-columns:96px 1fr;gap:18px;padding:13px 0;border-bottom:1px solid var(--line);font-size:17px;line-height:1.7}.up-event dt{color:#8a5a14;font-weight:800}.up-event dd{margin:0}#course-calendar{margin-top:56px}.cal-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.cal-month{background:#fff;border:1px solid var(--line);padding:20px 16px}.cal-month h3{font:800 22px/1.4 var(--serif);color:var(--green);margin:0 0 12px;text-align:center}.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;text-align:center}.cal-grid>*{min-height:46px;padding-top:5px;font-size:15px;line-height:1.25;font-style:normal;border-radius:6px}.cal-grid em{min-height:0;padding:4px 0;color:#8a5a14;font-weight:800;font-size:14px}.cal-grid small{display:block;font-size:12px;font-weight:700;white-space:nowrap;letter-spacing:-.04em}.cal-grid .event{background:#8a5a14;color:#fff}.cal-grid .class{background:var(--green);color:#fff}.cal-grid .off{background:#fbe5e2;color:#9b1c1c;box-shadow:inset 0 0 0 2px #9b1c1c}.cal-month ul{list-style:none;margin:16px 0 0;padding:12px 0 0;border-top:1px solid var(--line);font-size:15px;line-height:1.6}.cal-month li{display:grid;grid-template-columns:44px 1fr;gap:6px;padding:4px 0}.cal-month li.off{color:#9b1c1c;font-weight:700}.cal-note{color:var(--muted);margin:16px 0 0}@media(max-width:900px){.cal-row{grid-template-columns:1fr;max-width:460px;margin:auto}.cal-grid small{font-size:13px}}@media(max-width:560px){.up-event dl div{grid-template-columns:78px 1fr;gap:12px;font-size:16px}}';
  document.head.append(css);
  const cards = !open.length ? '' : '<div class="section-title-row"><div><p class="section-kicker">UPCOMING</p><h2>近期活動</h2></div></div>' + open.map((e) => `<article class="up-event"><span class="status-pill">${e.tag}</span><time datetime="${e.end.slice(0, 10)}">${e.when}</time><h3>${e.title}</h3><dl>${e.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><a class="button button-gold" href="${e.link}" target="_blank" rel="noopener noreferrer">${e.button}</a></article>`).join('');
  const calendar = !months.length ? '' : `<div id="course-calendar"><div class="section-title-row"><div><p class="section-kicker">CALENDAR</p><h2>課程行事曆</h2></div></div><div class="cal-row">${months.map(month).join('')}</div><p class="cal-note">政府排定的連假停課，課程順延。上課日期如有其他異動，會另行通知學員。</p></div>`;
  host.innerHTML = cards + calendar;
})();
