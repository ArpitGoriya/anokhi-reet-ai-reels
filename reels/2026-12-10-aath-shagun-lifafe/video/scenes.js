// ===== Is season 8 shaadi, 8 shagun ke lifafe… sab almari ne diye (female voice) =====
// Komal (KOMAL_L, sea-green kurti) narrates. No amounts (brand): envelopes fill with plain notes and coins.
// App = "ek app" / "? ? ?" until the reveal. New: shagunEnvelopeSVG + envelopeFill.
const KO = KOMAL_L;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
// a wooden table top across the frame (top edge at y) — characters stand behind it (draw them first)
const tableTop = y => `<rect x="-20" y="${y}" width="${W + 40}" height="60" rx="14" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="-20" y="${y + 60}" width="${W + 40}" height="${H - y}" fill="${C.woodDark}"/><path d="M0,${y + 20} H${W}" stroke="#C99A64" stroke-width="5"/>`;
// 8 envelopes on the table: two rows of four
const ENV_POS = [...Array(8)].map((_, i) => [150 + (i % 4) * 260, (i < 4 ? 1060 : 1210)]);
const envRow = pre => ENV_POS.map(([x, y], i) => `<g transform="translate(${x},${y})"><g id="${pre}${i}">${shagunEnvelopeSVG(`${pre}e${i}`, .95)}</g></g>`).join('');
const LISTING = id => listScreen(id, { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, ['Green', 'Lehenga']);

// ================= S1 8 empty envelopes; Komal worried — "8 shaadi · 8 LIFAFE 💌😰" =================
addScene(0, 'c4', {
  svg: homeBG('s1', { noShelf: true, noClock: true, noWindow: true }) + bust('s1k', KO, 540, FLOOR - 150, 1.0) + tableTop(970) + envRow('s1v'),
  html: `<div class="title" style="top:420px;font-size:80px" data-t="-1">8 shaadi…<br><span class="g">8 LIFAFE</span> 💌😰</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) {
    const relief = t > T('c3') + .4;
    life('s1k', t, { pivot: 0, mouth: relief ? 'smile' : 'flat', brows: relief ? 'up' : 'worry', look: relief ? [0, 0] : [0, .5], tilt: relief ? -5 : 4, R: relief ? [150, -40] : CLASP, hR: relief ? 'thumb' : 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S2 December calendar, 8 dates circled; "Lifafa 💌 + Gift 🎁 + Outfit 👗" — "Budget? 😵" =================
addScene('c4', 'c8', {
  svg: homeBG('s2', { noShelf: true, noClock: true }) + `<g transform="translate(540,690)"><g data-t="c4" data-k="pop">${monthPageSVG('December', [3, 6, 9, 12, 14, 19, 23, 27])}</g></g>` +
    bust('s2k', KO, 540, FLOOR + 330, 1.0) + EMO('s2d', 790, 1060, '😵', 84),
  html: BUB(540, 990, 'c4+0.3', 'Lifafa 💌', 40, 'c5') + BUB(540, 990, 'c5', 'Lifafa 💌 + Gift 🎁 + <b>Outfit 👗</b>', 40, 'c7-0.05') + LBL('c7', 'Budget? 😵', '', 990, 50),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    const daze = t > T('c7');
    life('s2k', t, { pivot: 0, mouth: daze ? 'shock' : 'flat', brows: 'worry', look: [0, -.6], tilt: daze ? Math.sin(t * 7) * 6 : 3, R: daze ? [40, -178] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 1 });
    popIn('s2d', t, T('c7') + .2);
  }
});

// ================= S3 "Par is baar kuch alag hua… 👀" — Komal winks =================
addScene('c8', 'c9', {
  svg: homeBG('s3') + bust('s3k', KO, 540, FLOOR + 200, 1.15),
  html: LBL('c8', 'Par is baar <span class="hl">kuch alag</span> hua… 👀'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  upd(t) { life('s3k', t, { pivot: 0, mouth: 'grin', brows: 'up', wink: t > T('c8') + .8, look: [0, 0], tilt: -6, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 }); }
});

// ================= S4 flashback (full colour): last year's outfits out of the almari → the app ("? ? ?") — "Rent par ✓" =================
addScene('c9', 'c11', {
  svg: homeBG('s4', { noShelf: true, noClock: true, noWindow: true }) + almirahSVG('s4al', 250, FLOOR, 1.05) +
    `<g transform="translate(720,860) scale(.78)">${phoneSVG('s4ph', 0, 0, 560, 1000, LISTING('s4l'))}</g>` + flashbackFrameSVG(),
  html: LBL('c9', '⏪ Pichle saal ke <span class="hl">outfits</span>', 'c10-0.05') + LBL('c10', '<span class="hl">Ek app</span> pe · Rent par ✓'),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  init() { $('s4al-inside').innerHTML = almirahOutfitsInside('s4al'); },
  upd(t) {
    const o = P(t, T('c9') + .1, .5, E.out); tf($('s4al-dL'), 0, 0, lerp(1, .13, o), 0, -150, 0, 1); tf($('s4al-dR'), 0, 0, lerp(1, .13, o), 0, 150, 0, 1);
    [0, 1, 2, 3].forEach(i => op($(`s4l-s${i}`), P(t, T('c10') + i * .25, .15)));
    op($('s4l-card'), P(t, T('c10') + 1.1, .25));
  }
});

// ================= S5 each booking fills an envelope: 🔔 Saree, Lehenga, then fast 3–8 — counter "1/8 → 8/8 ✅" =================
const FILL_AT = () => [T('c11') + .5, T('c13') + .3, T('c15'), T('c15') + .45, T('c15') + .9, T('c16'), T('c16') + .4, T('c16') + .8];
const NOTIFS = ['Saree', 'Lehenga', 'Gown'];
addScene('c11', 'c17', {
  svg: homeBG('s5', { noShelf: true, noClock: true }) + bust('s5k', KO, 540, FLOOR - 150, 1.0) + tableTop(970) + envRow('s5v') +
    NOTIFS.map((n, i) => `<g transform="translate(540,500)"><g id="s5n${i}" opacity="0">${notifSVG('Booking 🔔', n + ' booked ✓', 680)}</g></g>`).join(''),
  html: `<div class="pill gold" style="left:540px;top:320px;font-size:52px" data-t="c11"><span id="s5c">0</span><span id="s5s">/8 lifafe 💌</span></div>`,
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    const at = FILL_AT(); let n = 0;
    at.forEach((a, i) => { envelopeFill(`s5ve${i}`, P(t, a, .45)); if (t > a + .3) n = i + 1; const g = $(`s5v${i}`); tf(g, 0, -hop(t, a, 30), 1); });
    $('s5c').textContent = n; $('s5s').textContent = n === 8 ? '/8 lifafe ✅' : '/8 lifafe 💌';
    const nt = [[at[0] - .3, at[1] - .4], [at[1] - .3, at[2] - .3], [at[2] - .2, T('c17')]];
    nt.forEach(([a, b], i) => { const el = $(`s5n${i}`); op(el, t > a && t < b ? 1 : 0); tf(el, 0, (1 - P(t, a, .3, E.back)) * -60, 1); });
    const happy = n > 0;
    life('s5k', t, { pivot: 0, mouth: n === 8 ? 'grin' : happy ? 'smile' : 'o', brows: 'up', look: [0, .5], tilt: n === 8 ? -6 : 0, L: n === 8 ? [150, -150] : CLASP, R: n === 8 ? [150, -150] : CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S6 "Aapka kitne lifafon ka kharcha hua? 👇" — comments float up =================
addScene('c17', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#DDF3EC"/>` + rosettes('s6r', 540, 900, .14, '#A6D3B0') + bust('s6k', KO, 300, FLOOR + 200, .95) +
    `<g transform="translate(540,0)">${commentChipsSVG('s6c', ['5 😭', '10 🙈', 'Gin hi nahi sakti 😂', 'Har hafte ek 💌'])}</g>`,
  html: LBL('c17', 'Aapka kitne <span class="hl">lifafon</span> ka kharcha hua? 👇', '', 320, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1420,
  upd(t) {
    tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c17') + .3, .55, -40, 1150);
    life('s6k', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S7 at a wedding: Komal hands a full envelope to the couple — "8/8 lifafe ✅ · Sab ALMARI se 😎" =================
addScene('c19', 'c21', {
  svg: weddingBG({}) + stand('s7d', DULHAN_BF, 650, feet(.76), .76) + stand('s7g', GROOMS_SB[0], 880, feet(.8), .8) + stand('s7k', KO, 280, feet(.8), .8) +
    `<g id="s7e">${shagunEnvelopeSVG('s7ee', .6)}</g>` + sparks([[540, 640], [960, 700], [140, 700]], 'c19+0.6'),
  html: LBL('c19', '8 shaadiyan · <span class="hl">8/8 lifafe</span> ✅', 'c20-0.05') + LBL('c20', 'Sab <span class="hl">ALMARI</span> se 😎'),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  init() { envelopeFill('s7ee', 1); },
  upd(t) {
    const give = P(t, T('c19') + .3, .6, E.io);
    const K = life('s7k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: -3, R: [lerp(30, 95, give), lerp(-20, -60, give)], hR: 'open', L: [9, -14], seed: 1 });
    atHand('s7e', 's7k', K.hr, 30, -10, -8, 1);
    life('s7d', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: CLASP, L: CLASP, hL: 'open', hR: 'open', seed: 3 });
    life('s7g', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], R: CLASP, L: [9, -14], hR: 'open', seed: 5 });
  }
});

// ================= S8 "Outfits gaye shaadi mein… shagun aaya almari se 😎" =================
addScene('c21', 'c24', {
  svg: homeBG('s8', { noShelf: true, noClock: true }) + almirahSVG('s8al', 540, FLOOR, 1.15) + [...Array(5)].map((_, i) => `<g id="s8f${i}" opacity="0">${shagunEnvelopeSVG(`s8fe${i}`, .6)}</g>`).join(''),
  html: `<div class="title" style="top:330px;font-size:72px" data-t="c21">Outfits gaye <span class="g">shaadi</span> mein…</div>` +
    `<div class="title" style="top:470px;font-size:72px" data-t="c22">shagun aaya <span class="g">almari</span> se 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  init() { $('s8al-inside').innerHTML = almirahOutfitsInside('s8al'); [...Array(5)].forEach((_, i) => envelopeFill(`s8fe${i}`, 1)); },
  upd(t) {
    const o = P(t, T('c21'), .5, E.out); tf($('s8al-dL'), 0, 0, lerp(1, .13, o), 0, -150, 0, 1); tf($('s8al-dR'), 0, 0, lerp(1, .13, o), 0, 150, 0, 1);
    [...Array(5)].forEach((_, i) => { const a = T('c22') + i * .25, k = P(t, a, .7, E.out); const el = $(`s8f${i}`); op(el, t > a ? 1 : 0);
      const ang = (-150 + i * 30) * Math.PI / 180; tf(el, 540 + Math.cos(ang) * 380 * k, 900 + Math.sin(ang) * 260 * k, lerp(.3, 1, k), (i - 2) * 8); });
  }
});

// ================= S9 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c24', 'c25', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s9ph', 0, 0, 560, 1000, LISTING('s9l'))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c24+0.9') + flash('s9fl'),
  html: LBL('c24', 'Woh <span class="hl">app</span>? 🤔', 'c24+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c24+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { [0, 1, 2, 3].forEach(i => op($(`s9l-s${i}`), 1)); op($('s9l-card'), 1); },
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6); op($('s9l-real'), P(t, T('c24') + .9, .3));
    const f = t - T('c24') - .9; op($('s9fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S10 end card: Komal (full body) by her almari, a full envelope in hand; comment box types RENT; logo =================
addScene('c25', 9999, {
  svg: homeBG('s10', { noShelf: true, noClock: true }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + almirahSVG('s10al', 290, FLOOR, .95) + stand('s10k', KO, 680, feet(.8), .8) +
    `<g id="s10e">${shagunEnvelopeSVG('s10ee', .55)}</g>` + sparks([[160, 760], [940, 720]], 'c25+0.2') + `<g transform="translate(540,450)"><g data-t="c25+0.5" data-k="pop">${commentBoxSVG('s10cb', 700)}</g></g>`,
  html: LBL('c25', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c27-0.05', 300, 40) + LBL('c27', 'Comment <span class="hl">RENT</span> 👇', '', 300) +
    `<img id="s10wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); envelopeFill('s10ee', 1); },
  upd(t) {
    const K = life('s10k', t, { mouth: 'grin', brows: 'up', look: [-.1, 0], L: WAVE(t, T('c25')), hL: 'open', R: [120, -60], hR: 'open', wink: t > T('c27'), seed: 1 });
    atHand('s10e', 's10k', K.hr, 20, -20, 8, 1);
    commentType('s10cb', t, T('c27') + .1, 'RENT', 700, 7);
  }
});
