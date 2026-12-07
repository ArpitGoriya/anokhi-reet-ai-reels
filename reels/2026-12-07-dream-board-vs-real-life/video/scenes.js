// ===== Dream board vs Real life (Sakshi narrates: the dream look from her pin board, on rent, at the wedding; female
// voice). The board app is our own generic design: no real app's name, logo or red. =====
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at, col = C.gold) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, col)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const tag = (x, y, at, txt, w = 260, out = '', fill = '#fff') => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="${fill}" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${txt}</text></g></g>`;
const DREAM_PIN = (w, h) => pinCardSVG(DREAM_L[0], DREAM_L[1], DREAM_L[2], w, h);
const boardBG = id => `<rect width="${W}" height="${H}" fill="#EFE6F7"/>` + [...Array(14)].map((_, i) => `<circle cx="${(i * 197) % 1080}" cy="${380 + (i * 131) % 1000}" r="${10 + (i % 3) * 6}" fill="#D9C8EE"/>`).join('');
const popIn = (id, n, t, t0, gap = .25) => { for (let k = 0; k < n; k++) { const p = pop(t, t0 + k * gap); const el = $(`${id}-p${k}`); tf(el, 0, 0, p.s); op(el, p.o); } };
// Sakshi in bed (waist up, under a blanket), side table with the invite card
const BX = 470, BY = FLOOR + 20;
const bedroom = (p, o = {}) => room(p + 'rm', { noWindow: false, winX: 760, night: o.night }) + bedSVG(BX, BY, 720, '#9A82C4') +
  bust(p + 's', SAKSHI_D.home, 300, BY - 60, .82) +
  `<path d="M${BX - 250},${BY - 80} Q${BX},${BY - 120} ${BX + 360},${BY - 70} V${BY + 30} H${BX - 250} Z" fill="#F4B9C8" stroke="${OL}" stroke-width="${OW}"/><path d="M${BX - 200},${BY - 40} Q${BX + 40},${BY - 70} ${BX + 330},${BY - 30}" fill="none" stroke="#E39AAE" stroke-width="6"/>` +
  `<rect x="880" y="${FLOOR - 170}" width="170" height="210" rx="10" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="866" y="${FLOOR - 186}" width="198" height="26" rx="8" fill="${C.woodLight}" stroke="${OL}" stroke-width="${OW}"/>` +
  `<g transform="translate(965,${FLOOR - 250}) scale(.42)">${inviteCardSVG()}</g>` + `<g id="${p}ph">${phoneBackSVG(.5)}</g>`;

// ================= S1 hook: split — the dream pin | Sakshi wearing that look at a wedding =================
addScene(0, 'c3', {
  svg: splitDynSVG('s1', boardBG('s1b') + `<g transform="translate(270,820)"><g data-t="0.1" data-k="pop">${DREAM_PIN(380, 560)}</g></g>`,
    archStageBG('s1st') + stand('s1s', SAKSHI_D.lehenga, 810, feet(.74), .74) + sparks([[660, 640], [990, 700], [970, 1060]], 'c2+0.2')),
  html: pillH(270, 520, 'c1+0.4', '💸 Dream look') + pillH(810, 480, 'c2', '✨ Real life', 'gold') +
    `<div class="title" style="top:380px;font-size:64px" data-t="c2+0.4">Dream board ka look…<br><span class="g">REAL life</span> mein 😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1330,
  upd(t) { splitAt('s1', 540); life('s1s', t, { mouth: t > T('c2') ? 'grin' : 'smile', brows: 'up', look: [-.5, 0], L: [9, -14], R: [9, -14], tilt: 4, seed: 5 }); }
});

// ================= S2 in bed, scrolling; the cousin's wedding invite on the side table =================
addScene('c3', 'c5', {
  svg: bedroom('s2'),
  html: pillH(760, 800, 'c3+0.3', 'Cousin ki shaadi 💌', '') + pillH(500, 300, 'c4', 'Dream board <span class="hl">ready</span> 📌', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const S_ = life('s2s', t, { speak: true, mouth: 'talk', brows: 'up', look: t < T('c4') ? [.8, -.1] : [.4, .4], L: [9, -14], R: [140, -100], hR: 'open', pivot: 0, tilt: -4, seed: 5 });
    const p = toScene('s2s', S_.hr); tf($('s2ph'), p[0] + 6, p[1] - 30, 1, -10);
  }
});

