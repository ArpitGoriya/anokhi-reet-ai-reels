// ===== Mameru mein 11 sarees aayi… aaj tak ek bhi nahi pehni (female voice) =====
// Bhavna (BHAVNA_M, new bahu, peach kurta) narrates; Jalpa bhabhi (JALPA_M, maroon suit); Masi in a thought cloud
// (MASI_M). No amounts (brand). App = "ek app" / "? ? ?" until the reveal. New: packedSareeSVG, sareeRackSVG.
const BH = BHAVNA_M, JA = JALPA_M, SR = SAREES_M;
const KEEP = SR.slice(0, 3), RENT8 = SR.slice(3);
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
// the warm yellow room: yellow wall, a window, a wooden floor, a wooden bed on the left (o.noBed hides it)
const roomBG = (id, o = {}) => wallSVG('#F7D774', '#EDC65A') + windowSVG(820, 420, 200, 240, { curtain: '#C0262D' }) + floorSVG('#A47648') + (o.noBed ? '' : bedSVG(250, FLOOR - 150, 520, '#C0262D'));
const sareeGuest = (sr, hair = 'bun') => ({ hairStyle: hair, earrings: true, bangles: true, bindi: true, necklace: true, skin: '#C98B62', skin2: '#B07856', hair: '#1E140F', top: sr.d, topD: sr.d, pallu: sr.c, border: sr.b, embroidery: true, skirt: { c: sr.c, d: sr.d, b: sr.b, w: 205 } });
const LISTING = id => listScreen(id, { c: SR[3].c, d: SR[3].d, dupatta: '#E8C25E' }, ['Banarasi', 'Saree']);

