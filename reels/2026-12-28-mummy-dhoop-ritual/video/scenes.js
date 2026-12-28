// ===== Mummy ka saal mein do baar wala RITUAL: lehengon ko dhoop dikhana ☀️😂 (female: Shruti, one voice) =====
// Shruti (SHRUTI_DH), Mummy (MUMMY_DH), the ten lehengas LEH_DH everywhere. No rupee figures. App = "? ? ?" until the reveal.
const SH = SHRUTI_DH, MU = MUMMY_DH;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const flashAt = (id, t, at, k = .9) => { const f = t - at; op($(id), f > 0 && f < .3 ? (1 - f / .3) * k : 0); };
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true, noWindow: true, noMirror: true }, o));
const COT = { saree: true, c: '#E8B04A', d: '#C98F2C', b: '#C0262D' }, COT2 = { saree: true, c: '#5DA0C8', d: '#437FA5', b: C.gold };
const LINE = [LEH_DH[0], COT, LEH_DH[2], LEH_DH[6], COT2, LEH_DH[1]];
const LINE2 = [LEH_DH[3], LEH_DH[4], COT, LEH_DH[7], LEH_DH[8], LEH_DH[9]];
const sway = (id, n, t, k = 3) => { for (let i = 0; i < n; i++) tf($(`${id}-i${i}`), 0, 0, 1, Math.sin(t * 1.7 + i * .8) * k); };
const WALL = [[20, '#C2547A'], [190, '#6BAA55'], [760, '#F2C14E'], [920, '#8E6BC0']].map(([x, c]) => `<g transform="translate(${x},${FLOOR - 322})">${drapedSareeSVG(c, C.gold, 140, 190)}</g>`).join('');
const TERR = (id, items, wall = true) => terraceBG(id) + (wall ? WALL : '') + (items ? clotheslineSVG(id + 'l', 500, items, .56) : `<path d="M-10,486 Q540,520 1090,486" fill="none" stroke="${OL}" stroke-width="7"/>`);
const sun = (id, t) => tf($(id + '-sun'), 0, 0, 1 + Math.sin(t * 2) * .05, t * 10);
// a folded pile carried in front of the chest; follows the hands
const PILE = (id, n) => `<g id="${id}">${outfitPileSVG(id + 'x', n)}</g>`;
const CARRY = { R: CLASP, hR: 'open', L: CLASP, hL: 'open' };
const carry = (id, who, A, sc) => { const a = toScene(who, A.hr), b = toScene(who, A.hl); tf($(id), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 8, sc); };

