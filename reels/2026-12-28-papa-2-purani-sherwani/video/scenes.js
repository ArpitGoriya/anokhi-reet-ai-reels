// ===== Papa bole "Chaaron function meri 2 PURANI sherwani mein nipta dunga" 😩 (male: Yash + Papa; female: Mummy + Riya) =====
// Groom Yash (YASH_P2S), Papa (PAPA_P2S), Mummy (MUMMY_LT), Riya (RIYA_P2S). The two old sherwanis = oldSherwaniSVG with
// OLD_P2S colours, the same everywhere. No rupee figures. App = "? ? ?" until the reveal.
const YA = YASH_P2S, PP = PAPA_P2S, MU = MUMMY_LT, RI = RIYA_P2S;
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
// the two old sherwanis, one for each hand (ids id+'m', id+'c')
const OLD2 = (id, sc = .6, tags = false) => ['m', 'c'].map((k, i) => `<g id="${id}${k}"><g transform="translate(0,${98 * sc})">${oldSherwaniSVG(OLD_P2S[i][0], OLD_P2S[i][1], sc)}${tags ? `<g transform="translate(0,${290 * sc})">${seenTagSVG(['20 saal 😅', '18 saal 😅'][i])}</g>` : ''}</g></g>`).join('');
const hold2 = (id, who, A, t) => { atHand(id + 'm', who, A.hl, -4, -8, Math.sin(t * 2.2) * 3); atHand(id + 'c', who, A.hr, 4, -8, Math.sin(t * 2.2 + 1) * 3); };
const UP = { R: [150, -170], hR: 'fist', L: [150, -170], hL: 'fist' };
const LOOKS = [[`<g transform="translate(0,-150)">${kurtaHangerSVG('#E3A92B', .72, '#C08A18')}</g>`, 'Haldi 💛', 'Gold kurta'], [`<g transform="translate(0,-146)">${bandhgalaHangerSVG('#24242B', '#4A4A55', .6)}</g>`, 'Sangeet 💃', 'Black jodhpuri'],
  [`<g transform="translate(0,-104)">${sherwaniHangerSVG('', '#F7EFDC', '#D6B97A', .52, false)}</g>`, 'Shaadi ❤️', 'Ivory sherwani'], [`<g transform="translate(0,-146)">${bandhgalaHangerSVG('#1F3260', '#C9A24A', .6)}</g>`, 'Reception ✨', 'Navy bandhgala']];

