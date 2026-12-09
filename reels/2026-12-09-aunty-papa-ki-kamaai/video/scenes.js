// ===== Aunty ne bola: "Har shaadi mein naya lehenga? Papa ki kamaai uda rahi hai!" (wedding lunch area; female voice) =====
// Disha (DISHA_R) narrates; her Mummy (MUMMY_DS), Kokila aunty (KOKILA) and her son (KOKILA_SON).
// The app stays "ek app" / "? ? ?" until the reveal before the CTA (Dhruvi's standing wish). No prices or saving claims.
const DS = DISHA_R, LOOK_KEYS = ['mehendi', 'sangeet', 'shaadi', 'reception', 'sky'];
const LOOK_LEH = DISHA_LOOKS.map(([c, d, p]) => ({ c, d, dupatta: p }));
const LOOK_TAGS = ['Mehendi 💛', 'Sangeet 💗', 'Shaadi ❤️', 'Reception 💙', 'Aaj 🩵'];
const LOOK_BG = ['#FFF1C9', '#FFE1EC', '#FFE0DC', '#DCE6F5', '#E3F3FB'];
const LOOK_AT = ['c13', 'c14', 'c15', 'c16', 'c17'];
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const trio = (id, swap) => stand(id + 'd', DS.sky, swap ? 470 : 190, feet(.72), .72) + stand(id + 'm', MUMMY_DS, swap ? 190 : 450, feet(.72), .72) + stand(id + 'k', KOKILA, 800, feet(.76), .76) +
  `<g id="${id}sp">${spoonSVG(110)}</g><g id="${id}pl">${plateSVG(true)}</g>`;
function kokila(id, t, o = {}) {
  const K = life(id + 'k', t, Object.assign({ mouth: 'smile', brows: 'up', look: [-.8, 0], L: [9, -14], hL: 'fist', R: [60, -110], hR: 'open', seed: 4 }, o));
  atHand(id + 'sp', id + 'k', K.hl, 0, 10, o.spoonR == null ? -60 : o.spoonR, .8); atHand(id + 'pl', id + 'k', K.hr, 10, -10, 0, .7);
  return K;
}
const listPhone = (id, at) => phoneSVG(id + 'ph', 0, 0, 560, 1000, rentalsScreen(id, LOOK_LEH, ['Mehendi', 'Sangeet', 'Shaadi', 'Reception', 'Aaj'], { mystery: true }));

// ================= S1 the lunch table: Kokila aunty points her spoon — "Papa ki kamaai uda rahi hai! 🙄" — Mummy shrinks =================
addScene(0, 'c6', {
  svg: lunchAreaBG('s1') + trio('s1'),
  html: `<div class="title" style="top:330px;font-size:64px;-webkit-text-stroke-color:#4a0002" data-t="-1" data-out="c3">Aunty ne <span class="g">SABKE</span> saamne bola 😳</div>` +
    bub(560, 330, 880, 'c3', '', '"Har shaadi mein <span class="hl">NAYA</span> lehenga? Papa ki kamaai uda rahi hai!" 🙄', 38),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const loud = t > T('c3') - .2, jab = loud ? Math.sin(t * 10) * 6 : 0;
    kokila('s1', t, { mouth: loud ? talkMouth(t, true) : 'smile', brows: loud ? 'angry' : 'up', L: loud ? [80 + jab, -10] : [40, -60], spoonR: loud ? -95 : -40 });
    const shrink = P(t, T('c4'), .6, E.io);
    life('s1m', t, { mouth: shrink > .3 ? 'worry' : 'smile', brows: shrink > .3 ? 'worry' : 'up', look: [.6, .3 * shrink], tilt: -5 * shrink, y: 14 * shrink, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 2 });
    life('s1d', t, { mouth: loud ? 'flat' : 'smile', brows: 'up', look: [.8, 0], L: [9, -14], R: [9, -14], seed: 1 });
  }
});