// ================= S1 hook: the terrace full of lehengas; Mummy, hands on hips; Shruti with 3 more 😩 =================
addScene(0, 'c2', {
  svg: TERR('s1t', LINE) + stand('s1m', MU, 430, feet(.76), .76) + stand('s1s', SH.home, 810, feet(.74), .74) + PILE('s1p', 4) + EMO('s1e', 985, 640, '😩', 72),
  html: `<div class="title" style="top:330px;font-size:56px" data-t="-1">Mummy ka <span class="g">RITUAL</span>:<br>lehengon ko DHOOP ☀️😂</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    sway('s1tl', 6, t); sun('s1t', t); const v = t > T('c1') + 2.66;
    life('s1m', t, { mouth: v ? talkMouth(t, t < T('c2') - .3) : 'grin', brows: 'up', look: [v ? .8 : 0, 0], tilt: Math.sin(t * 2) * 2, R: [60, -100], hR: 'open', L: v ? [130, -150 + Math.sin(t * 6) * 14] : [60, -100], hL: v ? 'point' : 'open', seed: 41 });
    const A = life('s1s', t, Object.assign({ mouth: 'worry', brows: 'worry', look: [-.6, 0], tilt: Math.sin(t * 3) * 4, seed: 7 }, CARRY)); carry('s1p', 's1s', A, .74); popIn('s1e', t, -.4);
  }
});

// ================= S2 "7:00 AM ⏰" → Mummy pulls the blanket off: "UTH! Aaj dhoop achhi hai! ☀️" =================
addScene('c2', 'c3', {
  svg: HOME('s2h') + `<g transform="translate(400,1060)"><g id="s2bed">${bedSVG(0, 0, 700, '#8E7BB5')}</g></g><g transform="translate(330,985) rotate(-90)">${stand('s2s', SH.night, 0, 0, .56)}</g>` +
    `<g id="s2b"><path d="M-40,-120 Q120,-150 320,-96 L340,60 Q140,84 -40,60 Z" fill="#F2A65A" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-20,-70 Q140,-100 326,-50 M-20,-10 Q140,-36 332,10" fill="none" stroke="#fff" stroke-width="10" opacity=".6"/></g>` +
    stand('s2m', MU, 880, feet(.82), .82) + `<g transform="translate(170,600)"><g id="s2c">${wakeClockSVG('s2k')}</g></g>`,
  html: LBL('c2', 'Subah <span class="hl">7:00 AM</span> ⏰', 'c2+1.2', 350, 56) + BUB(560, 390, 'c2+1.2', '<b>UTH!</b> Aaj dhoop achhi hai! ☀️', 52),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  init() { $('s2sw').querySelector('ellipse').setAttribute('opacity', '0'); },
  upd(t) {
    const p = P(t, T('c2') + 1.15, .5, E.out), r = t < T('c2') + 1.6; tf($('s2k'), 0, r ? Math.abs(Math.sin(t * 24)) * -10 : 0, 1, r ? Math.sin(t * 46) * 7 : 0);
    tf($('s2b'), lerp(400, 640, p), lerp(985, 900, p), lerp(1, .62, p), lerp(0, -16, p));
    life('s2s', t, { mouth: p > .3 ? 'shock' : 'flat', brows: p > .3 ? 'worry' : 'norm', closed: p < .3, look: [.5, .3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 });
    life('s2m', t, { mouth: talkMouth(t, t > T('c2') + 1.1 && t < T('c3') - .1), brows: 'up', look: [-.9, .1], tilt: -4, L: p > 0 ? [120, -60] : [90, -20], hL: 'fist', R: [60, -100], hR: 'open', seed: 41 });
  }
});

// ================= S3 almari khaali → chhat pe → ek ek phailao =================
addScene('c3', 'c4', {
  svg: `<g id="s3a">${HOME('s3h')}${almirahSVG('s3al', 790, FLOOR + 6, 1.15)}${stand('s3s', SH.home, 360, feet(.8), .8)}${PILE('s3p', 4)}</g>` +
    `<g id="s3b"><rect width="${W}" height="${H}" fill="#CDEBF5"/><circle cx="930" cy="430" r="92" fill="#FFD23F" stroke="${OL}" stroke-width="5"/>${stairsSVG(90, 6, 170, 62)}<rect y="${FLOOR + 20}" width="${W}" height="${H - FLOOR}" fill="#C9A27A"/><path d="M0,${FLOOR + 20} H${W}" stroke="${OL}" stroke-width="5"/>${stand('s3t', SH.home, 0, 0, .62)}${PILE('s3q', 5)}</g>` +
    `<g id="s3c">${TERR('s3r', LINE2, false)}${stand('s3u', SH.home, 330, feet(.78), .78)}${stand('s3m', MU, 760, feet(.78), .78)}</g>`,
  html: LBL('c3', '<span class="hl">1.</span> Almari KHAALI karo', 'c3+1.35', 330, 52) + LBL('c3+1.35', '<span class="hl">2.</span> CHHAT pe le jao 🥵', 'c3+2.25', 330, 52) + LBL('c3+2.25', '<span class="hl">3.</span> Ek ek PHAILAO ☀️', '', 330, 52),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  init() { $('s3al-dL').setAttribute('transform', 'translate(-150,0) scale(.16,1) translate(150,0)'); $('s3al-dR').setAttribute('transform', 'translate(150,0) scale(.16,1) translate(-150,0)'); $('s3al-inside').innerHTML = almirahFill(8); },
  upd(t) {
    const b = t >= T('c3') + 1.35, c = t >= T('c3') + 2.25; op($('s3a'), b ? 0 : 1); op($('s3b'), b && !c ? 1 : 0); op($('s3c'), c ? 1 : 0); sway('s3rl', 6, t); sun('s3r', t);
    const A = life('s3s', t, Object.assign({ mouth: 'worry', brows: 'worry', look: [.4, 0], tilt: Math.sin(t * 4) * 3, seed: 7 }, CARRY)); carry('s3p', 's3s', A, .8); for (let i = 0; i < 4; i++) op($('s3px-i' + i), t > T('c3') + .1 + i * .25 ? 1 : 0);
    const k = clamp((t - T('c3') - 1.35) / .9), x = lerp(190, 560, k), y = FLOOR + 20 - (1 + Math.floor((x - 90) / 170)) * 62 - 372 * .62; PL.s3t = { x, y, sc: .62 }; $('s3tw').firstElementChild.setAttribute('transform', `translate(${x},${y}) scale(.62)`);
    const B = life('s3t', t, Object.assign({ mouth: 'worry', brows: 'worry', look: [.7, -.2], tilt: Math.sin(t * 9) * 4, seed: 7 }, CARRY)); carry('s3q', 's3t', B, .62);
    life('s3u', t, { mouth: 'worry', brows: 'worry', look: [.3, -.8], R: [150, -170 + Math.sin(t * 7) * 12], hR: 'open', L: [150, -170 - Math.sin(t * 7) * 12], hL: 'open', seed: 7 }); life('s3m', t, { mouth: 'grin', brows: 'up', look: [-.8, -.4], L: [130, -160], hL: 'point', R: [60, -100], hR: 'open', seed: 41 });
  }
});

// ================= S4 naphthalene, akhbaar, plastic: BADLO ✓ =================
const BD = [['NAPHTHALENE', `<g transform="scale(.8)">${naphthaleneSVG()}</g>`], ['AKHBAAR', `<g transform="scale(.48)">${newspaperSVG(300, 220)}</g>`], ['PLASTIC', `<g transform="translate(0,-78) scale(.34)"><g transform="translate(0,98)">${lehengaHangerSVG('', LEH_DH[1], 1)}</g>${plasticCoverSVG(330, 440)}</g>`]];
addScene('c4', 'c5', {
  svg: HOME('s4h') + stand('s4m', MU, 250, feet(.84), .84) + BD.map(([n, g], i) => `<g transform="translate(715,${545 + i * 212})"><g id="s4b${i}" opacity="0"><rect x="-290" y="-94" width="580" height="188" rx="28" fill="#fff" stroke="${OL}" stroke-width="5"/><rect x="-276" y="-80" width="180" height="160" rx="20" fill="#FBE9D2"/><g transform="translate(-186,0)">${g}</g><text x="-74" y="-14" font-family="Inter" font-weight="900" font-size="${i ? 44 : 38}" fill="${C.text}">${n}</text><rect x="-74" y="14" width="200" height="54" rx="27" fill="${C.emerald}"/><text x="26" y="52" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="#fff">BADLO ✓</text></g></g>`).join(''),
  html: LBL('c4', 'Sab kuch <span class="hl">BADLO</span>! 😤', '', 340, 54),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) { [0, .98, 1.83].forEach((a, i) => popIn('s4b' + i, t, T('c4') + a)); life('s4m', t, { mouth: talkMouth(t, t < T('c5') - .2), brows: 'angry', look: [.8, 0], tilt: Math.sin(t * 5) * 3, R: [40, -160 + Math.sin(t * 8) * 10], hR: 'point', L: [60, -100], hL: 'open', seed: 41 }); }
});

