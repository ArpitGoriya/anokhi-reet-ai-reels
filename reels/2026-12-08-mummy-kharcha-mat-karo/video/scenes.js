// ===== Mummy boli "mere liye kharcha mat karo"… (warm cream home, old steel trunk, trial room, marigold wedding hall; female voice, no music) =====
// The app is named at c12 (teammate's script), so the watermark shows from S5; the trial-room close-up (c18+0.3 → c19) has no on-screen text,
// only the voice line's caption and a short quiet pause (round 1: the pause was cut from about 3 s to about 1 s).
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at, col = C.gold) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(26, col)}</g></g>`).join('');
const hearts = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .15).toFixed(2)}" data-k="pop" data-bob="8">${heartPath(0, 0, 2, '#E2384D')}</g></g>`).join('');
const home = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true }, o)) + `<circle cx="540" cy="760" r="520" fill="url(#glow)" opacity=".45"/>`;
const MC = MUMMY_RD.cotton, MM = MUMMY_RD.maroon, RD = RIDDHI_M;
const nd = lk => dress(lk, { drape: null }); // busts stop at the waist: no floor-length pallu
const bagC = (col) => bagSVG().replace(`fill="${C.cream}"`, `fill="${col}"`);
// a faded old saree held up by one end (hangs down from the hand)
const heldSareeSVG = (c = '#C9B8A6', b = '#9FB0A0') => `<path d="M-70,0 H70 L80,240 Q0,262 -80,240 Z" fill="${c}" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/>` +
  `<path d="M-78,214 Q0,236 78,214" fill="none" stroke="${b}" stroke-width="12"/><path d="M-30,10 L-36,220 M20,10 L24,224" stroke="#B3A08A" stroke-width="4" opacity=".5"/>`;

// ================= S1 hook: Mummy in a simple cotton saree, hand raised gently — "Mere liye kharcha mat karo 🙂" =================
addScene(0, 'c4', {
  svg: home('s1', { noWindow: false, winX: 80 }) + stand('s1m', MC, 690, feet(.82), .82),
  html: `<div class="title" style="top:380px;font-size:56px" data-t="-1" data-out="c4">Bhai ki shaadi… aur Mummy ne <span class="g">APNE</span> liye kuch nahi liya 🥺</div>` +
    bub(330, 640, 420, 'c2+0.3', '', '"Mere liye <span class="hl">kharcha mat karo</span> 🙂"', 36),
  noWm: true, cam: [1, 1.05], fy: 820,
  upd(t) {
    const no = t > T('c3');
    life('s1m', t, { speak: t > T('c2'), mouth: t < T('c2') ? 'smile' : undefined, brows: no ? 'worry' : 'up', look: [-.5, 0], tilt: no ? -5 : 3,
      R: no ? [130, -110] : [9, -14], hR: 'open', L: [9, -14], seed: 4 });
  }
});

