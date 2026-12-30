// Zostel Nights prototype — screens, hotspots and logic rebuilt from the Figma "Prototype" page.
(() => {
  // ---------- state (mirrors the Figma variables) ----------
  const st = { introSeen: false, stage: 0, bed: false, card: -1 };
  const HOME = ['394-1738', '418-1846', '418-3538'];
  const LEVELS = ['394-3105', '418-1875', '418-3586'];
  const BOOKINGS = ['421-2487', '421-2404', '421-2544'];

  // ---------- actions ----------
  const go = (to, tr = 'push') => ({ t: 'go', to, tr });
  const back = { t: 'back' };
  const toSearch = { t: 'fn', f: () => { st.bed = false; st.card = -1; nav('394-1768', 'dissolve'); } };
  const pickBed = i => ({ t: 'fn', f: () => { st.bed = true; st.card = i; refreshFixed(); refreshBed(); } });
  const minusBed = i => ({ t: 'fn', f: () => { if (st.card === i) { st.bed = false; st.card = -1; refreshFixed(); refreshBed(); } else pickBed(i).f(); } });
  const tier = k => ({ t: 'fn', f: () => {
    st.stage = k;
    if (st.introSeen) nav(LEVELS[k], 'push');
    else { st.introSeen = true; nav('394-2799', 'push'); }
  } });
  const endIntro = tr => ({ t: 'fn', f: () => { st.introSeen = true; nav(LEVELS[st.stage], tr); } });
  const profile = k => ({ t: 'fn', f: () => { st.stage = k; nav('435-2515', 'push'); } });
  const homeOf = k => ({ t: 'fn', f: () => { st.stage = k; nav(HOME[k], 'pushback', true); } });
  const tabs = (y, lv, pk, rl) => [
    [0, y, 134, 48, go(lv, 'dissolve')], [134, y, 134, 48, go(pk, 'dissolve')], [268, y, 134, 48, go(rl, 'dissolve')]
  ];

  // Hotspots: [x, y, w, h, action] in Figma frame coordinates.
  const homeSpots = (k, trips) => [
    [0, 175, 360, 188, tier(k)], [250, 44, 100, 44, tier(k)],
    [24, 108, 240, 56, toSearch], [125, 724, 110, 64, go(trips, 'dissolve')],
    [16, 40, 48, 52, profile(k)]
  ];

  // Nights screens (Levels / Perks / Rules) per stage
  function nights(k, ids, tabY, bar) {
    const [lv, pk, rl] = ids;
    for (const id of ids) {
      S[id] = {
        w: 402, h: 874, scroll: 'S-' + id,
        fixed: [{ img: bar, x: 0, y: 784, w: 402, h: 90 }],
        spots: [[4, 44, 48, 48, homeOf(k)], ...tabs(tabY, lv, pk, rl)],
        fixedSpots: [[231, 801, 163, 53, toSearch]]
      };
    }
  }

  const S = {
    // Homes
    '394-1738': { w: 360, h: 800, spots: homeSpots(0, BOOKINGS[0]) },
    '418-1846': { w: 360, h: 800, spots: homeSpots(1, BOOKINGS[1]) },
    '418-3538': { w: 360, h: 800, spots: homeSpots(2, BOOKINGS[2]) },
    // Booking flow
    '394-1768': { w: 361, h: 800, spots: [[0, 336, 361, 109, go('394-1773', 'sheet')], [13, 38, 48, 48, back]] },
    '394-1773': { w: 393, h: 874, spots: [[0, 0, 393, 260, go('394-2004', 'instant')], [0, 400, 393, 240, go('394-1883', 'dissolve')], [27, 778, 339, 60, go('394-1883', 'dissolve')], [325, 294, 48, 48, back]] },
    '394-1883': { w: 393, h: 874, spots: [[0, 0, 393, 260, go('394-2004', 'instant')], [27, 778, 339, 60, go('394-2004', 'push')], [325, 294, 48, 48, back]] },
    '394-2004': {
      w: 360, h: 800, scroll: 'S-394-2004',
      fixed: [{ img: '394-2095', x: 0, y: 0, w: 360, h: 84 },
              { img: () => st.bed ? '394-2105' : '394-2104', x: 0, y: 685, w: 360, h: 115 }],
      overlays: [[205, 1474, 127, 50], [205, 1788, 127, 50]],
      spots: [[209, 1478, 119, 40, pickBed(0)], [209, 1792, 119, 40, pickBed(1)],
              [214, 1482, 32, 32, minusBed(0)], [214, 1796, 32, 32, minusBed(1)]],
      fixedSpots: [[12, 40, 48, 44, back],
                   [198, 733, 140, 42, { t: 'fn', f: () => st.bed ? nav('394-2106', 'sheet') : scrollToY(1186) }]]
    },
    '394-2106': { w: 360, h: 800, spots: [[229, 718, 109, 53, go('394-2149', 'dissolve')], [0, 0, 360, 352, back], [303, 383, 48, 48, back]] },
    '394-2149': { w: 360, h: 800, spots: [[28, 732, 304, 44, go('394-2152', 'push')], [0, 0, 360, 385, back]] },
    '394-2152': { w: 360, h: 800, spots: [[24, 720, 312, 55, go('421-2753', 'dissolve')], [12, 40, 48, 44, back]] },
    '421-2753': { w: 360, h: 800, spots: [], spinner: [148, 320, 64, 64], after: [2400, () => nav('394-2226', 'dissolve')] },
    '394-2226': {
      w: 402, h: 874, scroll: 'S-394-2226',
      fixed: [{ img: '394-2267', x: 0, y: 0, w: 402, h: 44 }, { img: '394-2360', x: 0, y: 777, w: 402, h: 97 }],
      spots: [[4, 80, 48, 48, homeOf(1)], [16, 286, 370, 259, { t: 'fn', f: () => { st.stage = 1; nav(LEVELS[1], 'push'); } }]],
      fixedSpots: [[16, 792, 182, 56, homeOf(1)], [207, 792, 179, 56, { t: 'fn', f: () => { st.stage = 1; nav('421-2404', 'push'); } }]]
    },
    // Bookings
    '421-2404': { w: 360, h: 800, spots: [[253, 171, 80, 24, go('394-2364', 'dissolve')], [183, 512, 138, 40, go('421-2677', 'push')], [16, 624, 328, 149, go('418-1875', 'push')], [12, 50, 44, 44, back]] },
    '421-2487': { w: 360, h: 800, spots: [[112, 413, 135, 42, toSearch], [12, 50, 44, 44, back]] },
    '421-2544': { w: 360, h: 800, spots: [[33, 512, 294, 40, toSearch], [16, 624, 328, 149, go('418-3586', 'push')], [12, 50, 44, 44, back]] },
    '421-2677': {
      w: 360, h: 800, scroll: 'S-421-2677',
      fixed: [{ img: '421-2740', x: 0, y: 0, w: 360, h: 84 }],
      spots: [[16, 500, 328, 149, go('418-1875', 'push')]],
      fixedSpots: [[12, 38, 44, 44, back]]
    },
    // Check-out day
    '394-2364': { w: 402, h: 874, spots: [[16, 360, 370, 109, go('394-2374', 'dissolve')]] },
    '394-2374': { w: 402, h: 874, spots: [[28, 741, 346, 56, homeOf(2)], [332, 52, 48, 48, homeOf(2)], [101, 802, 200, 40, { t: 'fn', f: () => { st.stage = 2; nav(LEVELS[2], 'push'); } }]] },
    // First-time intro
    '394-2799': { w: 402, h: 874, spots: [[16, 784, 370, 56, go('394-2896', 'push')], [4, 40, 48, 44, back], [334, 40, 64, 40, endIntro('dissolve')]] },
    '394-2896': { w: 402, h: 874, spots: [[16, 784, 370, 56, go('394-2997', 'push')], [4, 40, 48, 44, back], [334, 40, 64, 40, endIntro('dissolve')]] },
    '394-2997': { w: 402, h: 874, spots: [[16, 784, 370, 56, endIntro('push')], [4, 40, 48, 44, back], [334, 40, 64, 40, endIntro('dissolve')]] },
    // Booking 1 night short
    '394-3352': {
      w: 402, h: 874, scroll: 'S-394-3352',
      fixed: [{ img: '394-2267', x: 0, y: 0, w: 402, h: 44 }, { img: '394-3560', x: 0, y: 777, w: 402, h: 97 }],
      spots: [[4, 80, 48, 48, homeOf(0)]],
      fixedSpots: [[16, 792, 182, 56, homeOf(0)]]
    },
    // Profile
    '435-2515': { w: 402, h: 893, spots: [[16, 47, 48, 48, back], [27, 569, 348, 62, { t: 'fn', f: () => nav(BOOKINGS[st.stage], 'push') }]] }
  };
  nights(0, ['394-3105', '394-3114', '394-3214'], 395.5, '394-3112');
  nights(1, ['418-1875', '418-2398', '418-2994'], 447.5, '418-2218');
  nights(2, ['418-3586', '418-4565', '418-5152'], 395.5, '418-3593');

  // ---------- rendering ----------
  const stage = document.getElementById('stage');
  let hist = [];      // [{id, tr, scroll}]
  let cur = null;     // {id, el, scroller}
  let timer = null;

  function fit() {
    const W = innerWidth, H = innerHeight;
    const phone = W < 600 || matchMedia('(pointer: coarse)').matches;
    const sw = phone ? W : Math.min(W, Math.round(H * 0.46)), sh = H;
    stage.style.width = sw + 'px'; stage.style.height = sh + 'px';
    document.querySelectorAll('.canvas').forEach(c => {
      const d = S[c.dataset.id];
      const s = Math.min(sw / d.w, sh / d.h);
      c.style.transform = `translateX(${(sw - d.w * s) / 2}px) scale(${s})`;
    });
  }

  const imgSrc = k => 'img-' + k + '.webp';
  const resolve = v => typeof v === 'function' ? v() : v;

  function spot(x, y, w, h, a) {
    const b = document.createElement('button');
    b.className = 'hs';
    b.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
    b.addEventListener('click', e => { e.stopPropagation(); run(a); });
    return b;
  }

  function build(id) {
    const d = S[id];
    const el = document.createElement('div');
    el.className = 'screen';
    const cv = document.createElement('div');
    cv.className = 'canvas'; cv.dataset.id = id;
    cv.style.width = d.w + 'px'; cv.style.height = d.h + 'px';
    el.appendChild(cv);
    let scroller = null;
    if (d.scroll) {
      scroller = document.createElement('div');
      scroller.className = 'scroller';
      const inner = document.createElement('div');
      inner.className = 'inner';
      const im = new Image(); im.src = imgSrc(d.scroll); im.draggable = false;
      inner.appendChild(im);
      (d.overlays || []).forEach((o, i) => {
        const oi = new Image(); oi.src = imgSrc('bed-stepper'); oi.className = 'ov'; oi.dataset.i = i; oi.draggable = false;
        oi.style.cssText = `position:absolute;left:${o[0]}px;top:${o[1]}px;width:${o[2]}px;height:${o[3]}px;pointer-events:none;display:${st.card === i ? 'block' : 'none'}`;
        inner.appendChild(oi);
      });
      d.spots.forEach(s => inner.appendChild(spot(...s)));
      scroller.appendChild(inner);
      cv.appendChild(scroller);
      const fx = document.createElement('div'); fx.className = 'fixed';
      (d.fixed || []).forEach(f => {
        const fi = new Image(); fi.className = 'fx'; fi.draggable = false;
        fi.src = imgSrc(resolve(f.img)); fi._f = f;
        fi.style.cssText = `left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px`;
        fx.appendChild(fi);
      });
      (d.fixedSpots || []).forEach(s => fx.appendChild(spot(...s)));
      cv.appendChild(fx);
    } else {
      const im = new Image(); im.src = imgSrc(id); im.className = 'bg'; im.draggable = false;
      cv.appendChild(im);
      d.spots.forEach(s => cv.appendChild(spot(...s)));
    }
    if (d.spinner) {
      const [x, y, w, h] = d.spinner;
      const sp = new Image(); sp.src = imgSrc('435-2526'); sp.className = 'spin';
      sp.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
      cv.appendChild(sp);
    }
    el.addEventListener('click', () => flashHints(el));
    return { id, el, scroller };
  }

  function refreshFixed() {
    if (!cur) return;
    cur.el.querySelectorAll('img.fx').forEach(fi => { fi.src = imgSrc(resolve(fi._f.img)); });
  }
  function refreshBed() {
    if (!cur) return;
    cur.el.querySelectorAll('img.ov').forEach(o => { o.style.display = (+o.dataset.i === st.card) ? 'block' : 'none'; });
  }
  function scrollToY(y) { cur && cur.scroller && cur.scroller.scrollTo({ top: y, behavior: 'smooth' }); }

  const ANIM = {
    push: ['in-right', 'out-left'], pushback: ['in-left', 'out-right'],
    dissolve: ['fade-in', 'fade-out'], sheet: ['in-up', 'stay'], instant: [null, null]
  };
  const REVERSE = { push: 'pushback', pushback: 'push', dissolve: 'dissolve', sheet: 'sheetdown', instant: 'instant' };
  ANIM.sheetdown = ['stay-under', 'out-down'];

  function show(id, tr, scrollTop) {
    clearTimeout(timer);
    const next = build(id);
    const prev = cur;
    cur = next;
    stage.appendChild(next.el);
    fit();
    if (scrollTop && next.scroller) next.scroller.scrollTop = scrollTop;
    const [ain, aout] = ANIM[tr] || ANIM.instant;
    if (prev) {
      if (aout) {
        prev.el.classList.add(aout);
        if (aout === 'out-down') prev.el.style.zIndex = 2;
        setTimeout(() => prev.el.remove(), 320);
      } else prev.el.remove();
    }
    if (ain) next.el.classList.add(ain);
    const d = S[id];
    if (d.after) timer = setTimeout(d.after[1], d.after[0]);
    try { history.replaceState(null, '', '#' + id); } catch (e) {}
  }

  function nav(id, tr = 'push', reset = false) {
    if (!S[id]) return;
    if (cur) hist.push({ id: cur.id, tr, scroll: cur.scroller ? cur.scroller.scrollTop : 0 });
    if (reset) hist = [];
    show(id, tr);
  }
  function goBack() {
    const h = hist.pop();
    if (!h) return;
    show(h.id, REVERSE[h.tr] || 'instant', h.scroll);
  }
  function run(a) {
    if (a.t === 'go') nav(a.to, a.tr);
    else if (a.t === 'back') goBack();
    else if (a.t === 'fn') a.f();
  }

  // Tap outside a hotspot: briefly highlight the tappable areas (like Figma).
  function flashHints(el) {
    el.classList.remove('hint'); void el.offsetWidth; el.classList.add('hint');
    setTimeout(() => el.classList.remove('hint'), 700);
  }

  // ---------- launcher, full screen, restart ----------
  const launcher = document.getElementById('launcher');
  const standalone = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS && !standalone) document.getElementById('ios-tip').hidden = false;

  const STARTS = {
    main: () => nav('394-1738', 'instant', true),
    checkout: () => { st.stage = 1; nav('394-2364', 'instant', true); },
    intro: () => { st.stage = 0; st.introSeen = true; nav('394-2799', 'instant', true); },
    short: () => nav('394-3352', 'instant', true)
  };
  function start(flow) {
    st.introSeen = false; st.stage = 0; st.bed = false; st.card = -1;
    hist = [];
    if (cur) { cur.el.remove(); cur = null; }
    const el = document.documentElement;
    if (!standalone && !document.fullscreenElement && el.requestFullscreen) {
      el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    }
    launcher.hidden = true;
    STARTS[flow]();
  }
  // re-enter full screen on the next tap if it was dropped by accident
  document.addEventListener('pointerup', () => {
    if (!standalone && launcher.hidden && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    }
  }, true);
  launcher.querySelectorAll('[data-flow]').forEach(b => b.addEventListener('click', () => start(b.dataset.flow)));

  // Hold the top-left corner for 1.5 s to return to the start menu.
  const corner = document.getElementById('corner');
  let holdT = null;
  const cancel = () => clearTimeout(holdT);
  corner.addEventListener('pointerdown', () => { holdT = setTimeout(() => { launcher.hidden = false; }, 1500); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(e => corner.addEventListener(e, cancel));

  addEventListener('keydown', e => {
    if (e.key === 'f' || e.key === 'F') {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.();
    }
    if (e.key === 'Backspace' || e.key === 'ArrowLeft') goBack();
  });
  addEventListener('resize', fit);
  fit();

  // Preload every image so transitions don't flash.
  const all = new Set();
  Object.entries(S).forEach(([id, d]) => {
    all.add(d.scroll || id);
    (d.fixed || []).forEach(f => { all.add(typeof f.img === 'function' ? '394-2104' : f.img); });
  });
  ['394-2105', '435-2526', 'bed-stepper'].forEach(k => all.add(k));
  all.forEach(k => { const i = new Image(); i.src = imgSrc(k); });

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
