// ===== Dulhan ki Mummy ko 7 functions mein 7 sarees… aur Papa ka BP high 😂 (female voice) =====
// The bride Nisha (NISHA_B) narrates; Mummy Hansaben (HANSA_B .home pink / .blue royal blue silk), Papa Rameshbhai
// (RAMESH_B) with a BP monitor, the samdhan (SAMDHAN_B). No amounts (brand); BP numbers are the joke.
// App = "ek app" / "? ? ?" until the reveal. New: bpMachineSVG / bpSet / bpShake, rentStackScreen saree cards.
const MU = HANSA_B, PA = RAMESH_B, NI = NISHA_B, SD = SAMDHAN_B;
const MUB = Object.assign({}, MU.home, { drape: null }), MUBB = Object.assign({}, MU.blue, { drape: null });
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const PHONE_S = `<rect x="-38" y="-66" width="76" height="132" rx="12" fill="#2A2A2A" stroke="${OL}" stroke-width="4"/><rect x="-30" y="-56" width="60" height="104" rx="6" fill="#BFE3D8"/>`;
const FN = ['Mehendi', 'Sangeet', 'Haldi', 'Shaadi', 'Reception', 'Sagai', 'Garba'];
const STACK = id => rentStackScreen(id, SAREES_B, FN);
const BP = (id, x, y, sc = 1) => `<g transform="translate(${x},${y}) scale(${sc})">${bpMachineSVG(id)}</g>`;
// BP reading over time: rises with each saree, then drops back
const bpAt = (t, steps) => { let n = steps[0][1]; for (const [at, v] of steps) if (t >= at) n = v; return n; };

