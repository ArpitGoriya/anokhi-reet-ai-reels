// ===== Varmala ke time photographer bola "Saheliyan aage aao"… aur main PEECHE chhup gayi (female voice) =====
// Diya (DIYA_SA) narrates. First wedding = pink stage, she hides in her old suit; second = white stage, she walks to the
// front first in the rented royal-blue lehenga (slow motion, asked for). App = "? ? ?" until the reveal. No music.
const DI = DIYA_SA, SH = SAHELI_SA, PG = PHOTOG_CAP, MU = MUMMY_LT;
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
const BROWSE = id => filterRentScreen(id, ROYAL_SA, ['Royal Blue', 'Lehenga'], ['Shaadi ✓', 'Budget ✓']);
const CAM = id => `<g id="${id}"><g transform="scale(.62)">${cameraSVG()}</g></g>`;
// a bride and groom with garlands on a low stage (ids id+'b', id+'g')
const COUPLE = (id, b, g, x, sc = .58, sp = 72, up = 70) => stagePlatformSVG(x, sp * 2 + 186, up) + stand(id + 'g', g, x + sp, feet(sc) - up - 22, sc) + stand(id + 'b', b, x - sp, feet(sc) - up - 22, sc) +
  [sp, -sp].map(dx => `<g transform="translate(${x + dx},${feet(sc) - up - 22 - 250 * sc})">${varmalaSVG(sc)}</g>`).join('');
const couple = (id, t) => { life(id + 'b', t, { mouth: 'smile', brows: 'up', look: [.2, 0], R: [9, -14], L: [9, -14], seed: 61 }); life(id + 'g', t, { mouth: 'smile', brows: 'up', look: [-.2, 0], R: [9, -14], L: [9, -14], seed: 62 }); };
// the photographer waving everyone forward, camera in the other hand
const shooter = (id, cam, t, call, arm = call) => { const A = life(id, t, { mouth: talkMouth(t, call), brows: 'up', look: [.8, 0], tilt: 2, R: arm ? [118, -60 + Math.sin(t * 9) * 26] : [60, -90], hR: 'open', L: [40, -100], hL: 'fist', seed: 71 }); atHand(cam, id, A.hl, 6, -14); };
const run = (id, t, k, dx) => tf($(id + 'w'), lerp(dx, 0, k), k > 0 && k < 1 ? -Math.abs(Math.sin(t * 11)) * 14 : 0);