// ================= S5 evening: all folded back, almari closes 🔒 → 6 mahine baad, KOI nahi pehnega 😔 =================
addScene('c5', 'c7', {
  svg: `<g id="s5a">${HOME('s5h')}${almirahSVG('s5al', 800, FLOOR + 6, 1.15)}${stand('s5m', MU, 480, feet(.78), .78)}${stand('s5s', SH.home, 200, feet(.76), .76)}<rect width="${W}" height="${H}" fill="#2A1B55" opacity=".16"/>${EMO('s5l', 800, 800, '🔒', 110)}</g>` +
    `<g id="s5b">${HOME('s5i')}${almirahSVG('s5am', 830, FLOOR + 6, 1.05)}${stand('s5t', SH.home, 240, feet(.8), .8)}<g transform="translate(497,720)"><g id="s5c">${calendarSVG('s5cal', 'NEXT', '6')}<text y="116" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="${C.text}">mahine baad</text></g></g>${EMO('s5z', 830, 860, '💤', 100)}</g>`,
  html: LBL('c5', 'Shaam ko sab <span class="hl">WAPAS</span> 🌙', 'c6', 340, 54) + LBL('c6', 'Phir <span class="hl">6 MAHINE</span>… 📅', 'c6+1.1', 340, 56) + LBL('c6+1.1', '<span class="hl">KOI</span> nahi pehnega 😔', '', 340, 56),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1290,
  init() { $('s5al-inside').innerHTML = almirahFill(12); },
  upd(t) {
    const b = t >= T('c6'), k = lerp(.16, 1, P(t, T('c5') + 1.5, .5)); op($('s5a'), b ? 0 : 1); op($('s5b'), b ? 1 : 0);
    $('s5al-dL').setAttribute('transform', `translate(-150,0) scale(${k.toFixed(3)},1) translate(150,0)`); $('s5al-dR').setAttribute('transform', `translate(150,0) scale(${k.toFixed(3)},1) translate(-150,0)`); popIn('s5l', t, T('c5') + 1.95); popIn('s5c', t, T('c6') + .1); popIn('s5z', t, T('c6') + 1.1);
    life('s5m', t, { mouth: 'smile', brows: 'up', look: [.8, 0], R: [130, -90], hR: 'open', L: [9, -14], seed: 41 }); life('s5s', t, { mouth: 'worry', brows: 'worry', look: [.8, 0], tilt: Math.sin(t * 2) * 5, R: [9, -14], L: [9, -14], seed: 7 });
    life('s5t', t, { mouth: talkMouth(t, t < T('c7') - .4), brows: 'worry', look: [.8, 0], tilt: -4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 });
  }
});