// ================= S2 shopping for everyone — Bhai 🤵 · Bhabhi 👰 · Main 💃 — Mummy aside, smiling, empty hands =================
const BAGS = [['Bhai 🤵', '#8EC5EC', 'c4+0.9'], ['Bhabhi 👰', '#F4A6C0', 'c5'], ['Main 💃', '#F6B38E', 'c5+0.7']];
addScene('c4', 'c7', {
  svg: home('s2') + BAGS.map(([, col, at], i) => `<g transform="translate(${140 + i * 212},${FLOOR - 110})"><g data-t="${at}" data-k="pop"><g transform="scale(.62)">${bagC(col)}</g></g></g>`).join('') +
    `<g transform="translate(740,${FLOOR - 100})"><g data-t="c6+0.2" data-k="pop" opacity=".9"><g transform="scale(.5)"><path d="M-130,-130 L130,-130 L150,150 L-150,150 Z" fill="none" stroke="${OL}" stroke-width="6" stroke-dasharray="18 14"/><text y="50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="120" fill="#9C928A">?</text></g></g></g>` +
    stand('s2m', MC, 920, feet(.74), .74),
  html: BAGS.map(([l, , at], i) => `<div class="pill gold" style="left:${140 + i * 212}px;top:860px;font-size:30px;padding:8px 12px" data-t="${at}">${l}</div>`).join('') +
    pillH(540, 330, 'c6', 'Mummy ke liye? <span class="hl">Kuch nahi</span> 🥺', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 820,
  upd(t) {
    let cur = 0; BAGS.forEach(([, , a], i) => { if (t > T(a)) cur = i; });
    const sad = t > T('c6');
    life('s2m', t, { mouth: sad ? 'shy' : 'smile', brows: sad ? 'worry' : 'up', look: sad ? [0, .3] : [-.9, 0], R: CLASP, L: CLASP, hR: 'open', hL: 'open', tilt: sad ? 6 : 0, seed: 4 });
  }
});

// ================= S3 the old steel trunk: faded sarees — she holds one up — "Chalega 🙂" =================
addScene('c7', 'c10', {
  svg: home('s3', { noPlant: true }) + `<g transform="translate(360,${FLOOR + 30})">${steelTrunkSVG('s3t', 460)}</g>` + stand('s3m', MC, 790, feet(.78), .78) +
    `<g id="s3s"><g data-t="c8" data-k="fade">${heldSareeSVG('#D2B5B5', '#B7A3C6')}</g></g>`,
  html: pillH(380, 560, 'c8+0.3', '<span class="hl">Purani</span> sarees 😔', 'gold') + bub(760, 470, 300, 'c9+0.7', '', '"<span class="hl">Chalega</span> 🙂"', 40),
  noWm: true, cam: [1, 1.04], fy: 860,
  upd(t) {
    trunkOpen('s3t', P(t, T('c7') + .2, .8, E.io));
    const hold = t > T('c8');
    const B = life('s3m', t, { speak: t > T('c9') + .6, mouth: t > T('c9') + .6 ? undefined : (hold ? 'shy' : 'flat'), brows: hold ? 'worry' : 'norm', look: hold ? [-.6, -.5] : [-.9, .4],
      R: hold ? [40, -170] : [130, 40], hR: hold ? 'fist' : 'open', L: [9, -14], tilt: hold ? -4 : 6, lean: hold ? 0 : -4, seed: 4 });
    atHand('s3s', 's3m', B.hr, -10, 10, 0, .78); op($('s3s'), hold ? 1 : 0);
  }
});

// ================= S4 Riddhi watching from the door — thought cloud "Chalega nahi… 💭" =================
addScene('c10', 'c12', {
  svg: home('s4', { noPlant: true }) + `<g transform="translate(850,${FLOOR + 30})">${steelTrunkSVG('s4t', 300)}</g>` + stand('s4m', MC, 640, feet(.6), .6) +
    `<g id="s4ss">${heldSareeSVG('#D2B5B5', '#B7A3C6')}</g>` +
    roomDoorSVG('s4d', 110, FLOOR + 20, 300, 680) + stand('s4r', RD, 260, feet(.8), .8) +
    `<g transform="translate(620,400)"><g data-t="c10+0.2" data-k="pop">${thoughtCloudSVG(520, 210)}</g></g>`,
  html: `<div style="position:absolute;left:620px;top:400px;transform:translate(-50%,-50%);font:900 46px Inter;color:${C.text};white-space:nowrap" data-t="c10+0.4">Chalega <span style="color:${C.red}">nahi…</span> 💭</div>`,
  noWm: true, cam: [1, 1.03], fy: 820,
  init() { trunkOpen('s4t', 1); },
  upd(t) {
    doorOpen('s4d', 1);
    life('s4r', t, { mouth: t > T('c11') ? 'flat' : 'sad', brows: t > T('c11') ? 'sure' : 'worry', look: [.9, .1], R: [9, -14], L: [60, -120], hL: 'open', lean: 4, seed: 7 });
    const B = life('s4m', t, { mouth: 'smile', brows: 'up', look: [-.3, .4], R: [60, -120], hR: 'fist', L: [9, -14], seed: 4 });
    atHand('s4ss', 's4m', B.hr, -6, 6, 0, .6);
  }
});

// ================= S5 Riddhi secretly opens Anokhi Reet: 🥻 Saree → 🎉 Wedding → maroon designer saree — "Bilkul Mummy ke liye ✨" =================
const sareeCard = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arHeader() +
  `<g transform="translate(0,-170)"><g data-t="c12+0.2" data-k="pop">${appStepsSVG([['🥻', 'Saree'], ['🎉', 'Wedding']], ['c12+0.3', 'c12+0.9'], 440)}</g></g>` +
  `<g data-t="c13" data-k="pop"><rect x="-220" y="-40" width="440" height="470" rx="24" fill="#fff" stroke="#E6E0D9" stroke-width="4"/><circle cx="0" cy="170" r="170" fill="url(#glow)"/>` +
  `<g transform="translate(0,370)">${sareeMannequinSVG(MAROON_SAREE.c, MAROON_SAREE.d, C.gold, MAROON_SAREE.pallu, .58)}</g>` +
  `<text y="412" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">Maroon designer saree</text></g>`;
addScene('c12', 'c15', {
  svg: home('s5', { noPlant: true, noWindow: false, winX: 760 }) + stand('s5r', RD, 250, feet(.78), .78) + `<g id="s5ph">${phoneBackSVG(.5)}</g>` +
    `<g transform="translate(730,800) scale(.72)"><g data-t="c12+0.1" data-k="pop">${phoneSVG('s5p', 0, 0, 560, 1000, sareeCard)}</g></g>` + sparks([[520, 520], [960, 560], [540, 1090]], 'c14'),
  html: pillH(540, 300, 'c12', '🤫 <span class="hl">Chupke se…</span>', 'gold', 'c14-0.05') + pillH(540, 300, 'c14', 'Bilkul <span class="hl">Mummy ke liye</span> ✨', 'maroon'),
  cam: [1, 1.03], fy: 820,
  upd(t) {
    const B = life('s5r', t, { mouth: t > T('c14') ? 'grin' : 'shy', brows: 'up', look: [.8, -.2], R: [100, -100], hR: 'fist', L: t > T('c13') ? [60, -150] : [9, -14], hL: 'open', tilt: t > T('c14') ? 6 : 0, seed: 7 });
    atHand('s5ph', 's5r', B.hr, 6, -40, -8);
  }
});

// ================= S6 📅 Appointment ✓ — Riddhi pulls Mummy by the hand — "Kahan le ja rahi hai? 😅" =================
addScene('c15', 'c17', {
  svg: home('s6', { noWindow: false, winX: 80 }) + `<g transform="translate(200,600) scale(.85)"><g data-t="c15" data-k="pop">${calendarSVG('s6c', 'TRIAL', '✓')}</g></g>` +
    `<g id="s6all">${stand('s6m', MC, 870, feet(.74), .74)}${stand('s6r', RD, 610, feet(.76), .76)}</g>`,
  html: pillH(300, 360, 'c15+0.2', '📅 <span class="hl">Appointment</span> ✓', 'gold') + bub(770, 450, 420, 'c16', '', '"Kahan le ja rahi hai?" 😅', 36),
  noWm: false, cam: [1, 1.03], fy: 820,
  upd(t) {
    const go = P(t, T('c16') - .2, 1.6, E.io);
    tf($('s6all'), lerp(0, -170, go), 0);
    life('s6r', t, { mouth: 'grin', brows: 'up', look: [.9, 0], lean: -6, y: hop(t, T('c16'), 10), R: [55, 15], hR: 'open', L: [9, -14], seed: 7 });
    life('s6m', t, { speak: t > T('c16'), brows: 'up', look: [-.8, 0], lean: 5, L: [55, 15], hL: 'open', R: [9, -14], blush: .3, seed: 4 });
  }
});

// ================= S7 trial room: the curtain opens — Mummy in the maroon saree at the mirror — Riddhi hugs her from behind (NO TEXT) =================
addScene('c17', 'c18+0.3', {
  svg: trialRoomBG('s7') + `<g transform="translate(300,${FLOOR + 40})">${standMirrorSVG('s7mi')}</g>` + stand('s7r', RD, 860, feet(.74), .74) + stand('s7m', MM, 700, feet(.8), .8) +
    sparks([[560, 470], [900, 520]], 'c17+1', '#FFFFFF') + curtainPairSVG('s7c', C.red),
  html: '',
  cam: [1, 1.06], fy: 820, capY: 1330,
  init() { $('s7mi-ref').innerHTML = `<g transform="translate(0,-130) scale(.62)">${bust('s7mr', nd(MM), 0, 0, 1)}</g>`; },
  upd(t) {
    curtainOpen('s7c', P(t, T('c17') + .1, 1.0, E.io));
    const hug = P(t, T('c18') + .3, .8, E.io), still = t > T('c18');
    tf($('s7r'), lerp(80, -70, hug), 0);
    life('s7m', t, { mouth: still ? 'o' : 'smile', brows: 'up', look: [-.9, 0], tear: P(t, T('c18') + .4, 1.6, E.lin), R: still ? [40, -60] : [9, -14], hR: 'open', L: [9, -14], seed: 4 });
    life('s7mr', t, { pivot: 0, mouth: still ? 'o' : 'smile', brows: 'up', look: [.9, 0], seed: 4 });
    life('s7r', t, { mouth: 'smile', brows: 'up', look: [-.8, 0], tilt: -6, closed: hug > .9, R: [9, -14], L: hug > .2 ? [lerp(9, 140, hug), lerp(-14, -40, hug)] : [9, -14], hL: 'open', seed: 7 });
  }
});

// ================= S7b close on Mummy's eyes, a tear rolls; Riddhi's cheek on her shoulder (no on-screen text; a short quiet pause before c19) =================
addScene('c18+0.3', 'c19', {
  svg: `<rect width="${W}" height="${H}" fill="#F3DCC0"/><circle cx="540" cy="820" r="560" fill="url(#glow)" opacity=".8"/>` +
    bust('s7br', nd(RD), 820, 1960, 2.0) + bust('s7bm', nd(MM), 450, 1960, 2.5) + sparks([[180, 520], [900, 420], [860, 820]], 'c18+0.7', '#FFFFFF'),
  html: '',
  tin: .4, trans: 'fade', cam: [1, 1.06], fy: 1000, capY: 1380,
  upd(t) {
    const lt = t - T('c18') - .3;
    life('s7bm', t, { pivot: 0, mouth: lt > 1.3 ? 'shy' : 'o', brows: 'worry', look: [-.2, -.3], closed: lt > 2.1, tear: .3 + clamp(lt / 2.4) * .7, tilt: 4, seed: 4 });
    life('s7br', t, { pivot: 0, mouth: 'smile', brows: 'up', closed: true, tilt: -10, lean: -6, seed: 7 });
  }
});

// ================= S8 question: "Aapki Mummy bhi mana karti hai? 👇" — Har baar 🥺 · Bilkul 😭 · Ab nahi 💪 =================
addScene('c19', 'c22', {
  svg: home('s8', { noWindow: false, winX: 820 }) + stand('s8m', MC, 330, feet(.72), .72) + stand('s8r', RD, 640, feet(.74), .74),
  html: pillH(540, 310, 'c19', 'Aapki Mummy bhi <span class="hl">mana</span> karti hai? 👇', 'maroon') +
    [['Har baar 🥺', 250, 470, 'c20'], ['Bilkul 😭', 560, 560, 'c20+0.6'], ['Ab nahi 💪', 830, 470, 'c21']].map(([tx, x, y, at]) => bub(x, y, 280, at, '', tx, 40)).join(''),
  cam: [1, 1.03], fy: 820, tin: .3, trans: 'fade',
  upd(t) {
    life('s8m', t, { mouth: 'shy', brows: 'worry', look: [.6, -.2], R: [130, -110], hR: 'open', L: [9, -14], tilt: 4, seed: 4 });
    life('s8r', t, { speak: true, brows: 'up', look: [-.3, -.2], R: t > T('c21') ? [150, -60] : [9, -14], hR: 'point', L: [9, -14], seed: 7 });
  }
});

// ================= S9 the wedding hall: Mummy walks in glowing — the relatives turn — "Dulhe ki maa toh DULHAN se kam nahi lag rahi! 😍" =================
const RELS = [dress(GUEST_W1, { hairStyle: 'bun', sindoor: true, bangles: true, skirt: { c: '#7A4FA0', d: '#5D3A7E', b: C.gold, w: 200, saree: true }, drape: { c: '#B28BD0', b: C.gold } }),
  dress(GUEST_W2, { hairStyle: 'greybun', glasses: true, sindoor: true, bangles: true, skirt: { c: '#E07B39', d: '#B95F25', b: C.gold, w: 205, saree: true }, drape: { c: '#F4B183', b: C.gold } }),
  dress(GUEST_M, { pants: { c: '#F3E6CF', d: '#DCCBAE', hem: 200 } })];
addScene('c22', 'c25', {
  svg: weddingBG({ wall: '#F7E3C8', low: '#F0D2B0', drape: '#F2B04A', carpet: '#9E2A2E' }) + `<g id="s9g"><circle cx="0" cy="760" r="330" fill="url(#glow)"/></g>` +
    RELS.map((r, i) => stand('s9r' + i, r, [690, 830, 975][i], feet(.6), .6)).join('') + stand('s9m', MM, 300, feet(.8), .8) + sparks([[160, 600], [420, 560], [250, 980]], 'c22+1.2'),
  html: bub(560, 400, 800, 'c23', '', '"Dulhe ki maa toh <span class="hl">DULHAN</span> se kam nahi lag rahi!" 😍', 38),
  cam: [1, 1.04], fy: 820, tin: .3, trans: 'fade',
  upd(t) {
    const [x, bob] = glide(t, T('c22') - .1, 1.6, -60, 300);
    tf($('s9m'), x - 300, bob); tf($('s9g'), x, 0);
    life('s9m', t, { mouth: 'smile', brows: 'up', look: [.6, 0], blush: .3, R: [9, -14], L: [9, -14], seed: 4 });
    RELS.forEach((_, i) => { const turn = t > T('c22') + .6 + i * .25; life('s9r' + i, t, { mouth: t > T('c23') ? (i === 0 ? talkMouth(t, true) : 'big') : (turn ? 'o' : 'smile'), brows: 'up', look: turn ? [-.9, 0] : [.3, 0], R: i === 0 && t > T('c23') ? [150, -60] : CLASP, hR: 'open', L: CLASP, hL: 'open', tilt: turn ? -5 : 0, seed: 10 + i }); });
  }
});

// ================= S10 Mummy blushes behind her pallu — Bhai in his sherwani gives a thumbs up — "Mummy ka moment 💕" =================
addScene('c25', 'c27', {
  svg: weddingBG({ wall: '#F7E3C8', low: '#F0D2B0', drape: '#F2B04A', carpet: '#9E2A2E' }) + stand('s10b', BHAI_RD, 790, feet(.8), .8) + stand('s10m', MM, 350, feet(.8), .8) + `<g transform="translate(350,${feet(.8)}) scale(.8)"><g id="s10v" transform="translate(0,36)"><path d="M-112,-366 Q-40,-384 46,-336 Q76,-306 66,-262 L-100,-246 Q-128,-300 -112,-366 Z" fill="#8E1A2A" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M-112,-366 Q-40,-384 46,-336" fill="none" stroke="${C.gold}" stroke-width="9"/></g></g>` + hearts([[180, 560], [520, 520], [600, 760]], 'c26'),
  html: pillH(540, 320, 'c26', 'Mummy ka <span class="hl">moment</span> 💕', 'maroon'),
  cam: [1, 1.05], fy: 820,
  upd(t) {
    life('s10m', t, { mouth: 'shy', brows: 'up', look: [.4, .5], closed: Math.floor(t * 2) % 3 === 0, blush: 1, tilt: 8, R: [130, -165], hR: 'open', L: [100, -150], hL: 'open', seed: 4 });
    life('s10b', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [140, -150], hR: 'thumb', L: [9, -14], y: hop(t, T('c26'), 14), seed: 3 });
  }
});

