// ===== Best friend ne mehenga lehenga liya, maine rent pe… photos mein kaun better lagi? (female voice) =====
// Anjali (ANJALI_B, lilac, rented) narrates; Sneha (SNEHA_B, gold, bought) her best friend, drawn equally lovely;
// Mehul the photographer (MEHUL_P). No amounts (brand). A 2 s silent beat after "left ya right!" (24.0-26.0 s) with a
// countdown ring. App = "ek app" / "? ? ?" until the reveal. New: laptopFrontSVG + albumLayoutScreen, countdownRingSVG,
// boutiqueBG.
const AN = ANJALI_B, SN = SNEHA_B;
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 320, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const TAG = (x, y, at, html, fs = 40) => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px;background:#fff" data-t="${at}">${html}</div>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const GOLD_LEH = { c: '#E3B341', d: '#B8862F', b: '#9A1B2A', dupatta: '#F2D27A' };
const LILAC_LEH = { c: '#B793D6', d: '#9A76BC', b: '#E8C25E', dupatta: '#E3D2F2' };
const PICK_LOOKS = [{ c: C.pink, d: C.pinkDark, dupatta: '#F4B9C8' }, LILAC_LEH, { c: C.emerald, d: C.emeraldDark, dupatta: '#A6D3B0' }, { c: C.lehenga, d: C.lehengaDark, dupatta: '#E8C25E' }];
const PHOTOS = id => [lookPhoto(`${id}a`, SN.gold, 'Sneha ✨', '#F3D9F0'), lookPhoto(`${id}b`, AN.lilac, 'Anjali 💜', '#E9DDF6'), lookPhoto(`${id}c`, DULHAN_BF, 'Dulhan 💕', '#F7D9A8')];
const POSE_SN = t => ({ mouth: 'smile', brows: 'up', look: [.3, 0], tilt: 4 + Math.sin(t * 2) * 2, R: [100, -60], hR: 'open', L: CLASP, hL: 'open', seed: 2 });
const POSE_AN = t => ({ mouth: 'smile', brows: 'up', look: [-.3, 0], tilt: -4 + Math.sin(t * 2 + 1) * 2, L: [100, -60], hL: 'open', R: CLASP, hR: 'open', seed: 1 });

// ================= S1 split: Sneha (gold, "Khareeda 💸") | Anjali (lilac, "Rent pe 😌") — "Kaun BETTER lagi? 👇" =================
addScene(0, 'c3', {
  svg: splitPanel(-1, 's1L', `<rect width="${W}" height="${H}" fill="#F7E4C8"/>` + rosettes('s1rL', 540, 860, .16, '#E8C25E') + stand('s1s', SN.gold, 540, feet(.8), .8)) +
    splitPanel(1, 's1R', `<rect width="${W}" height="${H}" fill="#EEE2F8"/>` + rosettes('s1rR', 540, 860, .16, '#C9A6E4') + stand('s1a', AN.lilac, 540, feet(.8), .8)) +
    splitLineSVG('s1ln') + sparks([[120, 640], [420, 600], [660, 600], [960, 640]], '0.3'),
  html: `<div class="title" style="top:430px;font-size:72px" data-t="-1">Kaun <span class="g">BETTER</span> lagi? 👇</div>` +
    TAG(270, 1250, '0.6', 'Khareeda 💸', 38) + TAG(810, 1250, 'c2', 'Rent pe 😌', 38),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1320,
  upd(t) { life('s1s', t, POSE_SN(t)); life('s1a', t, POSE_AN(t)); }
});