// ================= S2 the guests turn round 👀 — Disha stays calm — "Jawab? End mein twist hai 👀" =================
addScene('c6', 'c10', {
  svg: lunchAreaBG('s2') + trio('s2') + sparks([[190, 560]], 'c8'),
  html: pillH(540, 340, 'c7', 'Sab <span class="hl">dekhne</span> lage 👀', 'gold', 'c8-0.05') + pillH(540, 340, 'c8', 'Jawab? <span class="hl">End mein twist hai</span> 👀', 'gold'),
  noWm: true, cam: [1.03, 1.06], fy: 820,
  upd(t) {
    guestsTurn('s2', P(t, T('c7'), .6));
    kokila('s2', t, { mouth: 'flat', brows: 'angry', L: [70, -10], spoonR: -95 });
    life('s2m', t, { mouth: 'worry', brows: 'worry', look: [.6, .3], tilt: -5, y: 14, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 2 });
    life('s2d', t, { mouth: t > T('c8') ? 'smile' : 'flat', brows: 'up', look: t > T('c8') ? [0, 0] : [.8, 0], tilt: t > T('c8') ? 5 : 0, L: [9, -14], R: t > T('c8') ? CLASP : [9, -14], hR: 'open', seed: 1 });
  }
});

// ================= S3 montage: 5 weddings, 5 looks — the counter — then Disha in each look =================
const frames = LOOK_LEH.map((lk, i) => `<g transform="translate(${130 + i * 205},${i % 2 ? 860 : 780})"><g data-t="c10+${(.3 + i * .15).toFixed(2)}" data-k="pop" data-out="c13">` +
  `<rect x="-90" y="-130" width="180" height="250" rx="18" fill="#fff" stroke="${OL}" stroke-width="5"/><rect x="-78" y="-118" width="156" height="180" rx="10" fill="${LOOK_BG[i]}"/>` +
  `<g transform="translate(0,-90)">${lehengaHangerSVG('', lk, .32)}</g><text y="100" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">Shaadi ${i + 1}</text></g></g>`).join('');
addScene('c10', 'c18', {
  svg: `<rect id="s3bg" width="${W}" height="${H}" fill="#FFF3E0"/><circle cx="540" cy="820" r="420" fill="url(#glow)" opacity=".7"/>` + rosettes('s3r', 540, 820, .12, C.gold) + frames +
    LOOK_KEYS.map((k, i) => `<g id="s3w${i}" opacity="0">${stand('s3p' + i, DS[k], 540, feet(.84), .84)}</g>`).join('') + flash('s3fl'),
  html: pillH(540, 1230, 'c11', '<span class="hl">5 shaadi</span> · 5 looks ✨', 'maroon') +
    LOOK_AT.map((a, i) => pillH(540, 340, a, LOOK_TAGS[i], 'gold', i < 4 ? `${LOOK_AT[i + 1]}-0.05` : '')).join(''),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1390,
  upd(t) {
    tf($('s3r'), 540, 820, 1, t * 6);
    let cur = -1; LOOK_AT.forEach((a, i) => { if (t >= T(a)) cur = i; });
    $('s3bg').setAttribute('fill', cur >= 0 ? LOOK_BG[cur] : '#FFF3E0');
    LOOK_KEYS.forEach((k, i) => {
      op($('s3w' + i), i === cur ? 1 : 0);
      if (i === cur) { const k2 = P(t, T(LOOK_AT[i]), .25, E.out); tf($('s3w' + i), 0, (1 - k2) * 40, 1); life('s3p' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: [-5, 5, -3, 4, 0][i], R: [[150, -40], [120, -60], [9, -14], [150, -60], [130, -40]][i], hR: ['open', 'two', 'open', 'open', 'open'][i], L: [[9, -14], [120, -60], CLASP, [9, -14], [130, -40]][i], hL: 'open', seed: 1 }); }
    });
    const fl = cur >= 0 ? t - T(LOOK_AT[cur]) : -1; op($('s3fl'), fl > 0 && fl < .2 ? (1 - fl / .2) * .5 : 0);
  }
});