// ================= S1 hook: Papa, proud, with two old sherwanis; four function cards; Yash 😩 =================
addScene(0, 'c2', {
  svg: HOME('s1h') + [['💛', 'Haldi', '#F7C548'], ['💃', 'Sangeet', '#9A6BC8'], ['❤️', 'Shaadi', '#D9363E'], ['✨', 'Reception', '#4C6CB0']].map(([e, n, c], i) => `<g transform="translate(${174 + i * 244},492)"><g id="s1k${i}">${functionCardSVG(e, n, c)}</g></g>`).join('') +
    stand('s1y', YA.home, 865, feet(.72), .72) + stand('s1p', PP.home, 370, feet(.72), .72) + OLD2('s1o', .62) + EMO('s1e', 1000, 690, '😩', 66),
  html: `<div class="title" style="top:330px;font-size:56px" data-t="-1">Papa: 4 function,<br><span class="g">2 PURANI</span> sherwani 😩</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1280,
  upd(t) {
    [0, 1, 2, 3].forEach(i => tf($('s1k' + i), 0, Math.sin(t * 2 + i) * 6, 1 + .08 * Math.max(0, Math.sin((t - .4 - i * .3) * 3.2)) * (t < 2.6 ? 1 : 0), Math.sin(t * 1.6 + i) * 3));
    const A = life('s1p', t, Object.assign({ mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 2.2) * 3, seed: 21 }, UP)); hold2('s1o', 's1p', A, t);
    life('s1y', t, { mouth: t < 1.4 ? 'shock' : 'worry', brows: 'worry', look: [-.9, 0], tilt: 4, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 }); popIn('s1e', t, -.4);
  }
});

// ================= S2 Papa: "INHI do mein nipta dunga! 😎" with the ages on tags =================
addScene('c2', 'c3', {
  svg: HOME('s2h') + stand('s2p', PP.home, 540, feet(.88), .88) + OLD2('s2o', .8, true) + EMO('s2e', 870, 600, '😎', 70),
  html: BUB(540, 380, 'c2+0.2', 'Chaaron function <b>INHI</b> do mein nipta dunga!', 40, 'c2+3.3') + BUB(540, 380, 'c2+3.3', 'Ho gaya <b>KAAM!</b> 😎', 56),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1290,
  upd(t) { const A = life('s2p', t, Object.assign({ mouth: talkMouth(t, t < T('c3') - .3), brows: 'up', look: [Math.sin(t * 2) * .6, 0], tilt: Math.sin(t * 3) * 4, seed: 21 }, UP)); hold2('s2o', 's2p', A, t); popIn('s2e', t, T('c2') + 3.3); }
});

// ================= S3 Yash: "Aap DULHE ke Papa ho! 😭" → "REPEAT karoge?!" =================
addScene('c3', 'c4', {
  svg: HOME('s3h') + stand('s3p', PP.home, 300, feet(.8), .8) + OLD2('s3o', .5) + stand('s3y', YA.home, 800, feet(.86), .86) + EMO('s3e', 560, 560, '😭', 74),
  html: BUB(610, 370, 'c3', 'Papa… aap <b>DULHE</b> ke Papa ho! 😭', 44, 'c3+2.45') + BUB(610, 370, 'c3+2.45', 'Wahi do sherwani <b>REPEAT</b> karoge?! 😱', 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const A = life('s3p', t, { mouth: 'smirk', brows: 'up', look: [.9, 0], R: [60, -110], hR: 'fist', L: [60, -110], hL: 'fist', seed: 21 }); hold2('s3o', 's3p', A, t);
    life('s3y', t, { mouth: talkMouth(t, t < T('c4') - .4), brows: 'worry', look: [-.9, 0], tilt: Math.sin(t * 5) * 5, R: [130, -170 + Math.sin(t * 7) * 14], hR: 'open', L: [130, -170 - Math.sin(t * 7) * 14], hL: 'open', seed: 7 }); popIn('s3e', t, T('c3') + .8);
  }
});

// ================= S4 the photo strip: maroon → cream → maroon AGAIN, "REPEAT" stamps, relatives whispering 👀 =================
const PH = [[PP.maroon, 'Haldi 💛', '#F9DE7A', 0], [PP.cream, 'Sangeet 💃', '#CDB4E8', 1.0], [PP.maroon, 'Shaadi ❤️', '#F4B8B0', 2.05]];
addScene('c4', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/><rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#E8D3AE"/>` + PH.map(([l, n, bg], i) => { const x = 190 + i * 350; return `<g id="s4f${i}" opacity="0"><rect x="${x - 160}" y="430" width="320" height="450" rx="14" fill="#fff" stroke="${OL}" stroke-width="5"/><clipPath id="s4cp${i}"><rect x="${x - 144}" y="446" width="288" height="360"/></clipPath><g clip-path="url(#s4cp${i})"><rect x="${x - 144}" y="446" width="288" height="360" fill="${bg}"/><rect x="${x - 144}" y="770" width="288" height="40" fill="#00000018"/>${stand('s4p' + i, l, x, 796 - 372 * .37, .37)}</g><text x="${x}" y="855" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${n}</text></g>`; }).join('') +
    [0, 1, 2].map(i => `<g id="s4s${i}" opacity="0">${rubberStampSVG('REPEAT', '#D9363E', 42)}</g>`).join('') + stand('s4a', NEIGH_PK[1], 450, feet(.36), .36) + stand('s4b', UNCLES_PK[1], 620, feet(.36), .36) + EMO('s4e', 330, 990, '👀', 64) + EMO('s4e2', 745, 990, '🤫', 60),
  html: LBL('c4', 'Haldi: <span class="hl">MAROON</span>', 'c4+1.0', 330, 46) + LBL('c4+1.0', 'Sangeet: <span class="hl">CREAM</span>', 'c4+2.05', 330, 46) + LBL('c4+2.05', 'Shaadi: <span class="hl">PHIR MAROON</span> 🔁', 'c4+3.1', 330, 46) + LBL('c4+3.1', 'Sab photos mein <span class="hl">WAHI!</span> 😭', '', 330, 46),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1290,
  upd(t) {
    PH.forEach(([, , , at], i) => { const k = P(t, T('c4') + at - .1, .3, E.back), x = 190 + i * 350; op($('s4f' + i), t > T('c4') + at - .1 ? 1 : 0); tf($('s4f' + i), x * (1 - k), 640 * (1 - k), k); life('s4p' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], R: [60, -100], hR: 'open', L: [9, -14], seed: 21 }); });
    [0, 1, 2].forEach(i => stampIn($('s4s' + [1, 0, 2][i]), t, T('c4') + [3.1, 2.6, 3.35][i], 190 + [1, 0, 2][i] * 350, 720, -6));
    life('s4a', t, { mouth: talkMouth(t, true), brows: 'up', look: [.9, -.3], tilt: 6, R: [50, -150], hR: 'open', L: [9, -14], seed: 61 }); life('s4b', t, { mouth: 'o', brows: 'up', look: [-.6, -.6], tilt: -6, R: [9, -14], L: CLASP, hL: 'open', seed: 62 }); popIn('s4e', t, T('c4') + 1.2); popIn('s4e2', t, T('c4') + 2.3);
  }
});