// ================= S6 comments — "Ghar mein 'DHOOP DIKHAO' din? 👇" =================
addScene('c7', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF1CF"/>` + rosettes('s6r', 540, 900, .14, '#F0D79A') + stand('s6y', SH.home, 220, feet(.76), .76) + `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Saal mein 2 baar 😂', 'Garmi aur sardi mein ☀️', 'Mera kaam 😭', 'Same Mummy 🙈'])}</g>`,
  html: LBL('c7', 'Ghar mein <span class="hl">DHOOP DIKHAO</span> din? 👇', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c7') + .1, .5, -60, 1080); life('s6y', t, { mouth: talkMouth(t, t < T('c8') - .4), brows: 'up', look: [.3, 0], L: [9, -14], R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S7 the terrace again: "DHOOP se achha… SHAADI dikhayein? 😏" → "MATLAB? 🤨" =================
addScene('c8', 'c11', {
  svg: TERR('s7t', LINE2) + stand('s7s', SH.home, 330, feet(.82), .82) + stand('s7m', MU, 760, feet(.82), .82) + EMO('s7e', 545, 640, '😏', 74) + EMO('s7f', 965, 640, '🤨', 76),
  html: LBL('c8', 'Is baar <span class="hl">CHHAT</span> pe… 👀', 'c9', 340, 54) + BUB(540, 380, 'c9', 'Mummy, inhe <b>DHOOP</b> dikhane se achha…', 42, 'c9+1.75') + BUB(540, 380, 'c9+1.75', '<b>SHAADI</b> dikhayein? 😏', 58, 'c10') + BUB(680, 380, 'c10', '<b>MATLAB?</b> 🤨', 64),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    sway('s7tl', 6, t); sun('s7t', t); const q = t >= T('c9'), m = t >= T('c10') + .6; popIn('s7e', t, T('c9') + 1.8); if (t > T('c10')) op($('s7e'), 0); popIn('s7f', t, T('c10') + .5);
    life('s7s', t, { mouth: m ? 'smirk' : talkMouth(t, t < T('c10') - .3), brows: 'up', look: [.9, 0], tilt: q ? 5 : 0, R: q ? [100, -100] : CLASP, hR: 'open', L: q ? [60, -100] : CLASP, hL: 'open', seed: 7 });
    life('s7m', t, { mouth: m ? talkMouth(t, t < T('c11') - .3) : 'smile', brows: m ? 'worry' : 'up', look: [m || q ? -.9 : 0, m || q ? 0 : -.6], tilt: m ? -8 : 0, R: m ? [100, -110] : [9, -14], hR: 'open', L: [60, -100], hL: 'open', seed: 41 });
  }
});

// ================= S8 photos in the sunlight ☀️📸 → phone "? ? ?": Listed ✓ × 10 =================
addScene('c11', 'c12', {
  svg: `<g id="s8a">${TERR('s8t', LINE)}${stand('s8s', SH.home, 330, feet(.8), .8)}<g id="s8c">${phoneSVG('s8cp', 0, 0, 90, 160, '')}</g>${stand('s8m', MU, 790, feet(.8), .8)}</g>` +
    `<g id="s8b"><rect width="${W}" height="${H}" fill="#FFF1CF"/>${rosettes('s8r', 680, 880, .14, '#F0D79A')}${stand('s8u', SH.home, 200, feet(.72), .72)}<g transform="translate(690,850) scale(.7)">${phoneSVG('s8ph', 0, 0, 560, 1000, lehengaGridScreen('s8g', LEH_DH))}</g></g>` + flash('s8f'),
  html: LBL('c11', 'Dhoop mein <span class="hl">PHOTO</span> ☀️📸', 'c11+1.05', 340, 54) + LBL('c11+1.05', '<span class="hl">10 LEHENGE</span> listed ✓', '', 340, 56),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1290,
  upd(t) {
    const b = t >= T('c11') + 1.05; op($('s8a'), b ? 0 : 1); op($('s8b'), b ? 1 : 0); sway('s8tl', 6, t); sun('s8t', t); tf($('s8r'), 680, 880, 1, t * 6); [.3, .65].forEach(a => { if (t >= T('c11') + a && t < T('c11') + a + .3) flashAt('s8f', t, T('c11') + a, .7); }); if (t >= T('c11') + .98 || t < T('c11') + .3) op($('s8f'), 0);
    const A = life('s8s', t, { mouth: 'grin', brows: 'up', look: [.8, -.4], R: [120, -150], hR: 'fist', L: [9, -14], seed: 7 }); atHand('s8c', 's8s', A.hr, 10, -46, 8);
    life('s8m', t, { mouth: 'o', brows: 'up', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 41 });
    life('s8u', t, { mouth: talkMouth(t, t < T('c12') - .2), brows: 'up', look: [.8, 0], R: [100, -70], hR: 'point', L: [9, -14], seed: 7 }); for (let i = 0; i < 10; i++) op($('s8g-t' + i), P(t, T('c11') + 1.1 + i * .1, .12));
  }
});

// ================= S9 HAR MAHINE bahar: three weddings, three of the lehengas 💃 =================
addScene('c12', 'c13', {
  svg: ['marigold', 'pink', 'blue'].map((th, i) => `<g id="s9v${i}">${weddingThemeBG('s9w' + i, th)}${stand('s9g' + i, GUESTS_DH[i], 540, feet(.92), .92)}</g>`).join('') + sparks([[230, 640], [850, 640], [210, 930], [870, 930]], 'c12+0.1') + flash('s9f'),
  html: LBL('c12', 'Saal mein 2 baar <span class="hl">NAHI</span>…', 'c12+1.73', 340, 54) + LBL('c12+1.73', '<span class="hl">HAR MAHINE</span> bahar 😎', 'c12+3.05', 340, 56) + LBL('c12+3.05', '<span class="hl">SHAADIYON</span> mein! 💃', '', 340, 56),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const e = t - T('c12'), n = e < 1.73 ? 0 : e < 3.05 ? 1 : 2; [1.73, 3.05].forEach(a => { if (e >= a && e < a + .3) flashAt('s9f', t, T('c12') + a, .6); }); if (e < 1.7) op($('s9f'), 0);
    [0, 1, 2].forEach(i => { op($('s9v' + i), i === n ? 1 : 0); const s = Math.sin(t * 5 + i); tf($(`s9g${i}w`), s * 16, -Math.abs(Math.sin(t * 5)) * 10); life('s9g' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: s * 5, R: s > 0 ? [140, -170] : [100, -90], hR: 'open', L: s > 0 ? [100, -90] : [140, -170], hL: 'open', seed: 51 + i }); });
  }
});