// ================= S11 end card: Anokhi Reet — "Mummy ke liye bhi saree dhoondho 🥻" — comment box types SAREE — everyone full-body =================
addScene('c27', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s11r', 540, 860, .16, C.goldTan) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".6"/>` +
    `<g transform="translate(540,676)"><g data-t="c28-0.2" data-k="pop">${commentBoxSVG('s11cb', 640)}</g></g>` +
    stand('s11b', BHAI_RD, 790, feet(.52), .52) + stand('s11m', MM, 540, feet(.55), .55) + stand('s11d', RD, 300, feet(.54), .54) + sparks([[140, 560], [940, 560]], 'c27+0.3'),
  html: `<img id="s11wm" style="position:absolute;left:360px;top:250px;width:360px" src="">` +
    bub(540, 566, 760, 'c27+0.1', 'c28-0.25', 'Mummy ke liye bhi <span class="hl">saree</span> dhoondho 🥻', 40) +
    pillH(540, 566, 'c28', 'Comment <span class="hl">SAREE</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 800, capY: 1330,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 860, 1, t * 5);
    commentType('s11cb', t, T('c28') + .2, 'SAREE', 640, 6);
    life('s11m', t, { mouth: 'grin', brows: 'up', look: [0, 0], blush: .4, R: CLASP, L: CLASP, hR: 'open', hL: 'open', seed: 4 });
    life('s11d', t, { speak: true, brows: 'up', look: [.2, -.2], R: WAVE(t, T('c27')), hR: 'open', L: [9, -14], seed: 7 });
    life('s11b', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [140, -150], hR: 'thumb', L: [9, -14], seed: 3 });
  }
});