// ================= S2 both friends, home looks — "End tak dekho, phir batao 👀" =================
addScene('c3', 'c5', {
  svg: homeBG('s2h') + bust('s2s', SN.home, 330, FLOOR + 210, 1.0) + bust('s2a', AN.home, 760, FLOOR + 210, 1.0),
  html: LBL('c4', 'End tak <span class="hl">dekho</span>, phir batao 👀') + LBL('c3', 'Photos mein <span class="hl">kaun better</span>? 🤔', 'c4-0.05'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1420,
  upd(t) {
    life('s2s', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [.6, 0], tilt: 5, L: [9, -14], R: CLASP, hR: 'open', seed: 2 });
    life('s2a', t, { pivot: 0, mouth: t > T('c4') ? talkMouth(t, true) : 'grin', brows: 'up', wink: t > T('c4') + 1, look: [0, 0], tilt: -5, R: [150, -150], hR: 'point', L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S3 invite card "Cousin ki Sangeet 💃"; the two friends hug — "Shopping shuru 🛍️" =================
addScene('c5', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFE0"/>` + rosettes('s3r', 540, 820, .16, '#F2A0BD') + stand('s3s', SN.home, 420, feet(.78), .78) + stand('s3a', AN.home, 660, feet(.78), .78) +
    `<g transform="translate(540,480)"><g data-t="c5" data-k="pop"><g transform="scale(.36)">${inviteCardSVG()}</g></g></g>` +
    [[230, 900, '#D9577A', '👗'], [850, 900, '#7A4FA0', '✨']].map(([x, y, c, l], i) => `<g transform="translate(${x},${y})"><g data-t="c6+${(i * .2).toFixed(2)}" data-k="pop">${shopBagSVG(c, l, .7)}</g></g>`).join(''),
  html: LBL('c5', 'Cousin ki <span class="hl">Sangeet</span> 💃', 'c6-0.05') + LBL('c6', 'Shopping <span class="hl">shuru</span> 🛍️'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1320,
  upd(t) {
    tf($('s3r'), 540, 820, 1, t * 6); const hug = t > T('c6');
    life('s3s', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: hug ? 8 : 0, R: hug ? CLASP : [150, -150], hR: 'open', L: hug ? [100, -60] : [9, -14], hL: 'open', seed: 2 });
    life('s3a', t, { mouth: 'grin', brows: 'up', closed: hug, look: [-.8, 0], tilt: hug ? -8 : 0, L: hug ? CLASP : [150, -150], hL: 'open', R: hug ? [100, -60] : [9, -14], hR: 'open', seed: 1 });
  }
});

// ================= S4 boutique: Sneha at the counter; the gold lehenga; a LONG bill rolls out 🧾 (no numbers) =================
addScene('c7', 'c9', {
  svg: boutiqueBG('s4') + stand('s4d', BOUTIQUE_DIDI, 760, feet(.78), .78) + `<rect x="560" y="${FLOOR - 120}" width="520" height="160" rx="10" fill="#FFFDF8" stroke="${OL}" stroke-width="${OW}"/><path d="M560,${FLOOR - 92} H1080" stroke="#E2D8CC" stroke-width="6"/>` +
    `<g transform="translate(560,600)">${lehengaHangerSVG('s4l', GOLD_LEH, .9)}</g>` + stand('s4s', SN.home, 290, feet(.8), .8) +
    `<g transform="translate(860,${FLOOR - 140})">${receiptSVG('s4b', ['', '', '', '', '', ''], '', 900, 260)}</g>`,
  html: LBL('c7', 'Seedha <span class="hl">boutique</span> 👜', 'c8-0.05') + LBL('c8', '<span class="hl">BAHUT</span> mehenga 💸🧾'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    receiptUnroll('s4b', P(t, T('c8'), 1.2, E.out) * .5, 900);
    life('s4d', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], R: [100, -60], hR: 'open', L: CLASP, hL: 'open', seed: 5 });
    life('s4s', t, { mouth: t > T('c8') ? 'grin' : 'smile', brows: 'up', look: [.8, -.2], tilt: 4, R: t > T('c8') ? [150, -150] : [100, -60], hR: 'point', L: [9, -14], seed: 2 });
  }
});

// ================= S5 home: Anjali opens her wallet — a moth flies out 😅 — "Mera budget? Alag 😅" =================
addScene('c9', 'c11', {
  svg: homeBG('s5h') + bust('s5a', AN.home, 540, FLOOR + 190, 1.1) + `<g transform="translate(540,1230)"><g id="s5w">${walletSVG('s5wl')}</g></g>`,
  html: LBL('c9', 'Mera <span class="hl">budget</span>? 👛', 'c10-0.05') + LBL('c10', 'Bilkul <span class="hl">ALAG</span> 😅'),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1420,
  upd(t) {
    walletMoth('s5wl', t, T('c9') + .4);
    life('s5a', t, { pivot: 0, mouth: t > T('c10') ? 'worry' : 'o', brows: 'worry', look: [0, .5], tilt: t > T('c10') ? 6 : 0, L: CLASP, R: CLASP, hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S6 the app ("? ? ?"): 🎉 Sangeet → lilac lehenga → Booked ✓ — "Rent ✓ 💜" =================
addScene('c11', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#EEE2F8"/>` + rosettes('s6r', 540, 900, .14, '#C9A6E4') + `<g transform="translate(540,900) scale(.86)">${phoneSVG('s6ph', 0, 0, 560, 1000, arPickScreen('s6a', { mystery: true, chips: ['🎉 Sangeet', 'Lehenga', 'Size'], pick: 1, looks: PICK_LOOKS }))}</g>`,
  html: LBL('c11', 'Ek <span class="hl">app</span> pe… 📲', 'c12-0.05') + LBL('c12', '<span class="hl">Lilac</span> lehenga · Rent ✓ 💜'),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  upd(t) {
    tf($('s6r'), 540, 900, 1, t * 6);
    chipOnAR('s6a', 0, P(t, T('c11') + .2, .15)); [0, 1, 2, 3].forEach(i => op($(`s6a-r${i}`), P(t, T('c11') + .6, .2)));
    op($('s6a-sel'), P(t, T('c12') + .3, .2)); op($('s6a-bk'), P(t, T('c12') + 1.2, .25));
  }
});

// ================= S7 sangeet stage, purple-pink lights: both walk in together, equally lovely · guests 😍 =================
addScene('c13', 'c14', {
  svg: discoStageBG('s7') + `<g id="s7sw">${stand('s7s', SN.gold, 0, 0, .78)}</g><g id="s7aw">${stand('s7a', AN.lilac, 0, 0, .78)}</g>` + guestsRowSVG(1560, 7) +
    [[200, 1500], [540, 1480], [880, 1500]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="c13+${(.5 + i * .2).toFixed(2)}" data-k="pop"><text font-size="70" text-anchor="middle">😍</text></g></g>`).join(''),
  html: LBL('c13', 'Saath <span class="hl">ENTRY</span> 💃💃'),
  noWm: true, cam: [1, 1.05], fy: 820, capY: 1250,
  upd(t) {
    discoUpd('s7', t); const w = P(t, T('c13'), 1.0, E.out), b = w < 1 ? Math.abs(Math.sin(t * 9)) * 8 : 0;
    tf($('s7sw'), lerp(-150, 360, w), feet(.78) - b, 1); tf($('s7aw'), lerp(1230, 720, w), feet(.78) - b, 1);
    life('s7s', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [150, -40], hR: 'open', L: CLASP, hL: 'open', seed: 2 });
    life('s7a', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], L: [150, -40], hL: 'open', R: CLASP, hR: 'open', seed: 1 });
  }
});

// ================= S8 freeze, split again — "Aap batao: LEFT ya RIGHT? 👇" — 3-2-1 countdown in the silent beat =================
addScene('c14', 'c16', {
  svg: splitPanel(-1, 's8L', sangeetStageBG('s8a') + stand('s8s', SN.gold, 540, feet(.8), .8)) + splitPanel(1, 's8R', sangeetStageBG('s8b') + stand('s8n', AN.lilac, 540, feet(.8), .8)) +
    splitLineSVG('s8ln') + `<g transform="translate(540,1000)"><g data-t="c15+0.8" data-k="pop">${countdownRingSVG('s8cd', 100)}</g></g>`,
  html: LBL('c14', 'Aap batao: <span class="hl">LEFT</span> ya <span class="hl">RIGHT</span>? 👇', '', 320, 42) +
    `<div class="title" style="top:470px;font-size:76px" data-t="c15">⬅️ LEFT · RIGHT ➡️</div>`,
  noWm: true, cam: [1, 1.0], fy: 860, capY: 1420,
  upd(t) {
    life('s8s', t, Object.assign(POSE_SN(0), { tilt: 4 })); life('s8n', t, Object.assign(POSE_AN(0), { tilt: -4 }));
    countdownRing('s8cd', t, T('c16') - 3.05, 3, 100);
  }
});

// ================= S9 Mehul's laptop: album layout, empty COVER PHOTO; cursor hovers… clicks Anjali → "COVER PHOTO ✓" ✨ =================
addScene('c16', 'c21', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE6DA"/>` + `<rect y="${FLOOR - 60}" width="${W}" height="${H}" fill="#B07E4C"/>` + bust('s9m', MEHUL_P, 540, 900, .8) +
    `<g transform="translate(540,1300) scale(1.0)">${laptopFrontSVG('s9lp', albumLayoutScreen('s9al', PHOTOS('s9p'), 1))}</g>` + sparks([[150, 760], [930, 760], [110, 1150], [970, 1150]], 'c20+0.3'),
  html: LBL('c16', 'Album <span class="hl">FINAL</span> 📸', 'c18-0.05') + LBL('c18', 'COVER PHOTO <span class="hl">kiski</span>? 🤔', 'c20-0.05') + LBL('c20', '<span class="hl">MERI!</span> ✨💜', '', 320, 54),
  noWm: true, cam: [1, 1.05], fy: 1000, capY: 1380,
  upd(t) {
    // cursor (screen coords: thumbs at (215,-95 / 65 / 225) scaled .5, slot at (-130,20))
    const hov = t < T('c19') ? Math.sin((t - T('c16')) * 3) : 0;
    let cx = 215 + hov * 20, cy = lerp(-95, 65, (hov + 1) / 2);
    if (t > T('c19')) { cx = 215; cy = 65; }
    const fly = P(t, T('c20'), .5, E.io); if (t > T('c20')) { cx = lerp(215, -130, fly); cy = lerp(65, 20, fly); }
    tf($('s9al-cur'), cx, cy, 1);
    tf($('s9al-p1'), 0, 0, t > T('c19') + .6 && t < T('c19') + .9 ? .9 : 1);
    op($('s9al-cov'), P(t, T('c20') + .4, .25)); op($('s9al-slot'), 1 - P(t, T('c20') + .4, .25)); op($('s9al-tick'), P(t, T('c20') + .7, .2));
    life('s9m', t, { pivot: 0, mouth: t > T('c20') + .4 ? 'grin' : 'flat', brows: t > T('c18') ? 'sure' : 'norm', look: [0, .6], L: [100, -60], R: [100, -60], hL: 'open', hR: 'open', seed: 4 });
  }
});

// ================= S10 Sneha over his shoulder, shocked — "Itna mehenga… aur album mein TU?! 😭" · Anjali laughs and hugs her =================
addScene('c21', 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="#EFE6DA"/>` + `<rect y="${FLOOR - 60}" width="${W}" height="${H}" fill="#B07E4C"/>` + bust('s10s', SN.home, 260, 1010, .82) + bust('s10m', MEHUL_P, 560, 980, .72) +
    `<g id="s10aw">${bust('s10a', AN.home, 0, 0, .82)}</g>` + `<g transform="translate(560,1330) scale(.82)">${laptopFrontSVG('s10lp', albumLayoutScreen('s10al', PHOTOS('s10p'), 1))}</g>`,
  html: BUB(500, 400, 'c22', 'Itna <b>mehenga</b>… aur album mein <b>TU?!</b> 😭', 38),
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1420,
  init() { op($('s10al-cov'), 1); op($('s10al-slot'), 0); op($('s10al-tick'), 1); tf($('s10al-cur'), -60, 80, 1); },
  upd(t) {
    const shock = t > T('c21') + .3;
    life('s10s', t, { pivot: 0, mouth: t > T('c22') && t < T('c24') - .2 ? talkMouth(t, true) : (shock ? 'shock' : 'o'), brows: 'worry', look: [.6, .5], tilt: shock ? 8 : 0, L: shock ? [150, -150] : [9, -14], R: shock ? [150, -150] : [9, -14], hL: 'open', hR: 'open', seed: 2 });
    life('s10m', t, { pivot: 0, mouth: 'smile', brows: 'up', look: [-.6, 0], L: [9, -14], R: [9, -14], seed: 4 });
    const hug = P(t, T('c23') + .2, .6, E.out); tf($('s10aw'), lerp(860, 420, hug), 1010, 1);
    life('s10a', t, { pivot: 0, mouth: 'grin', brows: 'up', closed: t > T('c23') + .5, look: [-.8, 0], tilt: -8 * hug, L: hug > .5 ? CLASP : [9, -14], R: hug > .5 ? [100, -60] : [9, -14], hL: 'open', hR: 'open', seed: 1 });
  }
});

// ================= S11 "Mehenga ≠ Better · SAHI = Better 😎" =================
addScene('c24', 'c26', {
  svg: `<rect width="${W}" height="${H}" fill="#EEE2F8"/>` + rosettes('s11r', 540, 900, .2, '#C9A6E4') + bust('s11s', SN.gold, 330, FLOOR + 230, .95) + bust('s11a', AN.lilac, 750, FLOOR + 230, .95),
  html: `<div class="title" style="top:480px;font-size:84px" data-t="c24">Mehenga ≠ <span class="g">Better</span></div>` + `<div class="title" style="top:620px;font-size:92px" data-t="c25"><span class="g">SAHI</span> = Better 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1420,
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11s', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.6, 0], tilt: 6, L: [9, -14], R: CLASP, hR: 'open', seed: 2 });
    life('s11a', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [-.6, 0], tilt: -6, R: [9, -14], L: CLASP, hL: 'open', seed: 1 });
  }
});

// ================= S12 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c26', 'c27', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s12ph', 0, 0, 560, 1000, arPickScreen('s12a', { mystery: true, chips: ['🎉 Sangeet', 'Lehenga', 'Size'], pick: 1, looks: PICK_LOOKS }))}</g>` + sparks([[220, 600], [880, 580], [220, 1230], [880, 1250]], 'c26+0.9') + flash('s12fl'),
  html: LBL('c26', 'Woh <span class="hl">app</span>? 🤔', 'c26+0.9') + `<div class="title" style="top:320px;font-size:88px" data-t="c26+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1420,
  init() { chipOnAR('s12a', 0, 1); [0, 1, 2, 3].forEach(i => op($(`s12a-r${i}`), 1)); op($('s12a-sel'), 1); op($('s12a-bk'), 1); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c26') + .9, .3));
    const f = t - T('c26') - .9; op($('s12fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S13 end card: Anjali and Sneha, arms round each other (full body); comment box types LOOK; logo =================
addScene('c27', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#EEE2F8"/>` + rosettes('s13r', 540, 900, .16, '#C9A6E4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s13s', SN.gold, 390, feet(.78), .78) + stand('s13a', AN.lilac, 690, feet(.78), .78) +
    sparks([[130, 700], [950, 700]], 'c27+0.2') + `<g transform="translate(540,450)"><g data-t="c27+0.4" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c27', 'Aisa <span class="hl">look</span> chahiye? 💜', 'c28-0.05', 300) + LBL('c28', 'Comment <span class="hl">LOOK</span> 👇', '', 300) +
    `<img id="s13wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1350,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s13r'), 540, 900, 1, t * 6);
    life('s13s', t, { mouth: 'grin', brows: 'up', look: [.2, 0], tilt: 5, R: CLASP, hR: 'open', L: WAVE(t, T('c27')), hL: 'open', seed: 2 });
    life('s13a', t, { mouth: 'grin', brows: 'up', look: [-.2, 0], tilt: -5, wink: t > T('c28'), L: CLASP, hL: 'open', R: WAVE(t, T('c27') + .3), hR: 'open', seed: 1 });
    commentType('s13cb', t, T('c28') + .1, 'LOOK', 700, 7);
  }
});
