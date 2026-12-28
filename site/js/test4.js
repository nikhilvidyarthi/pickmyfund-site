/* Test page 4: what belongs to this page only. The engine is kit/living.js. */
(() => {
  const F = 'Inter, system-ui, sans-serif';
  /* the noise: what a card says */
  const WORDS = [['Buy now?', 'Forwarded many times'], ['Tariffs', 'Breaking'], ['War', 'Breaking'], ['AI sell-off', 'Just in'], ['Crude spikes', 'Live'], ['Sure-shot tip', 'Forwarded many times'], ['Too late?', 'Group: Stocks 2.0'], ['FIIs selling', 'Market live'], ['Rate cut?', 'Sources say'], ['Rupee slips', 'Live'], ['Exit all?', 'Group: Stocks 2.0'], ['Multibagger!', 'Forwarded many times']];
  const SKIN = [['#FFFFFF', '#14130F', '#8A8371'], ['#14130F', '#FAF8F1', '#B7AF9B'], ['#E9574A', '#FFFFFF', '#FFE2DD'], ['#DDF3E4', '#0F3D37', '#4C7A6B']];
  const faces = { count: 24, draw(c, w, h, i) {
    const s = SKIN[[0, 2, 1, 3][i % 4]]; c.fillStyle = s[0]; c.fillRect(0, 0, w, h);
    if (i % 2) { /* a jumpy little chart */
      let r = i * 7919 + 3; const R = () => (r = r * 16807 % 2147483647) / 2147483647, up = i % 4 === 3, n = 26; let y = .5; c.beginPath();
      for (let k = 0; k < n; k++) { y = Math.min(.86, Math.max(.14, y + (R() - .5) * .34 + (up ? -.012 : .014))); c[k ? 'lineTo' : 'moveTo'](w * .07 + k / (n - 1) * w * .86, h * y); }
      c.strokeStyle = s[1]; c.lineWidth = 6; c.lineJoin = c.lineCap = 'round'; c.stroke();
    } else { const [a, b] = WORDS[(i / 2) % WORDS.length]; c.textBaseline = 'alphabetic'; c.fillStyle = s[2]; c.font = `500 21px ${F}`; c.fillText(b, 26, 46); c.fillStyle = s[1]; let z = 58; do { c.font = `700 ${z}px ${F}`; z -= 2; } while (c.measureText(a).width > w - 50); c.fillText(a, 24, h - 38); }
  } };

  /* the living thing: a crowd of nervous charts. Near your pointer they calm down into one line. */
  Living.part('signal', (page, el) => {
    const cv = el.firstElementChild, c = cv.getContext('2d'), { spring, pull } = Living.tools;
    const N = page.phone ? 20 : 34, M = page.phone ? 64 : 150, cx = spring(), on = spring(); cx.x = .5;
    let r = 11; const R = () => (r = r * 16807 % 2147483647) / 2147483647;
    const COL = ['#E9574A', '#4FB58C', '#5E6F75', '#8E9A9C', '#C9CFCB', '#5E6F75'];
    const L = Array.from({ length: N }, (_, i) => { const v = []; let y = 0; for (let k = 0; k < M; k++) { y = y * .93 + (R() - .5) * .62; v.push(y); } return { v, j: Array.from({ length: M }, () => R() - .5), c: COL[i % COL.length], a: .22 + R() * .5, f: 1.2 + R() * 2.6, o: (R() - .5) * .8, ph: R() * 6.28, w: .9 + R() * 1.3 }; });
    let W = 0, H = 0;
    const size = () => { const d = Math.min(1.5, devicePixelRatio || 1), w = el.clientWidth, h = el.clientHeight; if (w === W && h === H) return; W = w; H = h; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); };
    return { el, name: 'signal', step(t, dt) {
      if (!page.near(el, .05)) return; size();
      const p = page.pointer, live = !page.phone && p.seen && t - p.seen < 4 && p.y < page.h; if (page.calm) t = 3;
      const auto = .5 + .4 * Math.sin(t * .38 - .4); pull(cx, live ? p.x / page.w : auto, live ? 60 : 9, .9, dt); pull(on, 1, 10, 1, dt);
      const X = page.calm ? .5 : cx.x, base = H * (page.phone ? .76 : .785), amp = H * (page.phone ? .105 : .112), rad = page.phone ? .3 : .2;
      const g = x => base - Math.sin(x * 5.2 + t * .5) * H * .018 - (x - .5) * H * .09;           // the signal
      const q = x => { const d = (x - X) / rad; return Math.exp(-d * d) * .985; };                 // how calm it is here
      c.clearRect(0, 0, W, H); c.lineJoin = 'round';
      for (const l of L) { c.beginPath(); for (let k = 0; k < M; k++) { const x = k / (M - 1), m = 1 - q(x), y = g(x) + (l.v[k] + l.o + l.j[k] * .55 * Math.sin(t * l.f * 2.4 + k * 1.7 + l.ph) + .22 * Math.sin(t * l.f + k * .5 + l.ph)) * amp * m; c[k ? 'lineTo' : 'moveTo'](x * W, y); }
        c.strokeStyle = l.c; c.globalAlpha = l.a; c.lineWidth = l.w; c.stroke(); }
      /* the signal glows only where it is calm */
      const s = c.createLinearGradient(0, 0, W, 0); for (let i = 0; i <= 12; i++) s.addColorStop(i / 12, `rgba(239,194,78,${(.12 + .88 * q(i / 12)).toFixed(3)})`);
      c.strokeStyle = s; c.beginPath(); for (let k = 0; k <= 80; k++) { const x = k / 80; c[k ? 'lineTo' : 'moveTo'](x * W, g(x)); }
      for (const [w, a] of [[26, .05], [14, .1], [4, 1]]) { c.lineWidth = w; c.globalAlpha = a; c.stroke(); }
      const br = 1 + .16 * Math.sin(t * 1.4), px = X * W, py = g(X); c.fillStyle = '#EFC24E'; c.globalAlpha = .16; c.beginPath(); c.arc(px, py, 24 * br, 0, 7); c.fill(); c.globalAlpha = 1; c.beginPath(); c.arc(px, py, 8, 0, 7); c.fill();
    }, stop() {} };
  });
  Living.mount('[data-living]', { faces });

  /* menu steps aside on the way down */
  const nav = document.querySelector('.nav'); let y0 = 0; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - y0) > 6) { nav.classList.toggle('up', y > y0 && y > 200); y0 = y; } }, { passive: true }); nav.addEventListener('focusin', () => nav.classList.remove('up'));

  /* dashboard film: loads and plays only when seen */
  const v = document.getElementById('vid'), b = document.getElementById('vb'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, mq = matchMedia('(max-width:760px)');
  const src = () => { const n = 'video/dashboard' + (mq.matches ? '-phone' : ''); v.poster = n + '.jpg'; v.src = n + '.mp4'; }; src();
  let off = calm, seen = false; const sync = () => { if (seen && !off) v.play().catch(() => {}); else v.pause(); b.classList.toggle('off', off); b.setAttribute('aria-label', off ? 'Play animation' : 'Pause animation'); };
  mq.addEventListener('change', () => { src(); sync(); }); b.addEventListener('click', () => { off = !off; seen = true; sync(); }); new IntersectionObserver(e => { seen = e[0].intersectionRatio > .4; sync(); }, { threshold: [0, .41] }).observe(v); sync();

  /* engines */
  const tabs = [...document.querySelectorAll('[role=tab]')], open = i => tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; document.getElementById('p' + k).hidden = k !== i; });
  tabs.forEach((t, i) => { t.addEventListener('click', () => open(i)); t.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + 4) % 4; open(n); tabs[n].focus(); } }); });
  const toHouses = () => { if (location.hash === '#fund-houses') document.getElementById('fund-houses').open = true; }; addEventListener('hashchange', toHouses); toHouses();
})();