// ================= S3 the dream board: pins pop with their "price" reactions; 😍 → 😢 =================
const PINS = [DREAM_L, ['#E2384D', '#B5232F', '#F8D36A'], ['#F7C548', '#E0A92E', '#E2384D'], ['#4F86C6', '#3A6AA3', '#F4B9C8'], ['#F06A9A', '#D14E80', '#F8D36A'], ['#7A4FA0', '#5D3A7E', '#E8C25E']];
addScene('c5', 'c7', {
  svg: bedroom('s3') + `<g transform="translate(720,780) scale(.72)">${phoneSVG('s3big', 0, 0, 560, 1000, pinBoardScreen('s3b', PINS))}</g>` +
    tag(600, 560, 'c5+0.2', '💸💸💸', 200) + tag(870, 780, 'c5+0.7', 'Bahut mehenga 😱', 330) + tag(620, 1010, 'c6', 'Out of budget 🥲', 320) +
    `<g id="s3em"><text text-anchor="middle" font-size="90" id="s3et">😍</text></g>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    popIn('s3b', 6, t, T('c5') - .1, .18);
    const sad = t > T('c6');
    const S_ = life('s3s', t, { mouth: sad ? 'sad' : 'grin', brows: sad ? 'worry' : 'up', look: [.8, -.1], L: [9, -14], R: [140, -100], hR: 'open', pivot: 0, tilt: -4, seed: 5 });
    const p = toScene('s3s', S_.hr); tf($('s3ph'), p[0] + 6, p[1] - 30, 1, -10);
    const h = toScene('s3s', [0, -470]); tf($('s3em'), h[0] + 10, h[1] - 20, 1 + .08 * Math.sin(t * 6)); $('s3et').textContent = sad ? '😢' : '😍';
  }
});

// ================= S4 phone down on her chest, a sigh: "Sapne sapne hi rehte hain" =================
addScene('c7', 'c9', {
  svg: bedroom('s4', { night: true }) + `<g transform="translate(600,560)"><g data-t="c7+0.2" data-k="pop">${thoughtCloudSVG(640, 250)}<text y="-6" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Sapne sapne hi</text><text y="44" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">rehte hain 🥲</text></g></g>`,
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const S_ = life('s4s', t, { mouth: 'sad', brows: 'worry', look: [.3, -.5], L: CLASP, R: CLASP, pivot: 0, tilt: -10, y: Math.sin(t * 1.4) * 4, seed: 5 });
    const p = toScene('s4s', [12, -150]); tf($('s4ph'), p[0], p[1], 1, 80);
  }
});

// ================= S5 Anokhi Reet: Colour → Occasion → the match, next to her pin =================
const matchScreen = arHeader(-430) +
  `<g transform="translate(0,-330)"><g data-t="c9+0.4" data-k="pop"><rect x="-210" y="-34" width="420" height="68" rx="34" fill="#fff" stroke="#E8D3A5" stroke-width="3"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="800" font-size="32" fill="${C.text}">🎨 Colour: Sage green</text></g></g>` +
  `<g transform="translate(0,-245)"><g data-t="c9+1.0" data-k="pop"><rect x="-210" y="-34" width="420" height="68" rx="34" fill="#fff" stroke="#E8D3A5" stroke-width="3"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="800" font-size="32" fill="${C.text}">🎉 Occasion: Shaadi</text></g></g>` +
  `<g transform="translate(0,90)"><g data-t="c10" data-k="pop">${uiCard(440, 520)}<g transform="translate(0,170)">${mannequinSVG(DREAM_L[0], DREAM_L[1], DREAM_L[2], .55)}</g>` +
  `<g transform="translate(0,215)"><rect x="-120" y="-30" width="240" height="60" rx="30" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#fff">Rent ✓</text></g></g></g>`;