// ================= S1 varmala: "Dulhan ki SAHELIYAN aage aao! 📸", friends rush forward… Diya slips behind the pillar 🥺 =================
addScene(0, 'c3', {
  svg: `<g id="s1a">${weddingThemeBG('s1w', 'pink')}${COUPLE('s1c', BRIDES_SW[0], DULHA_D, 560)}` +
    `${stand('s1f2', SH[2], 735, feet(.56), .56)}${stand('s1f1', SH[1], 395, feet(.56), .56)}${stand('s1d', DI.suit, 885, feet(.72), .72)}${pillarSVG(1015, '#F7E9EC')}${stand('s1p', PG, 135, feet(.72), .72)}${CAM('s1cam')}</g>` +
    `<g id="s1b">${weddingThemeBG('s1x', 'pink')}${COUPLE('s1y', BRIDES_SW[0], DULHA_D, 250, .5)}${stand('s1g1', SH[1], 90, feet(.5), .5)}${stand('s1g0', SH[0], 410, feet(.5), .5)}${stand('s1e', DI.suit, 700, feet(.86), .86)}${pillarSVG(860, '#F7E9EC')}</g>` + EMO('s1m', 560, 610, '🥺', 74),
  html: `<div class="title" style="top:320px;font-size:52px" data-t="-1" data-out="c2">Photo ke time main<br><span class="g">PEECHE</span> chhup gayi 🥺</div>` + BUB(350, 510, '-1', 'Dulhan ki <b>SAHELIYAN</b> aage aao! 📸', 34, 'c2') + LBL('c2', 'Sab AAGE… main <span class="hl">PEECHE</span> 🥺', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1248,
  upd(t) {
    const b = t >= T('c2') + 1.0; op($('s1a'), b ? 0 : 1); op($('s1b'), b ? 1 : 0); couple('s1c', t); couple('s1y', t); shooter('s1p', 's1cam', t, t < T('c2') - .3, t < 1.5);
    ['s1f1', 's1f2'].forEach((f, i) => { const k = P(t, .3 + i * .5, 2.2, E.io); run(f, t, k, i ? 330 : 420); life(f, t, { mouth: 'big', brows: 'up', look: [-.6, 0], R: [80, -90], hR: 'open', L: [80, -90], hL: 'open', seed: 51 + i }); });
    const h = P(t, T('c2') - .6, 1.1, E.io); tf($('s1dw'), h * 70, 0); life('s1d', t, { mouth: 'worry', brows: 'worry', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    tf($('s1ew'), lerp(-50, 25, P(t, T('c2') + 1.0, 1.1, E.io)), 0); life('s1e', t, { mouth: 'worry', brows: 'worry', look: [-.9, .1], tilt: -5, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    [0, 1].forEach(i => life('s1g' + i, t, { mouth: 'big', brows: 'up', look: [0, 0], R: [9, -14], L: [9, -14], seed: 51 + i })); popIn('s1m', t, T('c2') + 1.3); 
  }
});

// ================= S2 what Diya sees: new lehengas sparkling; her in the old suit — "Sab NAYE mein… main PURANE mein 😔" =================
addScene('c3', 'c4', {
  svg: weddingThemeBG('s2w', 'pink') + SH.map((f, i) => stand('s2f' + i, f, [160, 385, 610][i], feet(.7), .7)).join('') + stand('s2d', DI.suit, 910, feet(.76), .76) + sparks([[60, 640], [272, 600], [500, 600], [270, 900], [500, 900], [700, 640]], 'c3+0.2') + EMO('s2e', 1025, 510, '😔', 62),
  html: LBL('c3', 'Sab <span class="hl">NAYE</span> lehengon mein ✨', 'c3+1.9', 340, 48) + LBL('c3+1.9', 'Aur main <span class="hl">PURANE</span> suit mein 😔', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1245,
  upd(t) {
    const m = t > T('c3') + 1.9; [0, 1, 2].forEach(i => life('s2f' + i, t, { mouth: 'grin', brows: 'up', look: [i === 1 ? .5 : -.3, 0], tilt: Math.sin(t * 2.4 + i) * 3, R: [50, -36], hR: 'open', L: [50, -36], hL: 'open', seed: 51 + i }));
    life('s2d', t, { mouth: m ? 'worry' : 'flat', brows: 'worry', look: m ? [-.2, .8] : [-.9, 0], tilt: m ? 5 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s2e', t, T('c3') + 2.1);
  }
});

// ================= S3 the album opens: everyone's in it, Diya isn't — "Album mein KAHIN nahi 🥺" =================
const PIC = (id, looks) => looks.map((l, i) => bust(id + i, l, (i - (looks.length - 1) / 2) * 92, 92, .34)).join('');
const EMPTY = `<g fill="none" stroke="#B08A78" stroke-width="6" stroke-dasharray="14 10"><circle cx="0" cy="-22" r="38"/><path d="M-62,95 Q-60,26 0,26 Q60,26 62,95"/></g><text y="-6" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#B08A78">?</text>`;
addScene('c4', 'c5', {
  svg: HOME('s3h') + stand('s3d', DI.home, 170, feet(.72), .72) + `<g transform="translate(660,760) scale(.84)">${photoAlbumSVG('s3a', [PIC('s3p', [BRIDES_SW[0], DULHA_D]), PIC('s3q', [SH[0], BRIDES_SW[0], SH[1]]), PIC('s3r', [SH[2], BRIDES_SW[0], SH[0]]), EMPTY], 'RIYA KI SHAADI')}</g>` + EMO('s3e', 170, 520, '🥺', 64),
  html: LBL('c4', 'Riya ki shaadi ki <span class="hl">ALBUM</span> 📖', 'c4+1.9', 340, 46) + LBL('c4+1.9', 'Main <span class="hl">KAHIN</span> nahi 🥺', '', 340, 56),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) { albumOpen('s3a', P(t, T('c4') + .3, .8, E.io)); life('s3d', t, { mouth: t > T('c4') + 1.9 ? 'worry' : 'flat', brows: 'worry', look: [.9, .2], tilt: t > T('c4') + 1.9 ? -5 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s3e', t, T('c4') + 2.0); }
});

// ================= S4 comments — "Photo se bachne ke liye chhupe ho? 👇" =================
addScene('c5', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F5EC"/>` + rosettes('s4r', 540, 900, .14, '#C9E6D6') + stand('s4d', DI.home, 220, feet(.74), .74) + `<g transform="translate(560,0)">${commentChipsSVG('s4c', ['Haan 🥺', 'Har baar 😔', 'Ab nahi 💪', 'Bahut baar 🙈'])}</g>`,
  html: LBL('c5', 'Photo se bachne ke liye <span class="hl">CHHUPE</span> ho? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1270,
  upd(t) { tf($('s4r'), 540, 900, 1, t * 6); commentChips('s4c', 4, t, T('c5') + .4, .7, -60, 1100); life('s4d', t, { mouth: talkMouth(t, t < T('c7') - .4), brows: 'up', look: [.3, 0], L: [9, -14], R: [110, -100], hR: 'point', seed: 5 }); }
});

// ================= S5 the next friend's invite — "Is baar NAHI chhupungi 💪" =================
addScene('c7', 'c8', {
  svg: HOME('s5h') + stand('s5d', DI.home, 540, feet(.88), .88) + `<g id="s5inv"><g transform="scale(.62)">${inviteCardSVG()}</g></g>` + EMO('s5e', 330, 620, '💪', 84),
  html: LBL('c7', 'Agli <span class="hl">SAHELI</span> ki shaadi 💌', 'c7+1.95', 340, 50) + BUB(540, 350, 'c7+1.95', '💭 Is baar <b>NAHI</b> chhupungi 💪', 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1290,
  upd(t) { const m = t > T('c7') + 1.95; const A = life('s5d', t, { mouth: m ? 'smile' : 'flat', brows: m ? 'up' : 'worry', look: m ? [-.2, -.5] : [.8, .3], tilt: m ? 3 : -3, R: [100, -80], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s5inv', 's5d', A.hr, 16, -80); popIn('s5e', t, T('c7') + 3.0); }
});

// ================= S6 the app "? ? ?": royal-blue lehenga, Rent ✓ → on her, in the mirror, a small smile =================
addScene('c8', 'c9', {
  svg: `<g id="s6a"><rect width="${W}" height="${H}" fill="#E8EEFB"/>${rosettes('s6r', 660, 900, .14, '#CFDBF5')}${stand('s6d', DI.home, 190, feet(.7), .7)}<g transform="translate(670,860) scale(.66)">${phoneSVG('s6ph', 0, 0, 560, 1000, BROWSE('s6s'))}</g></g>` +
    `<g id="s6b">${HOME('s6h')}<g transform="translate(790,${FLOOR + 10}) scale(1.05)">${standMirrorSVG('s6m')}</g>${stand('s6e', DI.blue, 390, feet(.86), .86)}${sparks([[130, 640], [600, 600], [140, 920], [950, 480]], 'c8+2.5')}</g>`,
  html: LBL('c8', '<span class="hl">Ek app</span> pe mila 💙', 'c8+2.34', 340, 50) + LBL('c8+2.34', '<span class="hl">RENT</span> pe… mere <span class="hl">BUDGET</span> mein ✓', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s6m-ref').innerHTML = `<g transform="translate(0,-250) scale(.62)">${person('s6rf', DI.blue)}</g>`; },
  upd(t) {
    const b = t >= T('c8') + 2.34; op($('s6a'), b ? 0 : 1); op($('s6b'), b ? 1 : 0); tf($('s6r'), 660, 900, 1, t * 6);
    op($('s6s-f0'), P(t, T('c8') + .2, .2)); op($('s6s-f1'), P(t, T('c8') + .5, .2)); op($('s6s-card'), P(t, T('c8') + .9, .25));
    life('s6d', t, { mouth: t > T('c8') + .9 ? 'grin' : 'o', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
    life('s6e', t, { mouth: 'smile', brows: 'up', look: [.7, 0], tilt: Math.sin(t * 2.2) * 3, R: [50, -36], hR: 'open', L: [50, -36], hL: 'open', seed: 5 });
  }
});

// ================= S7 the second wedding: the same call… and Diya walks to the front FIRST, in slow motion ✨ =================
addScene('c9', 'c11', {
  svg: weddingThemeBG('s7w', 'white') + COUPLE('s7c', BRIDES_SW[1], GROOMS_SB[1], 540, .6, 150, 110) + stand('s7f1', SH[1], 860, feet(.6), .6) + stand('s7f0', SH[0], 985, feet(.6), .6) + stand('s7p', PG, 140, feet(.72), .72) + CAM('s7cam') + stand('s7d', DI.blue, 540, feet(.84) + 24, .84) + sparks([[270, 560], [810, 560], [540, 455]], 'c10+0.9') + flash('s7fl'),
  html: BUB(330, 400, 'c9', '<b>SAHELIYAN</b> aage aao! 📸', 44, 'c10') + LBL('c10', 'Is baar main <span class="hl">SABSE PEHLE</span> ✨', '', 340, 50),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1310,
  upd(t) {
    couple('s7c', t); shooter('s7p', 's7cam', t, t < T('c10') - .3);
    // slow walk: from beside the friends (far, small) to front and centre
    const k = P(t, T('c9') + 1.2, 3.4, E.io), z = lerp(.7, 1, k), x0 = 540, y0 = FLOOR + 64; tf($('s7dw'), lerp(235, 0, k) + x0 * (1 - z), y0 * (1 - z) - lerp(30, 0, k) - (k > 0 && k < 1 ? Math.abs(Math.sin(t * 3.6)) * 9 : 0), z);
    life('s7d', t, { mouth: k > .35 ? 'grin' : 'smile', brows: 'up', look: [k < .9 ? -.4 : 0, 0], tilt: Math.sin(t * 1.8) * 3, R: [50 + Math.sin(t * 3.6) * 14, -36], hR: 'open', L: [50 - Math.sin(t * 3.6) * 14, -36], hL: 'open', seed: 5 });
    [0, 1].forEach(i => life('s7f' + i, t, { mouth: k > .3 ? 'big' : 'smile', brows: 'up', look: [-.8, 0], R: k > .5 ? CLASP : [9, -14], hR: 'open', L: k > .5 ? CLASP : [9, -14], hL: 'open', seed: 51 + i })); flashAt('s7fl', t, T('c10') + 1.75);
  }
});

// ================= S8 Sana: "Diya! Tu toh poori ALBUM mein chhaa gayi! 😍" =================
addScene('c11', 'c12', {
  svg: weddingThemeBG('s8w', 'white') + stand('s8s', SH[0], 310, feet(.86), .86) + stand('s8d', DI.blue, 760, feet(.86), .86) + `<g>${floatHeartsSVG('s8h', 8, 540, 900)}</g>` + EMO('s8e', 540, 620, '😍', 84),
  html: BUB(400, 380, 'c11+0.3', '<b>Diya!</b> 😍', 56, 'c11+1.1') + BUB(480, 380, 'c11+1.1', 'Tu toh poori <b>ALBUM</b> mein chhaa gayi!', 42),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1290,
  upd(t) {
    floatHearts('s8h', 8, t, T('c11') + 1.2); popIn('s8e', t, T('c11') + 1.2);
    life('s8s', t, { mouth: talkMouth(t, t > T('c11') + .3 && t < T('c12') - .4), brows: 'up', look: [.9, 0], tilt: Math.sin(t * 4) * 3, R: [100, -70], hR: 'open', L: [70, -90], hL: 'open', seed: 51 });
    life('s8d', t, { mouth: t > T('c11') + 1.2 ? 'big' : 'smile', brows: 'up', look: [-.9, 0], tilt: 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S9 home: Mummy with the photo, Diya in the centre of it — "Bas aise hi AAGE rehna 🥹" =================
addScene('c12', 'c13', {
  svg: HOME('s9h') + framedPhotoSVG('s9f', 540, 680, 380, 300, [[SH[1], 420, .36], [BRIDES_SW[1], 500, .36], [GROOMS_SB[1], 585, .36], [SH[0], 665, .36]].map(([l, x, s], i) => stand('s9g' + i, l, x, 725, s)).join('') + stand('s9c', DI.blue, 540, 775, .46), '#F6EEDD') +
    stand('s9m', MU, 175, feet(.78), .78) + stand('s9d', DI.home, 905, feet(.78), .78) + sparks([[330, 500], [750, 500], [540, 470]], 'c12+0.5') + EMO('s9e', 540, 950, '🥹', 70),
  html: LBL('c12', 'Album mein <span class="hl">BEECH</span> mein main 💙', 'c12+2.0', 340, 46) + BUB(430, 370, 'c12+2.0', 'Bas aise hi <b>AAGE</b> rehna 🥹', 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1245,
  upd(t) {
    const m = t > T('c12') + 2.0; [0, 1, 2, 3].forEach(i => life('s9g' + i, 0, { mouth: 'grin', R: [9, -14], L: [9, -14], seed: 51 + i })); life('s9c', 0, { mouth: 'grin', brows: 'up', R: [50, -36], L: [50, -36], seed: 5 });
    life('s9m', t, { mouth: m ? talkMouth(t, t < T('c13') - .4) : 'smile', brows: 'up', look: [.9, m ? 0 : -.2], tilt: m ? 3 : 0, R: m ? [90, -70] : CLASP, hR: 'open', L: m ? [9, -14] : CLASP, hL: 'open', seed: 41 });
    life('s9d', t, { mouth: m ? 'grin' : 'smile', brows: 'up', look: [-.9, 0], tilt: m ? -4 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s9e', t, T('c12') + 2.6);
  }
});

// ================= S10 the old suit gets listed too — "Kisi aur ke KAAM aayega 💕" =================
addScene('c13', 'c15', {
  svg: HOME('s10h') + `<path d="M400,560 H600" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/><g transform="translate(500,566)"><g id="s10s">${kurtaHangerSVG(SUIT_SA[0], 1.35, SUIT_SA[1])}</g></g>` + stand('s10d', DI.home, 200, feet(.8), .8) + `<g id="s10cam"><g transform="scale(.13)">${phoneSVG('s10mp', 0, 0, 420, 820, '')}</g></g>` +
    `<g transform="translate(835,830) scale(.6)">${phoneSVG('s10ph', 0, 0, 560, 1000, listScreen('s10l', { kurta: true, c: SUIT_SA[0], d: SUIT_SA[1] }, ['Simple', 'Suit']))}</g>` + EMO('s10e', 500, 1000, '💕', 80) + flash('s10fl'),
  html: LBL('c13', 'Wahi <span class="hl">PURANA</span> suit… 📸', 'c13+2.35', 340, 48) + LBL('c13+2.35', '<span class="hl">LISTED</span> ✓', 'c14', 340, 56) + LBL('c14', 'Kisi aur ke <span class="hl">KAAM</span> aayega 💕', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    tf($('s10s'), 0, 0, 1, Math.sin(t * 2) * 3); const A = life('s10d', t, { mouth: t > T('c13') + 2.35 ? 'grin' : 'smile', brows: 'up', look: [.8, 0], R: [95, -60], hR: 'fist', L: [9, -14], seed: 5 }); atHand('s10cam', 's10d', A.hr, 0, -36);
    [0, 1, 2, 3].forEach(i => op($('s10l-s' + i), P(t, T('c13') + 1.0 + i * .35, .15))); op($('s10l-card'), P(t, T('c13') + 2.35, .2)); flashAt('s10fl', t, T('c13') + .7, .6); popIn('s10e', t, T('c14') + .1);
  }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, BROWSE('s11a'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c15+0.8') + flash('s11fl'),
  html: LBL('c15', 'Woh <span class="hl">app</span>? 🤔', 'c15+0.8') + `<div class="title" style="top:340px;font-size:88px" data-t="c15+0.8">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { ['f0', 'f1', 'card'].forEach(k => op($('s11a-' + k), 1)); },
  upd(t) { tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c15') + .8, .3)); flashAt('s11fl', t, T('c15') + .8, .6); }
});

// ================= S12 end card: Diya and Sana; comment box types RENT; "Saheli ko tag karo 👇" =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s12r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s12s', SH[0], 720, feet(.72), .72) + stand('s12d', DI.blue, 370, feet(.72), .72) + `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c16', 'Is baar <span class="hl">AAGE</span> aao 💙', 'c17', 320, 48) + LBL('c17', '<span class="hl">Saheli</span> ko tag karo 👇', '', 320, 48) + `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); life('s12d', t, { mouth: 'grin', brows: 'up', look: [.3, 0], L: [120, -70], hL: 'open', R: [9, -14], seed: 5 }); life('s12s', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], L: [9, -14], R: [120, -70], hR: 'open', seed: 51 });
    commentType('s12cb', t, T('c16') + 2.0, 'RENT', 700, 7);
  }
});
