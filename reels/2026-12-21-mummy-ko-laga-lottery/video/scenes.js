// ===== Mummy ko laga mujhe LOTTERY lagi hai… phone roz bolta "prapt hua" (female voice) =====
// Kinjal (KINJAL_LT) narrates; Mummy (MUMMY_LT), Papa (PAPA_DN), bhai (BHAI_LT). Her lehengas WINE_LT, MUSTARD_LT.
// No ₹ amounts; generic voice alert (no app logo). App = "? ? ?"; name at the reveal. Full bodies everywhere.
const KJ = KINJAL_LT, MM = MUMMY_LT, PP = PAPA_DN, BH = BHAI_LT, LEH_LT = [WINE_LT, MUSTARD_LT], NAMES_LT = ['Wine Lehenga', 'Mustard Lehenga'];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true }, o));
const ALERT = (x, y, at, out = '') => BUB(x, y, at, '💰 <b>PRAPT HUA!</b> 🔊', 36, out);
// the phone "speaks": waves pulse for 1.4 s after each alert time
const speak = (id, t, times) => { const on = times.some(a => t > a && t < a + 1.4); [0, 1, 2].forEach(i => op($(`${id}-w${i}`), on ? .4 + .6 * Math.abs(Math.sin(t * 8 - i)) : 0)); };
const TEA = id => `<g id="${id}"><g transform="scale(.9)">${teaCupSVG(true)}</g></g>`;
const SIDE = (x) => `<g transform="translate(${x},${FLOOR})"><rect x="-110" y="-230" width="220" height="24" rx="6" fill="${C.wood}" stroke="${OL}" stroke-width="5"/><path d="M-90,-206 V0 M90,-206 V0" stroke="${C.woodDark}" stroke-width="14"/></g>`;

// ================= S1 hook: kitchen, the phone on the counter "speaks" 🔊 "💰 PRAPT HUA!" · Mummy frozen, cup mid-air, eyes huge 😳 =================
addScene(0, 'c4', {
  svg: kitchenBG('s1') + `<g transform="translate(700,${FLOOR - 250}) scale(1.5)">${voiceAlertSVG('s1ph')}</g>` + stand('s1m', MM, 300, feet(.8), .8) + TEA('s1tea') + EMO('s1e', 430, 560, '😳', 64),
  html: `<div class="title" style="top:370px;font-size:52px" data-t="-1" data-out="c3">Mummy ko laga mujhe <span class="g">LOTTERY</span> lagi hai 😳</div>` +
    ALERT(720, 820, -1, 'c3') + LBL('c3', 'Sach kya tha? <span class="hl">End tak</span> dekho 👀', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    speak('s1ph', t, [-1, 0.2, T('c2') + 2]);
    const A = life('s1m', t, { mouth: 'shock', brows: 'up', look: [.9, .2], R: [60, -50], hR: 'fist', L: [9, -14], seed: 9 });
    atHand('s1tea', 's1m', A.hr, 0, -20); popIn('s1e', t, .4);
  }
});

// ================= S2 Subah ☕ / Dopahar 🌤️ / Raat 🌙: the window sky changes; each time the phone says "PRAPT HUA" and Mummy gets more shocked =================
const AL = ['c4+1.1', 'c5+0.9', 'c6+1.0'];
addScene('c4', 'c7', {
  svg: HOME('s2') + `<g transform="translate(90,420)">${skyWindowSVG('s2w')}</g>` + SIDE(820) + `<g transform="translate(820,${FLOOR - 250})">${voiceAlertSVG('s2ph')}</g>` +
    stand('s2m', MM, 500, feet(.8), .8) + TEA('s2tea') + EMO('s2e', 640, 520, '😳', 60) + EMO('s2e2', 640, 520, '😱', 72),
  html: LBL('c4', '<span class="hl">SUBAH</span> ☕ 🔊', 'c5', 300, 50) + LBL('c5', '<span class="hl">DOPAHAR</span> 🌤️ 🔊', 'c6', 300, 50) + LBL('c6', '<span class="hl">RAAT</span> 🌙 🔊', '', 300, 50) +
    ALERT(800, 620, AL[0], 'c5') + ALERT(800, 620, AL[1], 'c6') + ALERT(800, 620, AL[2]),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    const al = AL.map(T); speak('s2ph', t, al);
    const ph = t < T('c5') ? 0 : t < T('c6') ? 1 : 2;
    $('s2w-sky').setAttribute('fill', ['#FFD9A0', '#8FD3F4', '#1E2A4A'][ph]);
    op($('s2w-sun'), ph < 2 ? 1 : 0); tf($('s2w-sun'), ph === 1 ? 40 : 0, ph === 1 ? -120 : 0); op($('s2w-moon'), ph === 2 ? 1 : 0);
    const shocked = t > al[ph];
    const A = life('s2m', t, { mouth: shocked ? (ph === 2 ? 'shock' : 'o') : 'smile', brows: 'up', look: [.9, 0], tilt: shocked ? -ph * 3 : 0,
      R: ph === 0 ? [100, -60] : ph === 2 && shocked ? [160, -170] : [9, -14], hR: ph === 0 ? 'fist' : 'open', L: ph === 2 && shocked ? [160, -170] : [9, -14], hL: 'open', seed: 9 });
    op($('s2tea'), ph === 0 ? 1 : 0); if (ph === 0) atHand('s2tea', 's2m', A.hr, 0, -20);
    op($('s2e'), shocked && ph < 2 ? 1 : 0); popIn('s2e2', t, al[2]);
  }
});