// ================= S4 "Lekin asli twist toh ab aaya" =================
addScene('c18', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s4r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c18+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c18">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s4r'), 540, 860, 1, t * 8); }
});

// ================= S5 Disha calmly turns her phone towards aunty =================
addScene('c19', 'c20', {
  svg: lunchAreaBG('s5') + trio('s5', true) + `<g id="s5ph">${phoneSVG('s5pp', 0, 0, 560, 1000, rentalsScreen('s5r', LOOK_LEH, ['Mehendi', 'Sangeet', 'Shaadi', 'Reception', 'Aaj'], { mystery: true }))}</g>`,
  html: pillH(540, 340, 'c19', '📲 <span class="hl">Phone</span> dikhaya 😌', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const out = P(t, T('c19') + .2, .6, E.io);
    const D = life('s5d', t, { mouth: 'smile', brows: 'up', look: [.8, 0], tilt: 4, R: [lerp(30, 85, out), lerp(-100, -20, out)], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s5ph', 's5d', D.hr, 10, 70, 0, .2 + out * .05); for (let i = 0; i < 5; i++) op($(`s5r-r${i}`), 1);
    kokila('s5', t, { mouth: 'flat', brows: 'angry', L: [40, -60], look: [-.8, .2], spoonR: -40 });
    life('s5m', t, { mouth: 'worry', brows: 'worry', look: [.6, 0], L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 2 });
  }
});

// ================= S6 the phone: "? ? ? · My Rentals" — 5 cards, each "Rented ✓" =================
addScene('c20', 'c22', {
  svg: lunchAreaBG('s6') + `<rect width="${W}" height="${H}" fill="#2A1A14" opacity=".35"/>` +
    `<g transform="translate(540,830) scale(.92)"><g data-t="c20" data-k="pop">${phoneSVG('s6pp', 0, 0, 560, 1000, rentalsScreen('s6r', LOOK_LEH, ['Mehendi', 'Sangeet', 'Shaadi', 'Reception', 'Aaj'], { mystery: true }))}</g></g>`,
  html: pillH(540, 300, 'c21', 'Paanchon <span class="hl">rent pe</span> ✓', 'green'),
  noWm: true, cam: [1, 1.04], fy: 830, capY: 1420,
  upd(t) { for (let i = 0; i < 5; i++) { const k = P(t, T('c20') + .2 + i * .3, .25, E.out); op($(`s6r-r${i}`), k); } }
});

// ================= S7 split card: "Aunty ki beti: 1 lehenga, 1 baar 💸" / "Disha: 5 shaadi, 5 looks 😌" — "Papa ki kamaai SAFE hai" =================
const panelTitle = (a, b, col) => `<text x="540" y="430" text-anchor="middle" font-family="Inter" font-weight="900" font-size="50" fill="${col}">${a}</text><text x="540" y="490" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="${C.text}">${b}</text>`;
const leftSide = `<rect width="${W}" height="${H}" fill="#F6E1D6"/>` + panelTitle('Aunty ki beti', '1 lehenga, 1 baar 💸', C.red) + `<circle cx="540" cy="820" r="300" fill="url(#glow)" opacity=".6"/><g transform="translate(540,700)">${lehengaHangerSVG('', { c: '#B3202A', d: '#8A1820', dupatta: '#F2C14E' }, .95)}</g>`;
const rightSide = `<rect width="${W}" height="${H}" fill="#E3F3FB"/>` + panelTitle('Disha', '5 shaadi, 5 looks 😌', C.emeraldDark) + LOOK_LEH.map((lk, i) => `<g transform="translate(${[400, 680, 540, 400, 680][i]},${[560, 560, 760, 960, 960][i]})">${lehengaHangerSVG('', lk, .45)}</g>`).join('');
addScene('c22', 'c25', {
  svg: splitPanel(-1, 's7L', leftSide) + splitPanel(1, 's7R', rightSide) + splitLineSVG('s7line'),
  html: bub(540, 1170, 760, 'c23', '', '"Aunty, Papa ki kamaai bilkul <span class="hl">SAFE</span> hai" 😌', 40),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1390,
  upd(t) {}
});

// ================= S8 Mummy's face lights up, she sits up straight, proud 😎 =================
addScene('c25', 'c26', {
  svg: lunchAreaBG('s8') + `<circle cx="450" cy="780" r="360" fill="url(#glow)" opacity=".7"/>` + trio('s8') + sparks([[450, 520], [300, 600], [600, 600]], 'c25+0.2'),
  html: pillH(540, 340, 'c25', 'Mummy: <span class="hl">proud</span> 😎', 'gold'),
  noWm: true, cam: [1, 1.08], fy: 760,
  upd(t) {
    const up = P(t, T('c25'), .5, E.out);
    life('s8m', t, { mouth: up > .5 ? 'grin' : 'worry', brows: 'up', look: [-.4, -.2], tilt: lerp(-5, 4, up), y: lerp(14, -6, up), L: up > .5 ? [9, -14] : CLASP, R: up > .5 ? [60, -110] : CLASP, hR: 'fist', hL: 'open', seed: 2 });
    life('s8d', t, { mouth: 'smile', brows: 'up', look: [.7, 0], wink: t > T('c25') + .6, L: [9, -14], R: [9, -14], seed: 1 });
    kokila('s8', t, { mouth: 'o', brows: 'up', L: [40, -60], spoonR: -40 });
  }
});

// ================= S9 "Aapke rishtedaaron mein aisi aunty hai? 👇" — comment chips =================
addScene('c26', 'c29', {
  svg: bokehBG('s9') + bust('s9p', DS.sky, 740, FLOOR + 160, 1.25) + `<g transform="translate(300,940)">${commentChipsSVG('s9k', ['Har shaadi mein 😭', '2-3 hain 🙈', 'Main hi hoon 😂'])}</g>`,
  html: pillH(540, 340, 'c26', 'Aapke rishtedaaron mein <span class="hl">aisi aunty</span> hai? 👇', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1390,
  upd(t) {
    bokehUpd('s9', t); commentChips('s9k', 3, t, T('c27'), .6, -240, 120);
    life('s9p', t, { pivot: 0, mouth: talkMouth(t, true), brows: 'up', look: [-.5, 0], tilt: Math.sin(t * 2) * 3, R: [9, -14], L: t > T('c28') ? [150, -60] : [9, -14], hL: 'point', seed: 1 });
  }
});

// ================= S10 aunty goes quiet, puts the plate down… then softly: "Beta… mere bete ki shaadi hai, uski behen ko bhi bata dena 🙏" =================
addScene('c29', 'c33', {
  svg: lunchAreaBG('s10', { noBuffet: true }) + trio('s10') + `<g id="s10sw">${stand('s10s', KOKILA_SON, 0, feet(.78), .78)}</g>`,
  html: pillH(540, 340, 'c29', 'Aunty… <span class="hl">chup</span> 🤐', 'gold', 'c31-0.05') +
    bub(560, 330, 880, 'c31', '', '"Beta… mere <span class="hl">bete ki shaadi</span> hai, uski behen ko bhi <span class="hl">bata dena</span>" 🙏', 36),
  noWm: true, cam: [1, 1.04], fy: 820,
  upd(t) {
    const down = P(t, T('c29') + .3, .5, E.io), soft = t > T('c30');
    const K = kokila('s10', t, { mouth: t > T('c31') ? talkMouth(t, true) : (soft ? 'shy' : 'flat'), brows: soft ? 'worry' : 'up', look: [-.8, 0], blush: soft ? .6 : 0, tilt: soft ? -6 : 0,
      L: t > T('c31') ? CLASP : [9, -14], hL: 'open', R: t > T('c31') ? CLASP : [lerp(60, 20, down), lerp(-110, -40, down)], hR: 'open', spoonR: 0 });
    op($('s10sp'), 1 - down); op($('s10pl'), 1 - down);
    const [sx, sy] = glide(t, T('c30'), .8, 1250, 980); tf($('s10sw'), sx, sy, 1);
    life('s10s', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], L: [9, -14], R: [9, -14], seed: 8 });
    const look = t > T('c32');
    life('s10d', t, { mouth: look ? 'grin' : 'smile', brows: 'up', look: look ? [.8, 0] : [.8, 0], wink: look && t > T('c32') + .4, L: [9, -14], R: [9, -14], seed: 1 });
    life('s10m', t, { mouth: look ? 'grin' : 'smile', brows: 'up', look: look ? [-.8, 0] : [.6, 0], tilt: look ? 4 : 0, L: [9, -14], R: [9, -14], seed: 2 });
  }
});

// ================= S11 the reveal: "Aur woh app?…" — the ? ? ? header flips to Anokhi Reet =================
addScene('c33', 'c35+0.6', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="460" fill="url(#glow)" opacity=".5"/>` +
    `<g transform="translate(600,860) scale(.82)"><g data-t="c33" data-k="pop">${phoneSVG('s11ph', 0, 0, 560, 1000, rentalsScreen('s11a', LOOK_LEH, ['Mehendi', 'Sangeet', 'Shaadi', 'Reception', 'Aaj'], { mystery: true }))}</g></g>` +
    stand('s11p', DS.sky, 170, feet(.6), .6) + sparks([[300, 520], [880, 520], [260, 1220], [900, 1200], [600, 420]], 'c34') + flash('s11fl'),
  html: pillH(540, 340, 'c33', 'Woh <span class="hl">app</span>? 🤔', 'gold', 'c34-0.05') +
    `<div class="title" style="top:340px;font-size:88px" data-t="c34">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.06], fy: 860, capY: 1420,
  upd(t) {
    tf($('s11r'), 540, 860, 1, t * 8);
    const rv = t > T('c34');
    op($('s11a-real'), P(t, T('c34'), .2)); for (let i = 0; i < 5; i++) op($(`s11a-r${i}`), 1);
    const fl = t - T('c34'); op($('s11fl'), fl > 0 && fl < .3 ? (1 - fl / .3) * .8 : 0);
    life('s11p', t, { mouth: rv ? 'grin' : 'smile', brows: 'up', look: [.8, -.3], wink: rv && t > T('c34') + .5, R: [80, -40], hR: 'point', L: [9, -14], seed: 1 });
  }
});

// ================= S12 end card: logo, "Har shaadi, naya look ✨", comment box typing OUTFIT; Disha waves =================
addScene('c35+0.6', 9999, {
  svg: `<defs><linearGradient id="s12pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF6FC"/><stop offset="1" stop-color="#B9DDF1"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s12pk)"/>` +
    rosettes('s12r', 540, 760, .16, C.red) + `<g transform="translate(540,676)"><g data-t="c36" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>` +
    sparks([[150, 560], [930, 560]], 'c35+0.6') + stand('s12p', DS.sky, 540, feet(.56), .56),
  html: `<img id="s12wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:540px;width:760px;font-size:44px" data-t="c35+0.7">Har shaadi, <span class="hl">naya look</span> ✨</div>` +
    pillH(540, 1275, 'c36+0.3', 'Comment <span class="hl">OUTFIT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1385,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 760, 1, t * 5);
    commentType('s12cb', t, T('c36') + .2, 'OUTFIT', 700, 7);
    life('s12p', t, { speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c35') + .6), hR: 'open', seed: 1 });
  }
});
