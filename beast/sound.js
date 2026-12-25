/* 抽牌音效：全部用程式即時合成，沒有外部音檔。兩個版本的遊戲共用。 */
(() => {
  const KEY = 'mbpt-beast-sound';
  let on = true, ctx, out;
  try { on = localStorage.getItem(KEY) !== '0'; } catch {}
  const wire = c => {
    const master = c.createGain(), limit = c.createDynamicsCompressor();
    master.gain.value = 1.3; limit.threshold.value = -10; limit.ratio.value = 6;
    master.connect(limit).connect(c.destination);
    return master;
  };
  const ready = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!ctx) { ctx = new AC(); out = wire(ctx); }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    return true;
  };
  const noises = new WeakMap();
  const noise = c => {
    if (!noises.has(c)) {
      const b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      noises.set(c, b);
    }
    return noises.get(c);
  };
  /* 紙牌摩擦聲 */
  const paper = (c, o, t, len, vol, f0, f1) => {
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noise(c); f.type = 'bandpass'; f.Q.value = 0.8;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + len * 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(f).connect(g).connect(o); s.start(t, Math.random() * 0.5, len + 0.02);
  };
  /* 鐘音與撥弦 */
  const tone = (c, o, t, hz, len, vol, type = 'sine') => {
    const s = c.createOscillator(), g = c.createGain();
    s.type = type; s.frequency.value = hz;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    s.connect(g).connect(o); s.start(t); s.stop(t + len + 0.03);
  };
  const bell = (c, o, t, hz, len, vol) => { tone(c, o, t, hz, len, vol); tone(c, o, t, hz * 2.01, len * 0.6, vol * 0.35); tone(c, o, t, hz * 3.02, len * 0.3, vol * 0.15); };
  const riffle = (c, o, t, len, n) => { for (let i = 0; i < n; i++) paper(c, o, t + len * i / n + Math.random() * 0.012, 0.035, 0.32 + Math.random() * 0.16, 2600 + Math.random() * 1600, 1500); };
  const FX = {
    shuffle(c, o, t) { paper(c, o, t, 0.3, 0.3, 900, 2600); riffle(c, o, t + 0.4, 0.34, 13); riffle(c, o, t + 0.84, 0.32, 13); paper(c, o, t + 1.18, 0.32, 0.34, 2600, 900); },
    deal(c, o, t) { riffle(c, o, t, 0.6, 12); },
    flip(c, o, t, k = 0) { paper(c, o, t, 0.13, 0.55, 1200, 3800); paper(c, o, t + 0.12, 0.04, 0.5, 1800, 700); bell(c, o, t + 0.13, [523.25, 659.25, 783.99][k] || 523.25, 0.9, 0.26); },
    reveal(c, o, t) {
      tone(c, o, t, 98, 1.6, 0.42); tone(c, o, t, 147, 1.2, 0.18); paper(c, o, t, 0.7, 0.16, 500, 5200);
      [523.25, 587.33, 659.25, 783.99, 880, 1046.5].forEach((hz, i) => bell(c, o, t + 0.28 + i * 0.085, hz, 0.8, 0.17));
      [523.25, 659.25, 783.99, 1046.5].forEach(hz => bell(c, o, t + 0.86, hz, 2, 0.14));
    }
  };
  const play = (name, k) => { try { if (on && ready()) FX[name](ctx, out, ctx.currentTime + 0.02, k); } catch {} };
  window.beastSound = { shuffle: () => play('shuffle'), deal: () => play('deal'), flip: k => play('flip', k), reveal: () => play('reveal'), FX, wire };

  const css = document.createElement('style');
  css.textContent = '#game{position:relative}#snd{position:absolute;z-index:5;top:12px;right:12px;min-height:44px;padding:6px 14px 6px 10px;border-radius:99px;display:inline-flex;align-items:center;gap:6px;background:var(--deep);color:#fff;font-size:15px;font-weight:700;line-height:1}#snd svg{width:22px;height:22px;flex:none}#game>div:not([hidden])>:first-child{margin-top:44px}';
  document.head.append(css);
  const b = document.createElement('button');
  b.id = 'snd'; b.type = 'button';
  const show = () => {
    b.setAttribute('aria-pressed', on);
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>' + (on ? '<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>' : '<path d="M17 9.5l5 5M22 9.5l-5 5"/>') + '</svg>' + (on ? '音效開' : '音效關');
  };
  b.onclick = () => { on = !on; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch {} if (!on && ctx) ctx.suspend().catch(() => {}); show(); if (on) play('flip', 2); };
  show();
  document.getElementById('game')?.prepend(b);
})();