// ================= S5 Papa, unbothered: "Kapda ACHHA hai! CHAL raha hai 💪" =================
addScene('c5', 'c6', {
  svg: HOME('s5h') + stand('s5p', PP.home, 430, feet(.88), .88) + `<g id="s5o"><g transform="translate(0,88)">${oldSherwaniSVG(OLD_P2S[0][0], OLD_P2S[0][1], .9)}</g></g>` + EMO('s5e', 215, 640, '💪', 80),
  html: BUB(540, 370, 'c5+0.1', 'Toh kya hua? Kapda <b>ACHHA</b> hai!', 46, 'c5+1.35') + BUB(540, 370, 'c5+1.35', '20 saal purana… par <b>CHAL</b> raha hai 💪', 44),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1290,
  upd(t) { const A = life('s5p', t, { mouth: talkMouth(t, t < T('c6') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 3) * 4, R: [150, -170], hR: 'fist', L: CLASP, hL: 'open', seed: 21 }); atHand('s5o', 's5p', A.hr, 20, -8, Math.sin(t * 2.4) * 4); popIn('s5e', t, T('c5') + 1.4); }
});

// ================= S6 comments — "Papa bhi apne liye KHARCHA nahi karte? 👇" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#E3F0F5"/>` + rosettes('s6r', 540, 900, .14, '#C5DDE7') + stand('s6y', YA.home, 220, feet(.76), .76) + `<g transform="translate(560,0)">${commentChipsSVG('s6c', ['Bilkul 😭', 'Mere Papa bhi 🙈', 'Hamesha bachon pe 🥹', 'Haan yaar 😂'])}</g>`,
  html: LBL('c6', 'Papa apne liye <span class="hl">KHARCHA</span> nahi karte? 👇', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s6r'), 540, 900, 1, t * 6); commentChips('s6c', 4, t, T('c6') + .3, .65, -60, 1080); life('s6y', t, { mouth: talkMouth(t, t < T('c7') - .4), brows: 'up', look: [.3, 0], L: [9, -14], R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S7 Mummy walks in with the solution → the app "? ? ?": four looks for Papa =================
addScene('c7', 'c9', {
  svg: `<g id="s7a">${HOME('s7h')}${stand('s7p', PP.home, 210, feet(.78), .78)}${stand('s7y', YA.home, 890, feet(.78), .78)}${stand('s7m', MU, 550, feet(.8), .8)}${EMO('s7e', 722, 610, '💡', 76)}</g>` +
    `<g id="s7b"><rect width="${W}" height="${H}" fill="#F6EBDD"/>${rosettes('s7r', 680, 880, .14, '#E8D3B4')}${stand('s7n', MU, 200, feet(.72), .72)}<g transform="translate(690,850) scale(.7)">${phoneSVG('s7ph', 0, 0, 560, 1000, fourLooksScreen('s7s', LOOKS))}</g></g>`,
  html: LBL('c7', 'Tabhi <span class="hl">MUMMY</span> aayi… 😌', 'c8', 340, 52) + BUB(540, 380, 'c8', '<b>EK APP</b> pe dekho 😌', 54, 'c8+1.1') + LBL('c8+1.1', '<span class="hl">CHAARON</span> function… <span class="hl">RENT</span> pe ✓', 'c8+4.0', 340, 48) + LBL('c8+4.0', 'Khareedni bhi <span class="hl">NAHI</span> padegi 🙌', '', 340, 48),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1245,
  upd(t) {
    const b = t >= T('c8') + 1.1, w = P(t, T('c7'), 1.3, E.out), s = t >= T('c8'); op($('s7a'), b ? 0 : 1); op($('s7b'), b ? 1 : 0); tf($('s7r'), 680, 880, 1, t * 6);
    tf($('s7mw'), lerp(700, 0, w), w < 1 ? -Math.abs(Math.sin(t * 9)) * 9 : 0); popIn('s7e', t, T('c7') + 1.3);
    life('s7m', t, { mouth: talkMouth(t, s), brows: 'up', look: [-.8, 0], tilt: s ? 3 : 0, L: s ? [50, -130] : [9, -14], hL: 'open', R: [9, -14], seed: 41 });
    life('s7p', t, { mouth: 'o', brows: 'up', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 21 }); life('s7y', t, { mouth: w > .8 ? 'grin' : 'worry', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 });
    life('s7n', t, { mouth: talkMouth(t, t < T('c9') - .4), brows: 'up', look: [.8, 0], R: [100, -70], hR: 'point', L: [9, -14], seed: 41 }); [0, 1, 2, 3].forEach(i => op($('s7s-t' + i), P(t, T('c8') + 1.3 + i * .5, .18)));
  }
});

// ================= S8 "Kitne ka? 🤨" → "Nayi se BAHUT kam 😌" → the calculator shrinks, Papa goes quiet 😶 =================
addScene('c9', 'c12', {
  svg: `<g id="s8a">${HOME('s8h')}${stand('s8p', PP.home, 310, feet(.84), .84)}${stand('s8m', MU, 780, feet(.82), .82)}${EMO('s8e', 135, 600, '🤨', 70)}</g>` +
    `<g id="s8b">${HOME('s8i')}${stand('s8q', PP.home, 300, feet(.84), .84)}<g transform="translate(765,840)"><g id="s8k">${calculatorSVG('s8c', '₹₹₹₹')}</g></g><text x="765" y="1098" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#6B5A4C">Udaharan</text>${EMO('s8f', 480, 610, '😶', 74)}</g>`,
  html: BUB(400, 380, 'c9', '<b>RENT</b> pe? 🤨', 52, 'c9+0.75') + BUB(400, 380, 'c9+0.75', '<b>KITNE</b> ka? 🤨', 56, 'c10') + BUB(650, 380, 'c10', 'Nayi khareedne se <b>BAHUT</b> kam 😌', 42, 'c11') +
    LBL('c11', 'Papa ka <span class="hl">CALCULATOR</span> 🧮', 'c11+2.3', 340, 50) + LBL('c11+2.3', 'Papa… <span class="hl">CHUP</span> 😶', '', 340, 56),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const b = t >= T('c11'), m = t >= T('c10'), q = t > T('c11') + 2.3; op($('s8a'), b ? 0 : 1); op($('s8b'), b ? 1 : 0); popIn('s8e', t, T('c9') + .2);
    life('s8p', t, { mouth: m ? 'o' : talkMouth(t, t < T('c10') - .3), brows: 'worry', look: [.9, 0], tilt: m ? 0 : -6, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 21 });
    life('s8m', t, { mouth: talkMouth(t, m && t < T('c11') - .3), brows: 'up', look: [-.9, 0], tilt: m ? 3 : 0, L: m ? [100, -80] : CLASP, hL: 'open', R: m ? [9, -14] : CLASP, hR: 'open', seed: 41 });
    const n = Math.max(1, 4 - Math.floor(Math.max(0, t - T('c11') - .9) / .42)); $('s8c-scr').textContent = '₹'.repeat(n); tf($('s8k'), 0, 0, 1 + .025 * Math.max(0, Math.sin(t * 14)) * (q ? 0 : 1), 3);
    life('s8q', t, { mouth: q ? 'flat' : 'o', brows: q ? 'up' : 'worry', look: [q ? .1 : .9, q ? 0 : .2], R: q ? CLASP : [130, -110 + Math.sin(t * 14) * 10], hR: q ? 'open' : 'point', L: q ? CLASP : [9, -14], hL: 'open', seed: 21 }); popIn('s8f', t, T('c11') + 2.35);
  }
});

