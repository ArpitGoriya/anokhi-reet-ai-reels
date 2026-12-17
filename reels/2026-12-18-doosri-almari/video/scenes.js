// ===== Kapdon ke liye DOOSRI almari khareedni pad rahi thi… phir maine ye kiya 😅 (female voice) =====
// Pooja (POOJA_A) narrates; husband Amit (AMIT_A). No ₹ amounts. App = "ek app" / "? ? ?"; name at the reveal.
// Full bodies in every scene (seated ones on the sofa use SIT()).
const PJ = POOJA_A, AM = AMIT_A;
const SIT = o => dress(o, { pants: Object.assign({}, o.pants, { sit: true }) });
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const ROOM = id => homeBG(id, { noShelf: true, noClock: true });
const LCOLS = [[C.lehenga, C.lehengaDark], [C.pink, C.pinkDark], [C.emerald, C.emeraldDark], [C.marigold, '#C9821E'], [C.teal, C.tealDark], ['#7A4FA0', '#5D3A7E']];
const LOOK12 = [...Array(12)].map((_, i) => ({ c: LCOLS[i % 6][0], d: LCOLS[i % 6][1], dupatta: '#F8E7C8' }));
// falling lehengas `${id}-f0..n-1` (small hangers) that tumble out of a door at (x0, y0)
const FALL = (id, n) => [...Array(n)].map((_, i) => `<g id="${id}-f${i}" opacity="0">${lehengaHangerSVG('', LOOK12[i], .32)}</g>`).join('');
function fallOut(id, n, t, t0, x0, y0, dir = 1) {
  for (let i = 0; i < n; i++) { const k = t - t0 - i * .12; const el = $(`${id}-f${i}`); if (!el) continue;
    if (k < 0) { op(el, 0); continue; } op(el, 1); const kk = Math.min(k, .7) / .7;
    tf(el, x0 + dir * (60 + i * 55) * kk, y0 + 360 * kk * kk - 80 * Math.sin(kk * Math.PI), 1, dir * 120 * kk + i * 10); }
}
// the bursting almari: doors swing open by k (0 shut .. 1 wide)
const doors = (id, k) => { tf($(`${id}-dL`), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($(`${id}-dR`), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1); };
const STUFF = id => { $(`${id}-inside`).innerHTML = almirahFill(12); };

// ================= S1 hook: Pooja pushes the almari shut with her back; it bursts open, lehengas fall on her 😂 =================
addScene(0, 'c2', {
  svg: ROOM('s1') + almirahSVG('s1al', 420, FLOOR, 1.05) + `<g id="s1pw">${stand('s1p', PJ, 0, feet(.78), .78)}</g>` + FALL('s1', 6) + EMO('s1e', 980, 520, '😩', 80),
  html: `<div class="title" style="top:330px;font-size:56px" data-t="-1">Almari <span class="g">FULL</span>…<br>doosri leni padegi? 😩</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { STUFF('s1al'); },
  upd(t) {
    const burst = t > 1.6; const k = burst ? E.back(Math.min(1, (t - 1.6) / .3)) : .06 + Math.sin(t * 14) * .03;
    doors('s1al', k); fallOut('s1', 6, t, 1.7, 420, 820, 1);
    tf($('s1pw'), burst ? 700 + Math.min(1, (t - 1.6) / .3) * 60 : 600, 0, 1, burst ? 4 : -4);
    life('s1p', t, { mouth: burst ? 'shock' : 'grit', brows: burst ? 'up' : 'angry', look: burst ? [-.7, -.2] : [.6, 0], R: burst ? [150, -150] : [100, 40], hR: 'open', L: burst ? [150, -150] : [100, 40], hL: 'open', seed: 3 });
    popIn('s1e', t, 2);
  }
});

// ================= S2 "End tak dekho, apni almari khologe 😂" =================
addScene('c2', 'c3', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE7F8"/>` + rosettes('s2r', 540, 900, .14, '#D5C6EC') + stand('s2p', PJ, 540, feet(.8), .8) + EMO('s2e', 780, 620, '😂', 90),
  html: LBL('c2', 'End tak dekho, apni <span class="hl">almari</span> khologe 😂', '', 340, 40),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1260,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); popIn('s2e', t, T('c2') + .4); life('s2p', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 4, R: [150, -110], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S3 "Almari kholo… lehenge girte hain. Band karo… darwaza band hi nahi hota." =================
addScene('c3', 'c5', {
  svg: ROOM('s3') + almirahSVG('s3al', 380, FLOOR, 1.05) + stand('s3p', PJ, 800, feet(.78), .78) + FALL('s3', 5),
  html: LBL('c3', 'Kholo → lehenge <span class="hl">GIRTE</span> 🙈', 'c4-0.05', 340, 44) + LBL('c4', 'Band karo → <span class="hl">BAND HI NAHI</span> 😤', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { STUFF('s3al'); },
  upd(t) {
    const a = T('c3'), b = T('c4');
    let k; if (t < b) k = E.out(P(t, a + .2, .4)); else { const u = t - b; k = u < .6 ? lerp(1, .05, E.out(u / .6)) : u < 1.0 ? .05 : E.back(Math.min(1, (u - 1) / .3)) * .9; }
    doors('s3al', k); fallOut('s3', 5, t, a + .4, 420, 760, 1);
    const push = t > b && t < b + 1;
    life('s3p', t, { mouth: t > b + 1 ? 'shock' : (push ? 'grit' : 'o'), brows: t > b + 1 ? 'up' : 'worry', look: [-.8, 0], R: push ? [100, -40] : CLASP, hR: 'open', L: push ? [100, -40] : [20, -175], hL: 'open', seed: 3 });
  }
});

// ================= S4 Amit with a catalogue — "Ek aur ALMARI le lete hain 🤷‍♂️"; thought cloud: truck with a new almari =================
addScene('c5', 'c6', {
  svg: ROOM('s4') + stand('s4a', AM, 380, feet(.8), .8) + `<g id="s4cat">${catalogueSVG(.9)}</g>` + stand('s4p', PJ, 820, feet(.74), .74) +
    `<g transform="translate(540,560)"><g id="s4th" opacity="0">${thoughtCloudSVG(560, 230)}<g transform="translate(40,80) scale(.5)">${deliveryTruckSVG(`<g transform="scale(.42)">${almirahSVG('s4na', 0, 0, 1)}</g>`, '🚚')}</g></g></g>`,
  html: BUB(380, 340, 'c5+0.3', 'Ek aur <b>ALMARI</b> le lete hain 🤷‍♂️', 34),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    const A = life('s4a', t, { mouth: talkMouth(t, t > T('c5') + .3 && t < T('c6') - .4), brows: 'up', look: [.6, 0], R: [60, -110], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s4cat', 's4a', A.hr, 20, -20);
    life('s4p', t, { mouth: 'o', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
    op($('s4th'), P(t, T('c5') + 1.2, .3));
  }
});

// ================= S5 Pooja thinks: "Un kapdon ke liye jo pehenti hi NAHI? 🤔" =================
addScene('c6', 'c7', {
  svg: ROOM('s5') + almirahSVG('s5al', 250, FLOOR, .9) + stand('s5p', PJ, 680, feet(.7), .7) +
    `<g transform="translate(600,480)"><g id="s5th" opacity="0">${thoughtCloudSVG(820, 220)}<text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.text}">Jo pehenti hi NAHI? 🤔</text></g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { STUFF('s5al'); doors('s5al', .9); },
  upd(t) { op($('s5th'), P(t, T('c6') + .4, .3)); life('s5p', t, { mouth: 'flat', brows: 'worry', look: [-.6, -.4], tilt: -6, R: [20, -170], hR: 'open', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S6 counting card: 12 outfits pop with "1 baar ✓" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF5E6"/>` + rosettes('s6r', 540, 900, .14, '#F5D9B5') +
    LOOK12.map((lk, i) => `<g transform="translate(${180 + (i % 4) * 240},${560 + (i / 4 | 0) * 230})"><g id="s6o${i}" opacity="0">${lehengaHangerSVG('', lk, .34)}<g transform="translate(0,150)">${tagPillSVG('1 baar ✓')}</g></g></g>`).join(''),
  html: LBL('c7', '<span class="hl">12</span> outfits… sab <span class="hl">1 baar</span> 🙈', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1320,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); for (let i = 0; i < 12; i++) popIn(`s6o${i}`, t, T('c7') + .2 + i * .2); }
});

// ================= S7 "3 rakhe ❤️" · 9 → phone "? ? ?": Photo → Rent → Ready ✓ ×9 =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE7F8"/>` + rosettes('s7r', 540, 900, .14, '#D5C6EC') +
    [0, 1, 2].map(i => `<g transform="translate(${130 + i * 130},640)"><g id="s7k${i}" opacity="0">${lehengaHangerSVG('', LOOK12[i], .3)}</g></g>`).join('') +
    `<g transform="translate(260,880)"><g id="s7h" opacity="0"><text font-size="80" text-anchor="middle">❤️</text></g></g>` + stand('s7p', PJ, 260, feet(.5), .5) +
    `<g transform="translate(760,840) scale(.66)">${phoneSVG('s7ph', 0, 0, 560, 1000, listScreen('s7l', LOOK12[4], ['9 outfits', 'Rent par ✓']))}</g>` +
    `<g transform="translate(760,1150)"><g id="s7n" opacity="0"><rect x="-90" y="-40" width="180" height="80" rx="40" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text id="s7nt" y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#fff">×1 ✓</text></g></g>`,
  html: LBL('c8', '<span class="hl">3</span> rakhe ❤️ · <span class="hl">9</span> rent pe 📲', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1320,
  upd(t) {
    tf($('s7r'), 540, 900, 1, t * 6); [0, 1, 2].forEach(i => popIn(`s7k${i}`, t, T('c8') + .2 + i * .2)); popIn('s7h', t, T('c8') + .9);
    [0, 1, 2, 3].forEach(i => op($(`s7l-s${i}`), P(t, T('c8') + 1.2 + i * .3, .15))); op($('s7l-card'), P(t, T('c8') + 2.4, .3));
    const n = Math.max(1, Math.min(9, Math.floor((t - T('c8') - 2.4) / .15) + 1)); op($('s7n'), t > T('c8') + 2.4 ? 1 : 0); const el = $('s7nt'); if (el && el.textContent !== `×${n} ✓`) el.textContent = `×${n} ✓`;
    life('s7p', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S8 the almari closes easily ✨; the truck drives off — "Doosri almari: CANCEL ✅" =================
addScene('c9', 'c11', {
  svg: ROOM('s8') + almirahSVG('s8al', 330, FLOOR, 1.05) + stand('s8p', PJ, 760, feet(.78), .78) + sparks([[200, 700], [460, 700], [330, 1000]], 'c9+0.8') +
    `<g transform="translate(380,560)"><g id="s8th" opacity="0">${thoughtCloudSVG(480, 220)}<g transform="translate(0,70) scale(.42)">${deliveryTruckSVG(`<g transform="scale(.42)">${almirahSVG('s8na', 0, 0, 1)}</g>`, '🚚')}</g>` +
    `<g id="s8x" opacity="0"><path d="M-70,-50 L70,70 M70,-50 L-70,70" stroke="${C.red}" stroke-width="22" stroke-linecap="round"/></g></g></g>`,
  html: LBL('c9', 'Almari mein <span class="hl">JAGAH</span> ✨', 'c10-0.05', 340, 46) + LBL('c10', 'Doosri almari: <span class="hl">CANCEL</span> ✅', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { $('s8al-inside').innerHTML = almirahFill(3); },
  upd(t) {
    const k = t < T('c9') + .9 ? lerp(.9, 0, E.out(P(t, T('c9') + .2, .6))) : 0; doors('s8al', k);
    op($('s8th'), P(t, T('c10'), .3)); op($('s8x'), P(t, T('c10') + .7, .2));
    life('s8p', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 3) * 4, R: t > T('c10') ? WAVE(t, T('c10')) : CLASP, hR: 'open', L: [100, -40], hL: 'open', seed: 3 });
  }
});

// ================= S9 "Aapki almari ka darwaza band hota hai? 👇" — comments =================
addScene('c11', 'c12', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE7F8"/>` + rosettes('s9r', 540, 900, .14, '#D5C6EC') + stand('s9p', PJ, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s9c', ['Nahi 😭', 'Dhakka maarke 😂', 'Kya almari? Bistar pe hai 🙈', 'Haan 😎'])}</g>`,
  html: LBL('c11', 'Aapki almari ka <span class="hl">DARWAZA</span> band hota hai? 👇', '', 340, 36),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s9r'), 540, 900, 1, t * 6); commentChips('s9c', 4, t, T('c11') + .3, .6, -60, 1100); life('s9p', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], tilt: -4, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 3 }); }
});

// ================= S10 "1 mahina baad… 📅" — bookings counter up to 9 =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF5E6"/>` + rosettes('s10r', 540, 900, .14, '#F5D9B5') + stand('s10p', PJ, 260, feet(.74), .74) +
    `<g transform="translate(720,760)"><rect x="-230" y="-130" width="460" height="260" rx="40" fill="#fff" stroke="${OL}" stroke-width="${OW}"/><text y="-36" text-anchor="middle" font-size="70">🔔</text>` +
    `<text id="s10n" y="80" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="${C.text}">0 bookings</text></g>`,
  html: LBL('c12', '1 mahina <span class="hl">baad</span>… 📅', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); const n = Math.max(0, Math.min(9, Math.floor((t - T('c12') - .2) / .14)));
    const el = $('s10n'); const txt = `${n} bookings`; if (el && el.textContent !== txt) el.textContent = txt;
    life('s10p', t, { mouth: n >= 9 ? 'grin' : 'o', brows: 'up', look: [.8, 0], R: n >= 9 ? [150, -150] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S11 a new sofa is delivered 🛋️; Amit sits on it — "Almari ne almari bachayi… aur SOFA bhi dila diya 😂" =================
addScene('c13', 'c15', {
  svg: ROOM('s11') +
    `<g id="s11so" opacity="0">${sofaBackSVG(430, FLOOR - 90, 640, C.red)}${sofaFrontSVG(430, FLOOR - 90, 640, C.red)}</g>` +
    `<g id="s11aw" opacity="0">${stand('s11a', AM, 640, feet(.78), .78)}</g><g id="s11pw" opacity="0">${stand('s11p', PJ, 930, feet(.7), .7)}</g>` + sparks([[260, 820], [820, 820]], 'c13+1.6'),
  html: LBL('c13', 'Bookings se… <span class="hl">SOFA</span> aa gaya 🛋️', 'c14-0.05', 340, 44) + BUB(540, 340, 'c14+0.3', 'Almari ne almari bachayi… aur <b>SOFA</b> bhi dila diya 😂', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    op($('s11so'), 1); tf($('s11so'), lerp(900, 0, P(t, T('c13') + .2, .9, E.out)), 0); op($('s11pw'), P(t, T('c13') + 1.1, .3)); op($('s11aw'), P(t, T('c13') + .9, .3));
    life('s11a', t, { mouth: t > T('c14') ? talkMouth(t, t < T('c15') - .4) : 'grin', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 2) * 3, R: [150, -150], hR: 'thumb', L: [140, -60], hL: 'open', seed: 5 });
    life('s11p', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', closed: Math.sin(t * 3) > .9, seed: 3 });
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, listScreen('s12l', LOOK12[4], ['9 outfits', 'Rent par ✓']))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.9') + flash('s12fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s12l-s${i}`), 1)); op($('s12l-card'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12l-real'), P(t, T('c15') + .9, .3));
    const f = t - T('c15') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Pooja with chai and Amit on the sofa; comment box types RENT; logo =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#EFE7F8"/>` + rosettes('s13r', 540, 900, .16, '#D5C6EC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    sofaBackSVG(540, FLOOR - 90, 760, C.red) + sofaFrontSVG(540, FLOOR - 90, 760, C.red) + stand('s13a', AM, 360, feet(.78), .78) + stand('s13p', PJ, 720, feet(.76), .76) +
    `<g id="s13cup">${teaCupSVG(true)}</g>` + sparks([[540, 640], [960, 640]], 'c16+0.2') +
    `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c16', 'Kam kapde · Zyada jagah · <span class="hl">Extra kamaai</span> 😎', '', 320, 34) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13a', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -40], hL: 'thumb', seed: 5 });
    const A = life('s13p', t, { mouth: 'smile', brows: 'up', look: [-.2, 0], R: [60, -120], hR: 'fist', L: WAVE(t, T('c16')), hL: 'open', closed: Math.sin(t * 2) > .85, seed: 3 }); atHand('s13cup', 's13p', A.hr, 0, -10, 0, .7);
    commentType('s13cb', t, T('c16') + 1.2, 'RENT', 700, 7);
  }
});