// ================= S10 the empty terrace: Mummy and her papads 😂 =================
addScene('c13', 'c14', {
  svg: TERR('s10t', null, false) + stand('s10m', MU, 300, feet(.86), .86) + `<g transform="translate(745,${FLOOR + 36})">${charpaiSVG('s10c', 8, 560)}</g><g id="s10p"><ellipse rx="48" ry="44" fill="#F4D58A" stroke="${OL}" stroke-width="5"/><g fill="#A9772E"><circle cx="-14" cy="-10" r="4"/><circle cx="12" cy="8" r="4"/><circle cx="16" cy="-16" r="4"/><circle cx="-10" cy="16" r="4"/></g></g>` + EMO('s10e', 700, 640, '😌', 74),
  html: LBL('c13', 'Aur <span class="hl">MUMMY</span>… 😂', 'c13+1.05', 340, 54) + BUB(540, 380, 'c13+1.05', '<b>Achha hai…</b> 😌', 56, 'c13+1.75') + BUB(540, 380, 'c13+1.75', 'Ab chhat pe sirf <b>PAPAD!</b> 😌', 52),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    sun('s10t', t); const v = t > T('c13') + 1.05; for (let i = 0; i < 8; i++) { const k = P(t, T('c13') + .1 + i * .3, .25, E.back); op($('s10c-p' + i), k > 0 ? 1 : 0); tf($('s10c-p' + i), 0, (1 - k) * -50); }
    const A = life('s10m', t, { mouth: v ? talkMouth(t, t < T('c14') - .3) : 'grin', brows: 'up', look: [v ? 0 : .8, 0], tilt: Math.sin(t * 2.4) * 4, R: [130, -130 + Math.sin(t * 4) * 12], hR: 'fist', L: [60, -100], hL: 'open', seed: 41 }); atHand('s10p', 's10m', A.hr, 16, -40, 8); popIn('s10e', t, T('c13') + 1.1);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c14', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, lehengaGridScreen('s11a', LEH_DH))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c14+0.85') + flash('s11fl'),
  html: LBL('c14', 'Woh <span class="hl">app</span>? 🤔', 'c14+0.85') + `<div class="title" style="top:340px;font-size:88px" data-t="c14+0.85">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 10; i++) op($('s11a-t' + i), 1); },
  upd(t) { tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c14') + .85, .3)); flashAt('s11fl', t, T('c14') + .85, .6); }
});

// ================= S12 end card: Shruti and Mummy; comment box types RENT; "Mummy ko bhejo 😂" =================
addScene('c15', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s12r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s12s', SH.home, 360, feet(.72), .72) + stand('s12m', MU, 720, feet(.72), .72) + `<g transform="translate(540,470)"><g data-t="c15+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c15', 'Lehenge <span class="hl">RENT</span> pe do, kamao 💃', 'c16', 320, 46) + LBL('c16', 'Ye reel <span class="hl">MUMMY</span> ko bhejo 😂', '', 320, 50) + `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); life('s12s', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 2) * 3, L: [120, -80], hL: 'open', R: [9, -14], seed: 7 }); life('s12m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], L: [9, -14], R: [120, -80], hR: 'open', seed: 41 });
    commentType('s12cb', t, T('c15') + 2.2, 'RENT', 700, 7);
  }
});