// ================= S9 four functions, four looks → Riya: "DULHE se bhi zyada handsome! 😍" · Yash mock-jealous 😤 =================
const FN = [[() => functionBG('haldi', 's9x0'), 'HALDI 💛'], [() => functionBG('sangeet', 's9x1'), 'SANGEET 💃'], [() => functionBG('shaadi', 's9x2'), 'SHAADI ❤️'], [() => receptionBG('s9x3'), 'RECEPTION ✨']];
const STEP = .73;
addScene('c12', 'c14', {
  svg: FN.map(([bg], i) => `<g id="s9v${i}">${bg()}${stand('s9p' + i, PP.looks[i], 540, feet(.92), .92)}</g>`).join('') + `<g id="s9z">${weddingThemeBG('s9w', 'white')}${stand('s9d', PP.looks[2], 220, feet(.82), .82)}${stand('s9r', RI, 560, feet(.78), .78)}${stand('s9y', YA.groom, 890, feet(.8), .8)}${EMO('s9e', 728, 610, '😤', 66)}${EMO('s9e1', 420, 590, '😍', 60)}</g>` + `<g id="s9sp">${sparks([[250, 620], [830, 620], [220, 920], [860, 920]], 'c12+0.1')}</g>` + flash('s9f'),
  html: FN.map(([, n], i) => LBL(`c12+${(i * STEP).toFixed(2)}`, `<span class="hl">${n}</span>`, i < 3 ? `c12+${((i + 1) * STEP).toFixed(2)}` : 'c13', 340, 60)).join('') + BUB(540, 370, 'c13+0.2', 'Papa ji toh <b>DULHE</b> se bhi zyada handsome! 😍', 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const z = t >= T('c13'), n = Math.min(3, Math.floor((t - T('c12')) / STEP)); [0, 1, 2, 3].forEach(i => { op($('s9v' + i), !z && i === Math.max(0, n) ? 1 : 0); life('s9p' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 5) * 4, R: [[60, -90], [130, -150], CLASP, [60, -100]][i], hR: 'open', L: [[130, -150], [60, -90], CLASP, [9, -14]][i], hL: 'open', seed: 21 }); });
    op($('s9z'), z ? 1 : 0); op($('s9sp'), z ? 0 : 1); [0, 1, 2, 3].forEach(i => { if (t >= T('c12') + i * STEP && t < T('c12') + (i + 1) * STEP) flashAt('s9f', t, T('c12') + i * STEP, .6); }); if (z) op($('s9f'), 0);
    life('s9r', t, { mouth: talkMouth(t, z && t < T('c14') - .4), brows: 'up', look: [-.8, 0], tilt: 3, L: [100, -90], hL: 'open', R: [9, -14], seed: 51 });
    life('s9d', t, { mouth: 'grin', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 3) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 21 }); const j = t > T('c13') + 1.3;
    life('s9y', t, { mouth: j ? 'flat' : 'smile', brows: j ? 'angry' : 'up', look: [-.9, 0], tilt: j ? Math.sin(t * 18) * 1.5 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 }); popIn('s9e', t, T('c13') + 1.4); popIn('s9e1', t, T('c13') + .6);
  }
});