// ================= S1 Papa on the sofa with the BP monitor 130 → 150 📈 · Mummy counting — the hook =================
addScene(0, 'c4', {
  svg: homeBG('s1h', { noShelf: true, noClock: true }) + sofaSVG(700, FLOOR - 40) + bust('s1p', PA, 700, FLOOR + 10, .8) + BP('s1bp', 760, 1120, .7) +
    stand('s1m', MU.home, 250, feet(.72), .72) + EMO('s1e', 900, 640, '😰', 70),
  html: `<div class="title" style="top:360px;font-size:52px" data-t="-1">7 functions · <span class="g">7 SAREES</span><br>Papa ka BP 📈😂</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1380,
  upd(t) {
    bpSet('s1bp', lerp(130, 150, P(t, .5, 3))); bpShake('s1bp', t, P(t, 2, 1) * .5);
    life('s1p', t, { pivot: 0, mouth: 'worry', brows: 'worry', look: [-.8, 0], tilt: 3, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 5 });
    const n = Math.min(4, Math.floor(t / .8));
    life('s1m', t, { mouth: talkMouth(t, true), brows: 'up', look: [.8, -.2], tilt: -4, R: [100, -60 + (n % 2) * 16], hR: 'point', L: [80, -40], hL: 'open', seed: 1 });
    popIn('s1e', t, T('c3'));
  }
});

// ================= S2 Mummy, dreamy — "Samdhi log DEKHENGE! 💅" =================
addScene('c4', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EE"/>` + rosettes('s2r', 540, 900, .16, '#EFB0CB') + bust('s2m', MUB, 540, FLOOR + 220, 1.1) + EMO('s2e', 820, 760, '💅', 90) + sparks([[220, 620], [860, 600]], 'c4+0.2'),
  html: `<div class="title" style="top:370px;font-size:66px" data-t="c4">Samdhi log <span class="g">DEKHENGE!</span> 💅</div>`,
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1400,
  upd(t) {
    tf($('s2r'), 540, 900, 1, t * 6);
    life('s2m', t, { pivot: 0, mouth: talkMouth(t, t < T('c5') - .2), brows: 'up', look: [.3, -.8], tilt: -8, R: [40, -178], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    popIn('s2e', t, T('c4') + .3);
  }
});

// ================= S3 Mummy counts: Mehendi 💚 · Sangeet 💜 · Haldi 💛 · Shaadi ❤️ — Papa's BP 140 → 175 🚨 =================
const S3T = () => [T('c6'), T('c6') + 1.55, T('c8'), T('c9')];
addScene('c5', 'c11', {
  svg: homeBG('s3h', { noShelf: true, noClock: true }) + sofaSVG(780, FLOOR - 40) + bust('s3p', PA, 780, FLOOR + 10, .75) + BP('s3bp', 860, 600, .8) +
    stand('s3m', MU.home, 170, feet(.74), .74) +
    [['Mehendi 💚', 0], ['Sangeet 💜', 1], ['Haldi 💛', 2], ['Shaadi ❤️', 3]].map(([lb, i]) => { const s = SAREES_B[i]; const x = 140 + i * 0, y = 0;
      return `<g transform="translate(${[400, 590, 400, 590][i]},${[800, 800, 990, 990][i]})"><g id="s3s${i}" opacity="0"><rect x="-86" y="-80" width="172" height="160" rx="18" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
        `<g transform="translate(0,-14)">${foldedSilkSVG(s.c, s.b, .62)}</g><text y="60" text-anchor="middle" font-family="Inter" font-weight="900" font-size="25" fill="${C.text}">${lb}</text></g></g>`; }).join('') +
    EMO('s3sw', 900, 860, '💦', 70),
  html: LBL('c5', 'Mummy <span class="hl">ginne</span> lagin… 🤔', 'c6-0.05'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380,
  upd(t) {
    const ts = S3T();
    bpSet('s3bp', bpAt(t, [[0, 135], [ts[0], 140], [ts[1], 150], [ts[2], 160], [ts[3], 175]]));
    const hot = t > ts[3]; bpShake('s3bp', t, t > ts[1] ? (hot ? 1 : .4) : 0);
    ts.forEach((at, i) => popIn(`s3s${i}`, t, at));
    life('s3p', t, { pivot: 0, mouth: hot ? 'shock' : 'worry', brows: 'worry', look: [-.8, 0], tilt: hot ? Math.sin(t * 20) * 3 : 2, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 5 });
    const n = ts.filter(a => t > a).length;
    life('s3m', t, { mouth: t > T('c6') ? talkMouth(t, true) : 'smile', brows: 'up', look: [-.4, -.6], tilt: -4, R: [100, -60 + (n % 2) * 20], hR: 'point', L: [80, -40], hL: 'open', seed: 1 });
    popIn('s3sw', t, ts[2], 1 + .08 * Math.sin(t * 9));
  }
});

// ================= S4 "7 nayi sarees = Budget 📈 + BP 📈" — Papa clutches his chest (comic) =================
addScene('c11', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s4r', 540, 900, .16, C.goldTan) + bust('s4p', PA, 540, FLOOR + 230, 1.05) + EMO('s4e', 820, 820, '😵', 90),
  html: `<div class="pill gold" style="left:540px;top:360px;font-size:48px" data-t="c11">7 nayi sarees = </div>` +
    `<div class="pill" style="left:540px;top:470px;font-size:48px;background:#C0262D;color:#fff" data-t="c11+0.8">Budget 📈 + <b>BP</b> 📈</div>`,
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1400,
  upd(t) {
    tf($('s4r'), 540, 900, 1, t * 6); const hit = t > T('c12');
    life('s4p', t, { pivot: 0, mouth: hit ? 'shock' : 'worry', brows: 'worry', look: [0, -.4], tilt: hit ? -8 + Math.sin(t * 18) * 2 : 0, R: hit ? [12, -110] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    popIn('s4e', t, T('c12') + .3);
  }
});

// ================= S5 Nisha sneaks off with her phone 🤫 → the app: 7 saree cards "Rent ✓" =================
addScene('c13', 'c15', {
  svg: homeBG('s5h', { noShelf: true, noClock: true }) + `<g id="s5nw">${stand('s5n', NI, 0, 0, .84)}</g>` + `<g id="s5ph">${PHONE_S}</g>` + EMO('s5e', 760, 600, '🤫', 90) +
    `<g id="s5app" opacity="0"><rect width="${W}" height="${H}" fill="#FFF7D6"/>` + rosettes('s5r', 540, 900, .14, '#F2D77A') + `<g transform="translate(540,920) scale(.86)">${phoneSVG('s5p', 0, 0, 560, 1000, STACK('s5s'))}</g></g>`,
  html: LBL('c13', '<span class="hl">Chupke se</span> 🤫📲', 'c14-0.05') + LBL('c14', '🥻 Saree → <span class="hl">7 × Rent ✓</span>'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    const k = P(t, T('c13'), 1.2, E.inOut); tf($('s5nw'), lerp(260, 560, k), feet(.84) - Math.abs(Math.sin(t * 7)) * 8, 1);
    const A = life('s5n', t, { mouth: 'smirk', brows: 'up', look: [.8, .3], tilt: 6, R: [100, -60], hR: 'fist', L: [40, -178], hL: 'open', seed: 3 });
    atHand('s5ph', 's5n', A.hr, 0, -50, 10, .9); popIn('s5e', t, T('c13') + .3);
    const app = t > T('c14'); op($('s5app'), app ? 1 : 0); tf($('s5r'), 540, 900, 1, t * 6);
    for (let i = 0; i < 7; i++) { const a = P(t, T('c14') + .3 + i * .22, .25, E.back); op($(`s5s-k${i}`), a > 0 ? 1 : 0); tf($(`s5s-k${i}`), 0, 0, lerp(.4, 1, a)); }
  }
});

// ================= S6 the BP drops 📉 "120 · NORMAL ✅" — Papa relaxes 😮‍💨 =================
addScene('c15', 'c16', {
  svg: homeBG('s6h', { noShelf: true, noClock: true }) + sofaSVG(540, FLOOR - 40) + bust('s6p', PA, 540, FLOOR + 10, .85) + BP('s6bp', 540, 640, 1.1) + EMO('s6e', 800, 900, '😮‍💨', 80),
  html: LBL('c15', 'Papa ka BP… <span class="hl">NORMAL</span> ✅', '', 340, 46),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    const k = P(t, T('c15') + .3, 1.2, E.out); bpSet('s6bp', lerp(175, 120, k)); bpShake('s6bp', t, 1 - k);
    life('s6p', t, { pivot: 0, mouth: k > .8 ? 'smile' : 'worry', brows: k > .8 ? 'norm' : 'worry', closed: k > .8 && k < 1, look: [0, 0], tilt: k > .8 ? -6 : 0, R: k > .8 ? [150, -40] : CLASP, hR: 'thumb', L: CLASP, hL: 'open', seed: 5 });
    popIn('s6e', t, T('c15') + 1.3);
  }
});

// ================= S7 "Kis function mein sabse zyada shopping? 👇" — comments =================
addScene('c16', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EE"/>` + rosettes('s7r', 540, 900, .14, '#EFB0CB') + bust('s7n', NI, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s7c', ['Shaadi 😭', 'Sangeet 💃', 'Har ek 🙈', 'Reception 👑'])}</g>`,
  html: LBL('c16', 'Kis function mein sabse<br>zyada <span class="hl">shopping?</span> 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1320,
  upd(t) {
    tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c16') + .5, .6, -60, 1100);
    life('s7n', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S8 the wedding: Mummy in royal blue silk; the samdhan — "Ek se badhkar ek! 😍" · Mummy smug 💅 =================
addScene('c19', 'c21', {
  svg: weddingThemeBG('s8w', 'white') + stand('s8s', SD, 780, feet(.82), .82) + stand('s8m', MU.blue, 320, feet(.84), .84) + EMO('s8e', 130, 900, '💅', 80) + sparks([[150, 700], [470, 640]], 'c20+0.4'),
  html: BUB(720, 380, 'c20', 'Aapki sarees toh<br><b>ek se badhkar ek!</b> 😍', 38),
  noWm: true, cam: [1, 1.04], fy: 840, capY: 1360,
  upd(t) {
    const talk = t > T('c20') && t < T('c21') - .2;
    life('s8s', t, { mouth: talk ? talkMouth(t, true) : 'big', brows: 'up', look: [-.8, 0], tilt: talk ? -4 : 0, R: CLASP, L: talk ? [100, -60] : CLASP, hL: 'open', hR: 'open', seed: 6 });
    life('s8m', t, { mouth: t > T('c20') + .8 ? 'smirk' : 'grin', brows: 'up', look: [.8, -.2], tilt: t > T('c20') + .8 ? -8 : 0, R: [12, -110], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    popIn('s8e', t, T('c20') + 1.2);
  }
});

// ================= S9 Papa beside her, smiling — "Aur mera BP bhi NORMAL 😂" =================
addScene('c21', 'c23', {
  svg: weddingThemeBG('s9w', 'white') + stand('s9m', MU.blue, 330, feet(.84), .84) + stand('s9p', PA, 740, feet(.84), .84) + BP('s9bp', 900, 760, .55),
  html: BUB(700, 380, 'c22', 'Aur mera BP bhi <b>NORMAL</b> 😂', 40),
  noWm: true, cam: [1, 1.04], fy: 840, capY: 1360,
  init() { bpSet('s9bp', 120); },
  upd(t) {
    const talk = t > T('c22') && t < T('c23') - .2;
    life('s9m', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: -4, R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 1 });
    life('s9p', t, { mouth: talk ? talkMouth(t, true) : 'grin', brows: 'up', look: [-.6, 0], wink: t > T('c23') - .5, R: [150, -40], hR: 'thumb', L: [9, -14], seed: 5 });
  }
});

// ================= S10 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c23', 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s10p', 0, 0, 560, 1000, STACK('s10s'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c23+0.9') + flash('s10fl'),
  html: LBL('c23', 'Woh <span class="hl">app</span>? 🤔', 'c23+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c23+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 7; i++) op($(`s10s-k${i}`), 1); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); op($('s10s-real'), P(t, T('c23') + .9, .3));
    const f = t - T('c23') - .9; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S11 end card: Mummy (royal blue), Papa and Nisha (full body); comment box types SAREE; logo =================
addScene('c24', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBE3EE"/>` + rosettes('s11r', 540, 900, .16, '#EFB0CB') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s11p', PA, 200, feet(.72), .72) + stand('s11m', MU.blue, 540, feet(.76), .76) + stand('s11n', NI, 880, feet(.72), .72) +
    `<g transform="translate(540,470)"><g data-t="c24+0.4" data-k="pop">${commentBoxSVG('s11cb', 700)}</g></g>`,
  html: LBL('c24', 'Mummy ke liye har function ki <span class="hl">saree</span> 🥻', 'c25-0.05', 320, 38) + LBL('c25', 'Comment <span class="hl">SAREE</span> 👇', '', 320) +
    `<img id="s11wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11p', t, { mouth: 'grin', brows: 'up', look: [.5, 0], R: [150, -40], hR: 'thumb', L: [9, -14], seed: 5 });
    life('s11m', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: [12, -110], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    life('s11n', t, { mouth: 'grin', brows: 'up', look: [-.5, 0], wink: t > T('c25') + .6, R: WAVE(t, T('c24')), hR: 'open', L: [9, -14], seed: 3 });
    commentType('s11cb', t, T('c25'), 'SAREE', 700, 7);
  }
});
