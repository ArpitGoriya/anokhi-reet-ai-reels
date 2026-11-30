// ===== 2 ghante ka shoot… ₹80,000 ke outfits? (Dev and Anjali; two voices) =====
// Open loop: "Shoot ke baad kab pehnenge?" → "…kabhi nahi". App name hidden until "Anokhi Reet app tha".
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
// a seated version of a look (pants with sit: true)
const SIT = o => dress(o, { pants: Object.assign({}, o.pants, { sit: true }) });
const room = id => homeBG(id, { noClock: true, noShelf: true, winX: 800 });
// a tiny full figure for cards/panels
const mini = (look, sc = .3) => `<g transform="translate(0,${-372 * sc + 120}) scale(${sc})">${person('', look)}</g>`;

// ================= S1 hook: Dev holds a long bill that unrolls to the floor — "2 ghante · ₹80,000 🫠" =================
addScene(0, 'c4', {
  svg: room('s1') + stand('s1d', DEV.home, 330, feet(.8), .8) + `<g id="s1r">${receiptSVG('s1rc', ['Lehenga', 'Gown', 'Indo-western', 'Saree', 'Sherwani', 'Suit', 'Bandhgala', 'Kurta'], '₹80,000', 820)}</g>`,
  html: `<div class="title" style="top:340px;font-size:80px" data-t="-1">2 ghante · <span class="g">₹80,000</span> 🫠</div>` + UDA(540, 470, '0.4'),
  noWm: true, cam: [1, 1.05], fy: 780,
  upd(t) {
    const B = life('s1d', t, { mouth: t > 1.6 ? 'shock' : 'o', brows: 'up', look: [.5, .5], sweat: t > 2 ? .8 : 0, R: [100, -110], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s1r', 's1d', B.hr, 150, -10, 0);
    receiptUnroll('s1rc', P(t, .2, 2.2, E.out), 820);
  }
});

// ================= S2 Anjali's mood board: traditional · gown · Indo-western · kurta-saree — "Sirf chaar!" =================
const BOARD = [['Traditional', mini(ANJALI.traditional, .26)], ['Gown', mini(ANJALI.gown, .26)], ['Indo-western', mini(ANJALI.indo, .26)], ['Kurta-saree', mini(ANJALI.saree, .26)]];
addScene('c4', 'c9', {
  svg: room('s2') + stand('s2a', ANJALI.home, 280, feet(.8), .8) + `<g transform="translate(760,800) scale(.68)">${phoneSVG('s2p', 0, 0, 560, 1000, moodBoardScreen(BOARD, ['c4', 'c5', 'c6', 'c7']))}</g>` + sparks([[560, 420], [990, 440]], 'c8'),
  html: pillH(540, 340, 'c8', '4 look ✨ <span class="hl">"Sirf chaar"</span>', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1420,
  upd(t) {
    life('s2a', t, { speak: true, brows: 'up', look: [.8, -.2], tilt: 4, R: [120, -60], hR: 'point', L: t > T('c8') ? [150, -30] : [9, -14], hL: 'two', y: hop(t, T('c8'), 16), seed: 2 });
  }
});

// ================= S3 the maths: Anjali 4 × ₹12,000 + Dev 4 × ₹8,000 = ₹80,000 · 8 outfits, 30 minute each =================
const eqRow = (y, at, l, r, col = C.text) => `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><text x="-330" y="16" font-family="Inter" font-weight="800" font-size="48" fill="${C.cream}">${l}</text><text x="330" y="16" text-anchor="end" font-family="Inter" font-weight="900" font-size="52" fill="${col}">${r}</text></g></g>`;
addScene('c9', 'c14', {
  svg: room('s3') + `<g transform="translate(540,760)"><rect x="-400" y="-300" width="800" height="600" rx="40" fill="#2E3440" stroke="${OL}" stroke-width="8"/><rect x="-360" y="-260" width="720" height="520" rx="20" fill="#1E232B"/>` +
    eqRow(-170, 'c9', 'Anjali 4 × ₹12,000', '₹48,000', '#F7C548') + eqRow(-50, 'c10', '+ Dev 4 × ₹8,000', '₹32,000', '#F7C548') +
    `<path d="M-330,40 H330" stroke="${C.cream}" stroke-width="4" stroke-dasharray="14 10"/>` + eqRow(140, 'c11+0.3', 'TOTAL', '₹80,000', '#FF6B6B') + `</g>` +
    `<g transform="translate(860,1140)"><g data-t="c12" data-k="pop">${countdownClockSVG('s3clk', '30 MIN', 90)}</g></g>`,
  html: pillH(540, 340, 'c13', '8 outfits · <span class="hl">har ek 30 minute</span> ⏱️', 'gold') + UDA(240, 1140, 'c11+0.5'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1360,
  upd(t) { const k = clamp((t - T('c12')) / 3); tf($('s3clk-m'), 0, 0, 1, k * 180); }
});

// ================= S4 Dev whispers to us: "Ye 8 outfits shoot ke baad kab pehnenge?" — Anjali freezes =================
addScene('c14', 'c16+0.6', {
  svg: room('s4') + stand('s4a', ANJALI.home, 300, feet(.78), .78) + stand('s4d', DEV.home, 760, feet(.8), .8),
  html: pillH(540, 340, 'c14', 'Shoot ke baad <span class="hl">kab pehnenge?</span> 🤔', 'gold') +
    `<div class="pill" style="left:300px;top:520px;font-size:60px" data-t="c15+0.4" data-k="pop">🤔💭</div>`,
  noWm: true, cam: [1, 1.06], fy: 700,
  upd(t) {
    const talk = t < T('c16');
    life('s4d', t, { mouth: talk ? talkMouth(t, true) : 'flat', brows: 'up', look: [0, 0], lean: -6, R: [9, -14], L: THINK, hL: 'open', seed: 1 });
    life('s4a', t, { mouth: 'flat', brows: 'worry', look: [-.2, -.7], closed: false, R: THINK, hR: 'point', L: [9, -14], sway: 0, seed: 2 });
  }
});

// ================= S5 "…kabhi nahi": the closet fast-forwards through the years; 8 outfits still in plastic covers =================
const COVERS = [[C.lehenga, C.lehengaDark], ['#C9A6E8', '#A984CF'], ['#F2C14E', '#D9A52E'], ['#F06A9A', '#D04F80'], ['#F2E2C4', '#C9A24A'], ['#24242B', '#16161A'], [C.emerald, C.emeraldDark], ['#F7C548', '#D9A52E']];
addScene('c16+0.6', 'c18+0.6', {
  svg: room('s5') + `<rect width="${W}" height="${H}" fill="#3A3A44" opacity=".25"/>` + almirahSVG('s5a', 420, FLOOR + 30, 1.35) +
    `<g transform="translate(860,620)"><rect x="-130" y="-120" width="260" height="240" rx="16" fill="#fff" stroke="${OL}" stroke-width="6"/><rect x="-130" y="-120" width="260" height="70" fill="${C.red}" stroke="${OL}" stroke-width="6"/><text id="s5yr" y="70" text-anchor="middle" font-family="Inter" font-weight="900" font-size="70" fill="${C.text}">2026</text></g>` +
    `<g transform="translate(180,420)">${cobwebSVG(.8)}</g>`,
  html: `<div class="pill maroon big" style="left:540px;top:340px;font-size:64px" data-t="c17">Kabhi nahi 😅</div>` + pillH(800, 820, 'c16+0.7', '<span style="font-size:34px">⏩ saal guzar gaye…</span>'),
  noWm: true, cam: [1, 1.05], fy: 760, capY: 1380,
  init() { $('s5a-inside').innerHTML = COVERS.map(([c, d], i) => `<g transform="translate(${-110 + (i % 4) * 73},${-470 + (i / 4 | 0) * 240}) scale(.3)">${coveredLehengaSVG(c, d, 1)}</g>`).join(''); },
  upd(t) {
    tf($('s5a-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('s5a-dR'), 0, 0, .13, 0, 150, 0, 1);
    $('s5yr').textContent = String(2026 + Math.min(5, Math.floor(Math.max(0, t - T('c16') - .7) * 4)));
  }
});

// ================= S6 they don't buy: on the sofa, occasion "Pre-wedding shoot 📸", 4 couple looks ✅ (app hidden) =================
const pickScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<text x="-230" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#655C57">Occasion</text>` +
  `<g transform="translate(0,-270)"><g data-t="c19+0.3" data-k="pop"><rect x="-230" y="-36" width="460" height="72" rx="36" fill="${C.red}"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.cream}">Pre-wedding shoot 📸</text></g></g>` +
  [[ANJALI.traditional, DEV.traditional], [ANJALI.gown, DEV.suit], [ANJALI.indo, DEV.indo], [ANJALI.saree, DEV.kurta]].map(([a, d], i) => {
    const x = -120 + (i % 2) * 240, y = -40 + (i / 2 | 0) * 330;
    return `<g transform="translate(${x},${y})"><rect x="-108" y="-140" width="216" height="300" rx="18" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><g transform="translate(-40,0)">${mini(a, .22)}</g><g transform="translate(40,0)">${mini(d, .22)}</g>` +
      `<g transform="translate(80,-110)"><g data-t="c20+${(i * .3).toFixed(1)}" data-k="pop"><circle r="24" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M-11,0 L-3,9 L13,-9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></g></g>`;
  }).join('');
addScene('c18+0.6', 'c21', {
  svg: room('s6') + sofaBackSVG(540, FLOOR - 90, 860, '#B5532E') + sofaFrontSVG(540, FLOOR - 90, 860, '#B5532E') + stand('s6a', SIT(ANJALI.home), 250, 1040, .85) + stand('s6d', SIT(DEV.home), 830, 1040, .85) +
    `<g transform="translate(540,720) scale(.62)"><g data-t="c19-0.2" data-k="pop">${phoneSVG('s6p', 0, 0, 560, 1000, pickScr)}</g></g>`,
  html: pillH(540, 340, 'c19+0.3', 'Occasion: <span class="hl">Pre-wedding shoot</span> 📸', 'gold', 'c20-0.05') + pillH(540, 340, 'c20', '<span class="hl">4 couple look</span> ✅', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1420,
  upd(t) {
    life('s6a', t, { mouth: 'grin', brows: 'up', look: [.6, -.3], sway: .4, R: [100, -90], hR: 'point', L: [9, -14], seed: 2 });
    life('s6d', t, { mouth: t > T('c20') ? 'grin' : 'smile', brows: 'up', look: [-.6, -.3], sway: .4, L: t > T('c20') ? [130, -80] : [9, -14], hL: 'thumb', R: [9, -14], seed: 1 });
  }
});

// ================= S6b one shop, a trial together =================
addScene('c21', 'c22', {
  svg: trialRoomBG('s6b') + stand('s6ba', ANJALI.traditional, 270, feet(.78), .78) + stand('s6bd', DEV.traditional, 810, feet(.8), .8) + sparks([[540, 380], [160, 520], [940, 520]], 'c21+0.4'),
  html: pillH(540, 340, 'c21', 'Ek dukaan · <span class="hl">saath mein trial</span> 👗🤵', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 780,
  upd(t) {
    life('s6ba', t, { mouth: 'big', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: [150, 40], hR: 'open', L: [9, -14], seed: 2 });
    life('s6bd', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [9, -14], L: [130, -80], hL: 'thumb', seed: 1 });
  }
});

// ================= S7 the shoot: 4 couple looks (sunset, palace…) — then the bill: a small part of the first =================
const SHOTS = [[ANJALI.traditional, DEV.traditional, '#F7B267', 40, 380, 'c22'], [ANJALI.gown, DEV.suit, '#C9A6E8', 550, 380, 'c22+0.4'], [ANJALI.indo, DEV.indo, '#8FD3E8', 40, 820, 'c22+0.8'], [ANJALI.saree, DEV.kurta, '#F4A0B8', 550, 820, 'c22+1.2']];
const palace = `<path d="M0,0 v-90 h40 v-40 q30,-50 60,0 v40 h40 v-60 q40,-60 80,0 v60 h40 v-40 q30,-50 60,0 v40 h40 v90 z" fill="#FFF1D6" opacity=".7"/>`;
addScene('c22', 'c25', {
  svg: `<rect width="${W}" height="${H}" fill="#1A1A1A"/>` +
    SHOTS.map(([a, d, bg, x, y, at], i) => `<g data-t="${at}" data-k="pop">${comicPanel('s7p' + i, x, y, 490, 420, bg, `<circle cx="${x + 380}" cy="${y + 120}" r="60" fill="#FFE29A"/>` + `<g transform="translate(${x + 60},${y + 330})">${palace}</g>` +
      stand('s7a' + i, a, x + 170, y + 400 - 372 * .4, .4) + stand('s7d' + i, d, x + 320, y + 400 - 372 * .42, .42), 'rgba(255,255,255,.12)')}</g>`).join('') +
    `<g id="s7bills" opacity="0"><g transform="translate(330,500)">${receiptSVG('s7long', ['', '', '', '', '', '', '', ''], '₹80,000', 760, 260)}</g><g transform="translate(760,700)">${receiptSVG('s7short', ['Rent', 'Rent'], '✅', 260, 260)}</g></g>`,
  html: pillH(540, 300, 'c22', 'Shoot mein <span class="hl">chaar look</span> 📸', 'gold', 'c23-0.05') + pillH(540, 300, 'c23', 'Same 4 look · <span class="hl">bill ka chhota hissa</span> 💸', 'gold') + UDA(760, 1100, 'c24+0.3'),
  noWm: true, cam: [1, 1.02], fy: 820, capY: 1380,
  upd(t) {
    SHOTS.forEach((_, i) => { life('s7a' + i, t, { mouth: 'grin', brows: 'up', look: [.7, 0], tilt: 4, closed: Math.floor(t * 1.5 + i) % 4 === 0, R: [9, -14], L: [9, -14], seed: i }); life('s7d' + i, t, { mouth: 'grin', brows: 'up', look: [-.7, 0], R: [9, -14], L: [9, -14], seed: i + 4 }); });
    const b = P(t, T('c23'), .4); op($('s7bills'), b); SHOTS.forEach((_, i) => op($('s7p' + i), 1 - b * .85));
    receiptUnroll('s7long', b, 760); receiptUnroll('s7short', P(t, T('c24'), .5, E.out), 260);
  }
});

// ================= S8 the reveal: "Unhone jis app se woh rental shop dhoondhi… Anokhi Reet app tha" =================
addScene('c25', 'c29', {
  svg: room('s8') + `<circle cx="540" cy="760" r="400" fill="url(#glow)" opacity=".7"/>` + stand('s8a', ANJALI.home, 300, feet(.8), .8) + stand('s8d', DEV.home, 820, feet(.8), .8) +
    `<g transform="translate(560,760) scale(.6)"><g data-t="c25+0.2" data-k="pop">${phoneSVG('s8p', 0, 0, 560, 1000, arFeedScreen('s8f'))}</g></g>` + sparks([[560, 400], [330, 460], [800, 460]], 'c28'),
  html: pillH(540, 340, 'c25+0.2', 'Kaunsa app? 👀', 'gold', 'c28-0.05') + pillH(540, 340, 'c28', '<span class="hl">Anokhi Reet</span> app ✨', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1420,
  upd(t) {
    const real = P(t, T('c28'), .3); op($('s8f-q'), 1 - real); op($('s8f-real'), real);
    life('s8a', t, { mouth: t > T('c28') ? 'big' : 'smile', brows: 'up', look: [.6, 0], R: [120, -60], hR: 'point', L: [9, -14], seed: 2 });
    life('s8d', t, { mouth: t > T('c28') ? 'grin' : 'smile', brows: 'up', look: [-.6, 0], L: t > T('c28') ? [130, -80] : [9, -14], hL: 'thumb', R: [9, -14], seed: 1 });
  }
});

// ================= S9 end card: bache paise → honeymoon 😉 · outfits rent pe lo · Comment OUTFIT · link DM mein =================
addScene('c29', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s9r', 540, 760, .16, C.gold) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(330,760) scale(.8)"><g data-t="c29+0.2" data-k="pop">${piggyBankSVG()}</g></g>` +
    [[640, 700, '✈️'], [760, 640, '🏝️'], [860, 720, '💑']].map(([x, y, e], i) => `<g transform="translate(${x},${y})"><g data-t="c30+${(i * .2).toFixed(1)}" data-k="pop" data-bob="8" data-ph="${i}"><text text-anchor="middle" font-size="80">${e}</text></g></g>`).join('') +
    sparks([[160, 560], [920, 560]], 'c29') + bust('s9a', ANJALI.home, 260, 1960, .9) + bust('s9d', DEV.home, 820, 1960, .9),
  html: `<img id="s9wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` + pillH(540, 520, 'c29+0.3', 'Bache paise → <span class="hl">Honeymoon</span> 😉', 'gold') +
    pillH(540, 960, 'c31', 'Shoot plan? <span class="hl">Outfits rent pe lo</span> 📸') + pillH(540, 1070, 'c33', 'Comment <span class="hl">OUTFIT</span> 👇', 'big') +
    `<div class="pill green" style="left:540px;top:1180px" data-t="c34">🔗 Link aapko <span class="hl" style="background:#BFE8CF">DM</span> mein 💌</div>`,
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1300,
  init() { $('s9wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) {
    tf($('s9r'), 540, 760, 1, t * 5);
    life('s9a', t, { pivot: 0, speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: t > T('c33') ? WAVE(t, T('c33')) : [9, -14], hR: 'open', seed: 2 });
    life('s9d', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [-.3, -.3], tilt: -5, wink: t > T('c30') && t < T('c30') + .5, L: t > T('c33') ? WAVE(t, T('c33')) : [9, -14], hL: 'open', seed: 1 });
  }
});