// ================= S10 after the wedding: Papa picks up the two old sherwanis — "Inko bhi LIST kar de 😄" → Listed ✓ × 2 =================
addScene('c14', 'c16', {
  svg: `<g id="s10a">${HOME('s10h')}${almirahSVG('s10al', 860, FLOOR + 6, 1.05)}${stand('s10p', PP.home, 400, feet(.84), .84)}${OLD2('s10o', .7)}</g>` +
    `<g id="s10b">${HOME('s10i')}${stand('s10q', PP.home, 270, feet(.76), .76)}${OLD2('s10u', .46)}<g transform="translate(790,840) scale(.62)">${phoneSVG('s10ph', 0, 0, 560, 1000, returnsScreen('s10l', OLD_P2S.map(([c, d]) => ({ old: true, c, d })), ['Maroon', 'Cream']))}</g>${EMO('s10e', 480, 640, '😄', 70)}</g>`,
  html: LBL('c14', 'Shaadi ke <span class="hl">BAAD</span>… 👀', 'c15', 340, 50) + BUB(540, 380, 'c15', 'Inko bhi <b>LIST</b> kar de 😄', 54, 'c15+1.0') + LBL('c15+1.0', '<span class="hl">LISTED ✓</span> × 2', 'c15+2.6', 340, 58) + BUB(540, 380, 'c15+2.6', 'Ab <b>KISI AUR</b> ki shaadi dekhein! 🥳', 46),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  init() { $('s10al-dL').setAttribute('transform', 'translate(-150,0) scale(.16,1) translate(150,0)'); $('s10al-dR').setAttribute('transform', 'translate(150,0) scale(.16,1) translate(-150,0)'); },
  upd(t) {
    const b = t >= T('c15') + 1.0; op($('s10a'), b ? 0 : 1); op($('s10b'), b ? 1 : 0); const s = t >= T('c15');
    const A = life('s10p', t, Object.assign({ mouth: s ? talkMouth(t, true) : 'smile', brows: 'up', look: [s ? 0 : .5, 0], tilt: Math.sin(t * 2.6) * 3, seed: 21 }, UP)); hold2('s10o', 's10p', A, t);
    const B = life('s10q', t, { mouth: talkMouth(t, t < T('c16') - .3), brows: 'up', look: [.6, 0], tilt: Math.sin(t * 3) * 4, R: [100, -140], hR: 'fist', L: [100, -140], hL: 'fist', seed: 21 }); hold2('s10u', 's10q', B, t);
    [0, 1].forEach(i => op($('s10l-r' + i), P(t, T('c15') + 1.15 + i * .5, .2))); popIn('s10e', t, T('c15') + 2.6);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, fourLooksScreen('s11a', LOOKS))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.95') + flash('s11fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.95') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.95">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($('s11a-t' + i), 1)); },
  upd(t) { tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c16') + .95, .3)); flashAt('s11fl', t, T('c16') + .95, .6); }
});

// ================= S12 end card: Papa and Yash; comment box types RENT; "Papa ko bhejo 😂" =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s12r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s12p', PP.looks[3], 370, feet(.72), .72) + stand('s12y', YA.home, 720, feet(.72), .72) + `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c17', '<span class="hl">PAPA</span> ke liye bhi har look RENT pe 🤵', 'c18', 320, 42) + LBL('c18', 'Ye reel <span class="hl">PAPA</span> ko bhejo 😂', '', 320, 50) + `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); life('s12p', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 2) * 3, L: [120, -80], hL: 'open', R: [9, -14], seed: 21 }); life('s12y', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], L: [9, -14], R: [120, -80], hR: 'open', seed: 7 });
    commentType('s12cb', t, T('c17') + 2.7, 'RENT', 700, 7);
  }
});