// ================= S3 living room: Mummy to Papa "Iski LOTTERY lagi hai… ya kuch GADBAD! 😱" · Papa lowers the paper 😳 · bhai grabs popcorn 🍿 =================
addScene('c7', 'c9', {
  svg: HOME('s3') + sofaSVG(560, FLOOR) + stand('s3m', MM, 230, feet(.78), .78) + stand('s3p', PP, 540, feet(.8), .8) + stand('s3b', BH, 900, feet(.66), .66) +
    `<g id="s3np"><g transform="scale(.7)">${newspaperSVG()}</g></g><g id="s3pc">${popcornSVG(.7)}</g>` + EMO('s3e', 690, 520, '😳', 56) + EMO('s3e2', 960, 600, '🍿', 56),
  html: BUB(400, 440, 'c7+1.5', 'Iski <b>LOTTERY</b> lagi hai… ya kuch <b>GADBAD!</b> 😱', 32, 'c8'),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    life('s3m', t, { mouth: t > T('c7') + 1.5 && t < T('c8') - .2 ? talkMouth(t, true) : 'o', brows: 'up', look: [.9, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 9 });
    const down = P(t, T('c8'), .5, E.out);
    const A = life('s3p', t, { mouth: down > .5 ? 'o' : 'flat', brows: 'up', look: [down > .5 ? -.8 : 0, down > .5 ? 0 : .5], R: [30, lerp(-60, -10, down)], hR: 'fist', L: [30, lerp(-60, -10, down)], hL: 'fist', seed: 4 });
    { const a = toScene('s3p', A.hr), b = toScene('s3p', A.hl); tf($('s3np'), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 20); }
    const grab = t > T('c8') + 1.6;
    const B = life('s3b', t, { mouth: grab ? 'grin' : 'o', brows: 'up', look: [-.9, 0], R: [9, -14], L: grab ? [100, -60] : [9, -14], hL: 'fist', seed: 21 });
    op($('s3pc'), grab ? 1 : 0); atHand('s3pc', 's3b', B.hl, 0, 20); popIn('s3e', t, T('c8') + .5); popIn('s3e2', t, T('c8') + 1.8);
  }
});

// ================= S4 comments — "Har notification pe JASOOS kaun? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF4DE"/>` + rosettes('s4r', 540, 900, .14, '#F6E2B8') + stand('s4m', MM, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s4c', ['Mummy 🕵️‍♀️', 'Papa 😂', 'Saare 😭', 'Bhai 🍿'])}</g>`,
  html: LBL('c9', 'Har notification pe <span class="hl">JASOOS</span> kaun? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1200,
  upd(t) { tf($('s4r'), 540, 900, 1, t * 6); commentChips('s4c', 4, t, T('c9') + .3, .8, -60, 1100); life('s4m', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 }); }
});