// ================= S1 Bhavna beside the open steel trunk: 11 sarees still packed — "Mameru ki 11 sarees… 0 baar pehni 😳" =================
const TRUNK_PACKS = SR.map((sr, i) => { const r = i < 6 ? 0 : 1, k = r ? i - 6 : i; return [-250 + k * 100 + r * 50, -230 - r * 70, sr]; });
addScene(0, 'c4', {
  svg: roomBG('s1', { noBed: true }) + `<g transform="translate(700,${FLOOR + 60})">` + steelTrunkSVG('s1t', 640, []) + TRUNK_PACKS.reverse().map(([x, y, sr], i) => `<g id="s1p${i}" transform="translate(${x},${y + 40})">${packedSareeSVG(sr, '', .62)}</g>`).join('') + `</g>` +
    stand('s1b', BH, 230, feet(.84), .84),
  html: `<div class="title" style="top:400px;font-size:74px" data-t="-1">Mameru ki <span class="g">11 sarees</span>…<br>0 baar pehni 😳</div>` +
    LBL('c2', '11 sarees · 2 saal · <span class="hl">0 baar</span> 😅', '', 640, 40),
  noWm: true, cam: [1, 1.06], fy: 980, capY: 1420,
  upd(t) {
    trunkOpen('s1t', P(t, .2, .6, E.out));
    [...Array(11)].forEach((_, i) => { const el = $(`s1p${i}`); if (el) op(el, t > .5 ? 1 : 0); });
    const shy = t > T('c3');
    life('s1b', t, { mouth: shy ? 'shy' : 'o', brows: shy ? 'worry' : 'up', look: [.7, .2], tilt: shy ? 6 : 0, R: shy ? [40, -178] : [100, -20], hR: 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S2 the sarees fan out with relatives' tags — "Har rishtedaar ki ek 🎁" → "Silk · Banarasi · Bandhani ✨" =================
const FAN = [[200, 600], [540, 570], [880, 600], [200, 860], [540, 830], [880, 860], [370, 1110], [710, 1110]];
const FAN_SR = [SR[3], SR[4], SR[5], SR[0], SR[6], SR[1], SR[7], SR[9]];
addScene('c4', 'c8', {
  svg: roomBG('s2', { noBed: true }) + `<rect width="${W}" height="${H}" fill="#FFF3D6" opacity=".55"/>` +
    FAN.map(([x, y], i) => `<g transform="translate(${x},${y})"><g id="s2s${i}" opacity="0">${packedSareeSVG(FAN_SR[i], FAN_SR[i].from, .95)}</g></g>`).join(''),
  html: LBL('c5', 'Har <span class="hl">rishtedaar</span> ki ek 🎁', 'c6-0.05', 380) + LBL('c6', '<span class="hl">Silk · Banarasi · Bandhani</span> ✨', '', 380, 40),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1400,
  upd(t) {
    FAN.forEach((_, i) => { const at = T('c4') + i * (i < 3 ? .6 : .35) + (i >= 3 ? 1 : 0); popIn(`s2s${i}`, t, at, 1 + .02 * Math.sin(t * 3 + i)); });
  }
});

// ================= S3 a very heavy saree, arms drooping; not her style; Masi frowning in a thought cloud — "De bhi nahi sakti 😬" =================
addScene('c8', 'c13', {
  svg: roomBG('s3', { noBed: true }) + stand('s3b', BH, 380, feet(.86), .86) + `<g id="s3sar">${packedSareeSVG(SR[3], '', .9)}</g>` +
    `<g id="s3cl" opacity="0"><g transform="translate(780,600)">${thoughtCloudSVG(480, 400)}</g><defs><clipPath id="s3cp"><ellipse cx="780" cy="600" rx="190" ry="160"/></clipPath></defs>` +
    `<g clip-path="url(#s3cp)">${bust('s3m', MASI_M, 780, 830, .62)}</g></g>` + EMO('s3sw', 250, 760, '💦', 70),
  html: BUB(380, 620, 'c9', 'Mere <b>style</b> ki nahi 🙈', 38, 'c10') + BUB(380, 620, 'c10', 'Bahut <b>HEAVY</b> 😩', 40, 'c11-0.05') +
    BUB(780, 360, 'c11', 'Meri saree <b>kisi ko de di?</b> 😤', 34) + LBL('c12', 'De bhi nahi sakti 😬', '', 1180, 40),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1420,
  upd(t) {
    const heavy = t > T('c10') && t < T('c11') + .3, cloud = t > T('c11');
    const droop = heavy ? Math.min(1, P(t, T('c10'), .5)) : 0;
    const K = life('s3b', t, { mouth: heavy ? 'shock' : cloud ? 'flat' : 'smile', brows: heavy || cloud ? 'worry' : 'norm', look: cloud ? [.8, -.5] : [0, .3], tilt: heavy ? -6 : cloud ? 8 : 0, lean: heavy ? 3 : 0,
      L: [lerp(60, 20, droop), lerp(-40, -10, droop)], R: [lerp(60, 20, droop), lerp(-40, -10, droop)], hL: 'open', hR: 'open', seed: 1 });
    const a = toScene('s3b', K.hl), b = toScene('s3b', K.hr); tf($('s3sar'), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 20 + droop * 30, 1, heavy ? Math.sin(t * 9) * 3 : 0);
    popIn('s3sw', t, T('c10') + .3); if (t > T('c11')) op($('s3sw'), 0);
    op($('s3cl'), P(t, T('c11'), .3));
    life('s3m', t, { pivot: 0, mouth: 'frown', brows: 'angry', look: [-.6, .2], tilt: 4, R: ARMS_X, L: ARMS_X, seed: 4 });
  }
});

// ================= S4 Jalpa bhabhi by the bed, a bulb 💡 — "Bhavna… mere paas ek IDEA hai 💡" → "Kitni SACH mein pehnni hain? 🤔" =================
addScene('c13', 'c16', {
  svg: roomBG('s4') + stand('s4j', JA, 330, feet(.84), .84) + stand('s4b', BH, 790, feet(.84), .84) + `<g id="s4bulb" opacity="0"><g transform="scale(.5)">${ideaBulbSVG()}</g></g>`,
  html: BUB(400, 380, 'c14', 'Bhavna… mere paas ek <b>IDEA</b> hai 💡', 38, 'c15-0.05') + BUB(400, 380, 'c15', 'Kitni <b>SACH</b> mein pehnni hain? 🤔', 38),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1420,
  upd(t) {
    const idea = t > T('c14'), ask = t > T('c15');
    life('s4j', t, { mouth: t > T('c14') ? talkMouth(t, true) : 'smile', brows: 'up', look: [.8, 0], tilt: -4, R: idea && !ask ? IDEA : [100, -40], hR: idea && !ask ? 'point' : 'open', L: CLASP, hL: 'open', seed: 4 });
    op($('s4bulb'), idea && !ask ? 1 : 0); tf($('s4bulb'), 330, 560 + (1 - P(t, T('c14'), .35, E.back)) * 50, 1);
    life('s4b', t, { mouth: ask ? 'o' : 'smile', brows: ask ? 'up' : 'norm', look: [-.8, 0], tilt: ask ? 6 : 0, R: ask ? THINK : CLASP, hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S5 three set aside "3 rakho ❤️", eight on a rack — "8 ka kya? 🤔" =================
addScene('c16', 'c18', {
  svg: roomBG('s5', { noBed: true }) + `<g transform="translate(560,${FLOOR + 40})">${sareeRackSVG('s5r', RENT8, 820)}</g>` +
    KEEP.map((sr, i) => `<g transform="translate(${180 + i * 30},${1240 - i * 90})"><g id="s5k${i}" opacity="0">${packedSareeSVG(sr, '', .8)}</g></g>`).join('') + EMO('s5h', 260, 1000, '❤️', 80),
  html: LBL('c16', 'Bas yeh <span class="hl">3 rakho</span> ❤️', 'c17-0.05') + LBL('c17', '<span class="hl">8</span> ka kya? 🤔'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1400,
  upd(t) {
    KEEP.forEach((_, i) => popIn(`s5k${i}`, t, T('c16') + .1 + i * .3)); popIn('s5h', t, T('c16') + 1.1, 1 + .08 * Math.sin(t * 6));
    RENT8.forEach((_, i) => { const el = $(`s5r-s${i}`); op(el, t > T('c17') ? .55 + .45 * Math.abs(Math.sin(t * 2 + i)) : 1); });
  }
});

// ================= S6 Jalpa: "Saree TERI rahegi… kisi ko bura bhi nahi lagega 😌" =================
addScene('c18', 'c22', {
  svg: roomBG('s6') + `<g transform="translate(860,${FLOOR + 40}) scale(.55)">${sareeRackSVG('s6r', RENT8, 820)}</g>` + bust('s6j', JA, 400, FLOOR + 210, 1.05) + bust('s6b', BH, 820, FLOOR + 240, .9),
  html: BUB(540, 380, 'c18', 'Kisi aur ki <b>shaadi</b> mein kyun na jaayein? 💃', 36, 'c20-0.05') +
    BUB(540, 380, 'c20', 'Saree <b>TERI</b> rahegi…', 40, 'c21-0.05') + BUB(540, 380, 'c21', 'kisi ko <b>bura bhi nahi</b> lagega 😌', 40),
  noWm: true, cam: [1, 1.04], fy: 840, capY: 1420,
  upd(t) {
    life('s6j', t, { pivot: 0, speak: true, brows: 'up', look: [.7, 0], tilt: -4 + Math.sin(t * 2) * 2, R: [100, -130], hR: 'open', L: CLASP, hL: 'open', seed: 4 });
    const yes = t > T('c21');
    life('s6b', t, { pivot: 0, mouth: yes ? 'grin' : 'o', brows: 'up', look: [-.8, 0], tilt: yes ? -6 : 3, R: yes ? [150, -40] : CLASP, hR: yes ? 'thumb' : 'open', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S7 phone ("? ? ?"): Photo → Size → Rent → Ready ✓, a Banarasi saree card "Rent par ✓" =================
addScene('c22', 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3D6"/>` + rosettes('s7r', 540, 900, .14, '#EDC65A') + `<g transform="translate(540,880) scale(.9)">${phoneSVG('s7ph', 0, 0, 560, 1000, LISTING('s7l'))}</g>` +
    `<g transform="translate(540,880)"><g id="s7f" opacity="0">${flashSVG(160)}</g></g>`,
  html: LBL('c22', 'Photo 📸 · Rent 🏷️ · <span class="hl">ek app</span> pe ✓'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  upd(t) {
    tf($('s7r'), 540, 900, 1, t * 6); const f = t - T('c22') - .1; op($('s7f'), f > 0 && f < .2 ? 1 : 0);
    [0, 1, 2, 3].forEach(i => op($(`s7l-s${i}`), P(t, T('c22') + .3 + i * .3, .15)));
    op($('s7l-card'), P(t, T('c23'), .25));
  }
});

// ================= S8 "1 mahina baad… 📅": bookings pop, sarees leave the rack — "1 → 2 → 3 bookings ✓" =================
const BOOKED = [[0, 'Banarasi saree'], [1, 'Bandhani'], [2, 'Silk saree']];
addScene('c24', 'c26', {
  svg: roomBG('s8', { noBed: true }) + `<g transform="translate(540,${FLOOR + 40})">${sareeRackSVG('s8r', RENT8, 820)}</g>` +
    BOOKED.map(([, n], i) => `<g transform="translate(540,${540 + i * 125})"><g id="s8n${i}" opacity="0">${notifSVG('Booking 🔔', n + ' · Booked ✓', 680)}</g></g>`).join(''),
  html: LBL('c24', '<span class="hl">1 mahina</span> baad… 📅', 'c25+0.4') + `<div class="pill gold" style="left:540px;top:320px;font-size:44px" data-t="c25+0.4"><span id="s8cnt">1</span> bookings ✓</div>`,
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1400,
  upd(t) {
    const at = [T('c24') + .6, T('c25') + .3, T('c25') + 1.0]; let n = 0;
    at.forEach((a, i) => { popIn(`s8n${i}`, t, a); const el = $(`s8r-s${i}`); const k = P(t, a, .4); op(el, 1 - k); if (t > a) n = i + 1; });
    const c = $('s8cnt'); if (c) c.textContent = Math.max(1, n);
    [0, 1, 2].forEach(i => { const el = $(`s8r-s${i}`); if (el) el.setAttribute('transform', `translate(${-410 + 40 + i * (820 - 80) / 7},${-520 - P(t, at[i], .4) * 120})`); });
  }
});

// ================= S9 at other weddings: three guests in the Banarasi, Bandhani and Silk — "Doosri shaadiyon mein chamak rahi hain ✨" =================
addScene('c26', 'c27', {
  svg: weddingBG({}) + stand('s9a', sareeGuest(SR[3]), 220, feet(.74), .74) + stand('s9b', sareeGuest(SR[4], 'long'), 540, feet(.78), .78) + stand('s9c', sareeGuest(SR[5], 'braid'), 860, feet(.74), .74) +
    sparks([[120, 760], [380, 680], [700, 680], [960, 760], [540, 560]], 'c26+0.2'),
  html: LBL('c26', 'Doosri shaadiyon mein <span class="hl">chamak</span> rahi hain ✨', '', 320, 40),
  noWm: true, cam: [1, 1.05], fy: 880, capY: 1420,
  upd(t) {
    life('s9a', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 3) * 4, R: [150, -150], L: CLASP, hR: 'open', hL: 'open', seed: 2 });
    life('s9b', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3 + 1) * 4, R: [150, -150 + Math.sin(t * 6) * 12], L: [150, -150 - Math.sin(t * 6) * 12], hR: 'open', hL: 'open', seed: 3 });
    life('s9c', t, { mouth: 'smile', brows: 'up', look: [-.3, 0], tilt: Math.sin(t * 3 + 2) * 4, L: [150, -150], R: CLASP, hR: 'open', hL: 'open', seed: 5 });
  }
});

// ================= S10 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c27', 'c28', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s10ph', 0, 0, 560, 1000, LISTING('s10l'))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c27+0.9') + flash('s10fl'),
  html: LBL('c27', 'Woh <span class="hl">app</span>? 🤔', 'c27+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c27+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { [0, 1, 2, 3].forEach(i => op($(`s10l-s${i}`), 1)); op($('s10l-card'), 1); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); op($('s10l-real'), P(t, T('c27') + .9, .3));
    const f = t - T('c27') - .9; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S11 end card: Bhavna and Jalpa (full body); comment box types RENT; logo =================
addScene('c28', 9999, {
  svg: roomBG('s11', { noBed: true }) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s11b', BH, 380, feet(.78), .78) + stand('s11j', JA, 710, feet(.78), .78) +
    sparks([[160, 720], [930, 720]], 'c28+0.2') + `<g transform="translate(540,450)"><g data-t="c28+0.5" data-k="pop">${commentBoxSVG('s11cb', 700)}</g></g>`,
  html: LBL('c28', 'Apne outfits <span class="hl">rent</span> pe do ✨', 'c29-0.05', 300) + LBL('c29', 'Comment <span class="hl">RENT</span> 👇', '', 300) +
    `<img id="s11wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    life('s11b', t, { mouth: 'grin', brows: 'up', look: [.2, 0], L: WAVE(t, T('c28')), hL: 'open', R: [9, -14], seed: 1 });
    life('s11j', t, { mouth: 'grin', brows: 'up', look: [-.2, 0], wink: t > T('c29'), R: [150, -40], hR: 'thumb', L: [9, -14], seed: 4 });
    commentType('s11cb', t, T('c29') + .1, 'RENT', 700, 7);
  }
});