addScene('c9', 'c12', {
  svg: boardBG('s5b') + `<g transform="translate(250,800)"><g data-t="c9+0.1" data-k="pop">${DREAM_PIN(320, 460)}</g></g>` +
    `<g transform="translate(760,820) scale(.6)"><g data-t="c9" data-k="pop">${phoneSVG('s5big', 0, 0, 560, 1000, matchScreen)}</g></g>` +
    tag(250, 1090, 'c10+0.3', 'Wahi colour ✓', 280, '', '#E3F3EA') + tag(250, 1170, 'c10+0.8', 'Wahi style ✓', 260, '', '#E3F3EA') + sparks([[470, 560], [1000, 520], [990, 1120]], 'c11'),
  html: pillH(540, 300, 'c9', 'Ek try toh <span class="hl">banta hai</span> 🤞', '', 'c10-0.05') + pillH(540, 300, 'c10', '<span class="hl">Rent</span> pe mil gaya! ✅', 'gold'),
  cam: [1, 1.03], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { }
});

// ================= S6 appointment → mirror trial: a twirl, "Bilkul board jaisa" =================
const mirror6 = standMirrorSVG('s6m').replace('<g id="s6m-ref" opacity=".7"></g>', `<g id="s6m-ref" opacity=".7"><g transform="translate(0,-400) scale(-.5,.5)">${person('s6r', SAKSHI_D.lehenga)}</g></g>`);
addScene('c12', 'c15', {
  svg: trialRoomBG('s6') + `<g transform="translate(800,${FLOOR + 30})">${mirror6}</g>` + `<g id="s6tw">${stand('s6s', SAKSHI_D.lehenga, 0, feet(.78), .78)}</g>` +
    sparks([[150, 620], [470, 560], [520, 1000]], 'c14'),
  html: pillH(540, 300, 'c12', '📅 Appointment ✓', '', 'c13-0.05') + pillH(540, 300, 'c13', 'Trial 👗✨', '', 'c14-0.05') + pillH(540, 300, 'c14', 'Bilkul <span class="hl">board jaisa</span> ✅', 'gold'),
  cam: [1, 1.03], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const tw = t > T('c13') && t < T('c13') + 1.0 ? Math.cos((t - T('c13')) * Math.PI * 2) : 1;
    $('s6tw').setAttribute('transform', `translate(330,0) scale(${(Math.abs(tw) < .08 ? .08 * Math.sign(tw || 1) : tw).toFixed(3)},1)`);
    life('s6s', t, { mouth: t > T('c14') ? 'grin' : 'smile', brows: 'up', look: [.8, 0], L: t > T('c13') ? [120, -100] : [9, -14], hL: 'open', R: t > T('c13') ? [120, -100] : [9, -14], hR: 'open', seed: 5 });
    face('s6r', t, { mouth: t > T('c14') ? 'grin' : 'smile', brows: 'up' });
  }
});

// ================= S7 question to the viewer =================
addScene('c15', 'c17', {
  svg: room('s7', { noWindow: false, winX: 860 }) + stand('s7s', SAKSHI_D.home, 540, feet(.78), .78),
  html: pillH(540, 300, 'c15', 'Aapke board pe <span class="hl">dream look</span> hai? 👇', 'maroon') +
    bub(190, 560, 280, 'c15+0.5', '', '100 pins 😭') + bub(880, 680, 300, 'c15+1.0', '', 'Sab mehenge 🙈') + bub(190, 820, 280, 'c16-0.3', '', 'Ab milega 💪') +
    pillH(540, 1110, 'c16', 'Comment mein batao 👇', 'gold'),
  noWm: false, cam: [1, 1.03], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { life('s7s', t, { speak: true, mouth: 'talk', brows: 'up', look: [0, 0], L: [120, -60], hL: 'open', R: [120, -60], hR: 'open', seed: 5 }); }
});