// ================= S5 the panel: Mummy, Papa, bhai in a row facing Kinjal — "Sach batao… PAISE kahan se? 🤨" =================
addScene('c10', 'c11', {
  svg: HOME('s5') + stand('s5m', MM, 170, feet(.74), .74) + stand('s5p', PP, 400, feet(.76), .76) + stand('s5b', BH, 610, feet(.64), .64) + stand('s5k', KJ, 900, feet(.76), .76) + EMO('s5e', 1000, 520, '😅', 56),
  html: BUB(380, 440, 'c10+1.4', 'Sach batao… <b>PAISE</b> kahan se? 🤨', 38),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  upd(t) {
    life('s5m', t, { mouth: t > T('c10') + 1.4 && t < T('c11') - .2 ? talkMouth(t, true) : 'flat', brows: 'angry', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
    life('s5p', t, { mouth: 'flat', brows: 'up', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 4 });
    life('s5b', t, { mouth: 'grin', brows: 'up', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 21 });
    life('s5k', t, { mouth: 'worry', brows: 'worry', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s5e', t, T('c10') + .6);
  }
});

// ================= S6 the app "? ? ?": Wine and Mustard lehengas "Rent ✓" · 🔔 · "Har booking = 'PRAPT HUA' 🔊😎" =================
addScene('c11', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F4F1"/>` + rosettes('s6r', 640, 900, .14, '#CBE7E1') + stand('s6k', KJ, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s6ph', 0, 0, 560, 1000, returnsScreen('s6a', LEH_LT, NAMES_LT))}</g>` + EMO('s6bell', 900, 520, '🔔', 70),
  html: LBL('c12+3.0', 'Har booking = <span class="hl">"PRAPT HUA"</span> 🔊😎', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s6r'), 640, 900, 1, t * 6); [0, 1].forEach(i => op($(`s6a-r${i}`), P(t, T('c12') + .4 + i * .6, .2)));
    const ring = t > T('c12') + 3.0; op($('s6bell'), ring ? 1 : 0); tf($('s6bell'), 0, 0, 1, ring ? Math.sin(t * 20) * 14 : 0);
    life('s6k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S7 Papa nods wisely — "Lottery nahi… ALMARI lagi hai 😄" =================
addScene('c13', 'c14', {
  svg: HOME('s7') + stand('s7k', KJ, 230, feet(.74), .74) + stand('s7p', PP, 560, feet(.8), .8) + stand('s7m', MM, 880, feet(.76), .76),
  html: BUB(540, 440, 'c13+0.6', 'Lottery nahi… <b>ALMARI</b> lagi hai 😄', 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    life('s7p', t, { mouth: t > T('c13') + .6 && t < T('c14') - .3 ? talkMouth(t, true) : 'smile', brows: 'up', closed: t < T('c13') + .6, tilt: Math.sin(t * 4) * 5, look: [0, .2], R: [100, -60], hR: 'point', L: [9, -14], seed: 4 });
    life('s7k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s7m', t, { mouth: 'o', brows: 'up', look: [-.8, 0], R: [9, -14], L: [9, -14], seed: 9 });
  }
});

// ================= S8 Mummy opens her almari of sarees — "MERE phone se bhi bolna chahiye. ABHI ke abhi! 😤" · bhai laughing 😂 =================
addScene('c14', 'c15', {
  svg: HOME('s8') + almirahSVG('s8al', 260, FLOOR, 1) + stand('s8m', MM, 560, feet(.8), .8) + stand('s8b', BH, 820, feet(.64), .64) + stand('s8k', KJ, 980, feet(.7), .7) + EMO('s8e', 820, 600, '😂', 56),
  html: BUB(540, 440, 'c14+1.65', '<b>MERE</b> phone se bhi bolna chahiye. <b>ABHI</b> ke abhi! 😤', 30),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1220,
  init() { $('s8al-inside').innerHTML = [['#7A4FA0', '#5D3A7E'], ['#C0262D', '#97151B'], ['#1F8A8A', '#166B6B']].map(([c, d], i) => `<g transform="translate(${-90 + i * 90},-470)">${sareeHangerSVG(c, d, C.gold, .45)}</g>`).join(''); },
  upd(t) {
    const k = P(t, T('c14') + .6, .5, E.out); tf($('s8al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s8al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    const talk = t > T('c14') + 1.65;
    life('s8m', t, { mouth: talk ? talkMouth(t, t < T('c15') - .3) : 'smile', brows: talk ? 'angry' : 'up', look: [talk ? .7 : -.7, 0], R: talk ? [60, -40] : [9, -14], hR: 'point', L: talk ? [9, -14] : [100, -60], hL: 'open', seed: 9 });
    life('s8b', t, { mouth: 'big', brows: 'up', closed: talk, look: [-.9, 0], tilt: Math.sin(t * 12) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 21 });
    life('s8k', t, { mouth: 'grin', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    popIn('s8e', t, T('c14') + 2.4);
  }
});

// ================= S9 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s9p', 0, 0, 560, 1000, returnsScreen('s9a', LEH_LT, NAMES_LT))}</g>` +
    sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s9fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1].forEach(i => op($(`s9a-r${i}`), 1)); },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); op($('s9a-real'), P(t, T('c15') + .9, .3));
    const f = t - T('c15') - .9; op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S10 end card: Kinjal and Mummy; comment box types RENT; "Mummy ko bhejo 😂" =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E6F4F1"/>` + rosettes('s10r', 540, 900, .16, '#CBE7E1') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s10k', KJ, 380, feet(.72), .72) + stand('s10m', MM, 720, feet(.72), .72) +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s10cb', 700)}</g></g>`,
  html: LBL('c16', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c17', 320, 42) +
    LBL('c17', '<span class="hl">Mummy</span> ko bhejo 😂', '', 320, 46) +
    `<img id="s10wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6);
    life('s10k', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s10m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 9 });
    commentType('s10cb', t, T('c16') + 1.0, 'RENT', 700, 7);
  }
});