// ================= S8 the wedding: Nidhi grabs her arm — "Ye toh tere BOARD wala look hai na?!" =================
addScene('c17', 'c19', {
  svg: archStageBG('s8') + stand('s8s', SAKSHI_D.lehenga, 370, feet(.76), .76) + stand('s8n', NIDHI_D, 720, feet(.76), .76),
  html: pillH(540, 300, 'c17', 'Shaadi mein… 💍', '', 'c18-0.05') + bub(700, 520, 460, 'c18', '', '"Ye toh tere <span class="hl">BOARD</span> wala look hai na?!" 😱', 38),
  cam: [1, 1.04], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const grab = t > T('c17') + .8;
    life('s8n', t, { speak: t > T('c18'), mouth: t > T('c18') ? 'talk' : grab ? 'shock' : 'smile', brows: 'up', look: [-.8, 0], L: grab ? [75, -15] : [9, -14], hL: 'open', R: [9, -14], lean: grab ? -4 : 0, seed: 9 });
    life('s8s', t, { mouth: t > T('c18') + .8 ? 'grin' : 'smile', brows: 'up', look: [.8, 0], L: [9, -14], R: [9, -14], tilt: t > T('c18') + .8 ? 5 : 0, seed: 5 });
  }
});

// ================= S9 side by side: the pin vs the wedding — Board ✅ Real life ✅ Budget ✅ =================
addScene('c19', 'c21', {
  svg: splitDynSVG('s9', boardBG('s9b') + `<g transform="translate(270,820)">${DREAM_PIN(380, 560)}</g>`,
    archStageBG('s9st') + stand('s9s', SAKSHI_D.lehenga, 810, feet(.74), .74) + sparks([[660, 640], [990, 700]], 'c20')),
  html: pillH(270, 480, 'c19', 'Board ✅') + pillH(810, 480, 'c20', 'Real life ✅', 'gold') +
    pillH(540, 1160, 'c20+0.4', 'Board ✅ · Real life ✅ · <span class="hl">Budget ✅</span>', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { splitAt('s9', 540); life('s9s', t, { mouth: 'grin', brows: 'up', look: [-.5, 0], L: [9, -14], R: [9, -14], tilt: 4, seed: 5 }); }
});

// ================= S10 CTA: Apne dream board ka look chahiye? Comment LOOK =================
addScene('c21', 'c22e+0.3', {
  svg: room('s10', { noWindow: false, winX: 860 }) + rosettes('s10r', 540, 760, .12, C.goldTan) + stand('s10s', SAKSHI_D.lehenga, 330, feet(.74), .74) +
    `<g transform="translate(790,860) rotate(6)">${DREAM_PIN(260, 380)}</g>` +
    `<g transform="translate(540,470)"><g data-t="c22" data-k="pop">${commentBoxSVG('s10c', 720)}</g></g>`,
  html: pillH(540, 300, 'c21', 'Apne dream board ka <span class="hl">look</span> chahiye? 📌', 'maroon', 'c22-0.1') + pillH(540, 300, 'c22', 'Comment karo <span class="hl">LOOK</span> 👇', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s10r'), 540, 760, 1, t * 6);
    life('s10s', t, { speak: true, mouth: 'grin', brows: 'up', look: [.4, 0], L: [9, -14], R: [150, -60], hR: 'point', seed: 5 });
    commentType('s10c', t, T('c22') + .3, 'LOOK', 720, 8);
  }
});

// ================= follow card =================
addScene('c22e+0.3', 9999, {
  svg: room('s11', { noWindow: false, winX: 860 }) + rosettes('s11r', 540, 780, .1, '#D9B98A') + stand('s11s', SAKSHI_D.lehenga, 380, feet(.72), .72) + stand('s11n', NIDHI_D, 700, feet(.72), .72),
  html: `<div class="follow" style="left:540px;top:430px" data-t="c22e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) { tf($('s11r'), 540, 780, 1, t * 5); life('s11s', t, { mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 5 }); life('s11n', t, { mouth: 'grin', brows: 'up', tilt: -4, L: CLASP, R: CLASP, seed: 9 }); }
});
