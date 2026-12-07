// ===== Papa: "Itna mehenga kyun liya?" 1 saal baad jawab (Nirali narrates; the Paisa Wasool Meter fills booking by
// booking while Papa reacts behind his newspaper; female voice) =====
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at, col = C.gold) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, col)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const tag = (x, y, at, txt, w = 260, out = '') => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text></g></g>`;
const say = (x, y, at, txt, fs = 72, col = '#fff') => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="8" paint-order="stroke" stroke-linejoin="round">${txt}</text></g></g>`;
const RED_L = { c: '#C0262D', d: '#8E1B20', b: C.gold, pattern: 'border', pc: '#E8C25E', dupatta: '#F8D36A' };
const PAPA_NS = dress(PAPA_N, { glasses: false });   // Papa whose specs are a separate prop (to take them off)

// ================= S1 flashback (full colour): Papa on the sofa with his calculator — "Itna mehenga?!" =================
addScene(0, 'c4', {
  svg: room('s1', { noWindow: false, winX: 860 }) + sofaBackSVG(660, FLOOR + 110, 560) + bust('s1p', PAPA_N, 660, FLOOR + 110, .85) + sofaFrontSVG(660, FLOOR + 110, 560) +
    `<g id="s1calc">${calculatorSVG('s1c', '0')}</g>` + stand('s1n', NIRALI_P.lehenga, 210, feet(.74), .74) + `<g id="s1bag">${bagSVG()}</g>` +
    `<g id="s1fb">${flashbackFrameSVG()}</g>`,
  html: pillH(540, 300, 'c1', 'Pichhle saal… 📅', '', 'c3-0.05') +
    bub(700, 590, 460, 'c2', 'c3+0.6', '"ITNA MEHENGA?! <span class="hl">Ek din</span> ke liye?!" 😤', 38) +
    `<div class="title" style="top:400px;font-size:62px" data-t="c3">Papa ka sawaal…<br><span class="g">1 SAAL</span> baad jawab 😎</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1330,
  upd(t) {
    const P_ = life('s1p', t, { speak: t > T('c2') && t < T('c3'), mouth: t > T('c2') && t < T('c3') ? 'talk' : 'flat', brows: t > T('c2') ? 'up' : 'angry', look: [-.6, 0], L: [9, -14], R: [150, -70], hR: 'open', pivot: 0, seed: 3 });
    const c = toScene('s1p', P_.hr); tf($('s1calc'), c[0] + 10, c[1] - 40, .28, -8);
    $('s1c-scr').textContent = t > T('c1') + .8 ? '😱' : '0';
    const N = life('s1n', t, { mouth: t > T('c2') ? 'worry' : 'smile', brows: t > T('c2') ? 'worry' : 'up', look: [.7, 0], L: [9, -14], R: [40, -20], hR: 'fist', seed: 2 });
    const b = toScene('s1n', N.hr); tf($('s1bag'), b[0] + 10, b[1] + 50, .32);
    op($('s1fb'), 1 - P(t, T('c3'), .5, E.io));
  }
});

// ================= S2 worn once, into the almari; Papa walks past every day: "Paisa barbaad…" =================
const alm2 = almirahSVG('a2', 760, FLOOR + 62, 1.15).replace('<g id="a2-inside"></g>', `<g id="a2-inside"><g transform="translate(-10,-300)">${lehengaHangerSVG('s2l', RED_L, .78)}</g></g>`);
addScene('c4', 'c7', {
  svg: room('s2', { noWindow: false, winX: 80 }) + alm2 + stand('s2n', NIRALI_P.home, 230, feet(.76), .76) + `<g id="s2pw">${stand('s2p', PAPA_N, 0, feet(.78), .78)}</g>`,
  html: pillH(540, 300, 'c4', 'Sirf <span class="hl">1 baar</span> pehna ✓', 'gold', 'c5-0.05') + pillH(540, 300, 'c5', 'Aur Papa… <span class="hl">roz</span> 🙄', 'maroon') +
    bub(540, 470, 380, 'c6', '', '"Paisa <span class="hl">barbaad</span>…" 🙄', 40),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('a2-dL'), 0, 0, .13, 0, -150, 0, 1); tf($('a2-dR'), 0, 0, .13, 0, 150, 0, 1);
    // Papa crosses twice: left → right, then right → left (every day)
    let x = -200, bob = 0, face = 1;
    if (t < T('c6')) { const g = glide(t, T('c5'), 1.7, -200, 1280); x = g[0]; bob = g[1]; }
    else { const g = glide(t, T('c6'), 1.4, 1280, 560); x = g[0]; bob = g[1]; face = -1; }
    tf($('s2pw'), x, bob, 1);
    $('s2pw').setAttribute('transform', `translate(${x},${bob}) scale(${face},1)`);
    life('s2p', t, { speak: t > T('c6'), mouth: t > T('c6') ? 'talk' : 'flat', brows: 'angry', look: [.6, 0], L: [9, -14], R: [9, -14], seed: 3 });
    life('s2n', t, { speak: t < T('c5'), mouth: t > T('c5') ? 'worry' : 'talk', brows: t > T('c5') ? 'worry' : 'up', look: t > T('c5') ? [.7, 0] : [0, 0], L: [9, -14], R: t < T('c5') ? [150, -60] : [9, -14], hR: 'point', seed: 2 });
  }
});

// ================= S3 listed on Anokhi Reet: Photo → Rent → Ready =================
const stepsScreen = arHeader(-430) + `<g transform="translate(0,-40)">${appStepsSVG([['📸', 'Photo'], ['🏷️', 'Rent'], ['✅', 'Ready']], ['c7+0.4', 'c7+1.1', 'c7+1.8'], 440)}</g>` +
  `<g transform="translate(0,-330)"><g transform="scale(.45)">${lehengaHangerSVG('', RED_L)}</g></g>`;
addScene('c7', 'c8', {
  svg: room('s3', { noWindow: false, winX: 860 }) + rosettes('s3r', 760, 800, .12, C.goldTan) + stand('s3n', NIRALI_P.home, 270, feet(.78), .78) +
    `<g id="s3ph">${phoneBackSVG(.5)}</g>` + `<g transform="translate(760,820) scale(.6)"><g data-t="c7+0.1" data-k="pop">${phoneSVG('s3big', 0, 0, 560, 1000, stepsScreen)}</g></g>` + sparks([[560, 560], [990, 640]], 'c7+2'),
  html: pillH(540, 300, 'c7+0.2', 'Anokhi Reet pe <span class="hl">rent</span> pe daala ✅', 'gold'),
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s3r'), 760, 800, 1, t * 6);
    const K = life('s3n', t, { speak: true, mouth: 'talk', brows: 'up', look: [.6, -.2], L: [9, -14], R: [150, -80], hR: 'open', seed: 2 });
    const p = toScene('s3n', K.hr); tf($('s3ph'), p[0] + 10, p[1] - 30, 1, -8);
  }
});

// ================= S4 the Paisa Wasool Meter: bookings 1, 3, 6, 9 … then past the top into profit =================
const MX = 930, MY = 1190, MH = 600;
const LV = [[.12, 'c8', 'c9', 'Thoda 🙂'], [.35, 'c10', 'c11', '1/3 wapas'], [.68, 'c12', 'c13', 'Aadhe se zyada'], [1, 'c14', 'c15', '']];
addScene('c8', 'c18', {
  svg: room('s4', { noWindow: false, winX: 60 }) + sofaBackSVG(380, FLOOR + 110, 580) + bust('s4p', PAPA_NS, 380, FLOOR + 110, .88) + sofaFrontSVG(380, FLOOR + 110, 580) +
    `<g id="s4sp">${faceSpecsSVG()}</g>` + `<g id="s4np">${newspaperSVG(330, 230)}</g>` + `<g id="s4eyes" opacity="0"><text font-size="54">👀</text></g>` +
    `<g transform="translate(${MX},${MY})">${paisaMeterSVG('s4m', MH, 'Poora paisa 🎯')}</g>` +
    LV.slice(0, 3).map(([k, , at, txt]) => tag(MX - 165, MY - MH * k, at, txt, txt.length * 19 + 50, 'c14')).join('') +
    `<g id="s4cf">${confettiSVG('s4c', 40)}</g>` +
    say(400, 700, 'c15', 'PAISA WASOOL ✅', 76, C.gold) ,
  html: pillH(400, 300, 'c8', '🔔 Booking <span class="hl">1</span> ✓', '', 'c10-0.05') + pillH(400, 300, 'c10', '🔔 Booking <span class="hl">3</span> ✓', '', 'c12-0.05') +
    pillH(400, 300, 'c12', '🔔 Booking <span class="hl">6</span> ✓', '', 'c14-0.05') + pillH(400, 300, 'c14', '🔔 Booking <span class="hl">9</span> ✓', 'gold', 'c16-0.05') +
    pillH(420, 300, 'c16', 'Meter <span class="hl">ruka nahi</span>… 😮', 'maroon', 'c17-0.05') + pillH(420, 300, 'c17', 'Ab ye <span class="hl">PROFIT</span> hai 😎💰', 'gold'),
  cam: [1, 1.02], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    // the meter: each booking eases up to its level; past the top from c16
    let k = 0; for (const [lv, at] of LV) k = Math.max(k, lerp(0, lv, P(t, T(at) + .2, .8, E.io)) );
    if (t > T('c16')) k = 1 + P(t, T('c16') + .2, .6, E.io) * .2;
    meterSet('s4m', k, t, MH);
    confettiFall('s4c', t, T('c15'), 40);
    // Papa: behind the paper → peeks (👀) → lowers it → takes off his specs and wipes them → stunned
    const peek = t > T('c9') && t < T('c10'), low = t > T('c10'), wipe = t > T('c12') && t < T('c13') + .8, shock = t > T('c14');
    const P_ = life('s4p', t, { mouth: shock ? 'shock' : wipe ? 'o' : 'flat', brows: shock || wipe ? 'up' : peek ? 'sure' : 'norm', look: peek ? [.8, -.2] : [.8, 0], L: low ? [9, -14] : [150, -110], R: wipe ? [110, -40] : low ? [9, -14] : [150, -110], hL: 'fist', hR: 'fist', pivot: 0, tilt: shock ? -4 : 0, seed: 3 });
    const eye = toScene('s4p', [0, -378]), sc = .88;
    const up = 1 - P(t, T('c9'), .3, E.io) * .5 - P(t, T('c10'), .4, E.io) * .5;     // 1 up, .5 peek, 0 down
    const ny = lerp(eye[1] + 300, eye[1] + 20, up) + (peek ? 120 - 120 : 0);
    tf($('s4np'), eye[0], up > .9 ? eye[1] + 20 : up > .4 ? eye[1] + 150 : lerp(eye[1] + 150, eye[1] + 330, P(t, T('c10'), .4, E.io)), 1, low ? 8 : 0);
    op($('s4eyes'), peek ? 1 : 0); tf($('s4eyes'), eye[0] + 110, eye[1] - 40);
    if (wipe) { const h = toScene('s4p', P_.hr); tf($('s4sp'), h[0] + Math.sin(t * 18) * 14, h[1] - 30, sc * .9, Math.sin(t * 18) * 10); }
    else tf($('s4sp'), eye[0], eye[1], sc);
  }
});

// ================= S5 question to the viewer =================
addScene('c18', 'c20', {
  svg: room('s5', { noWindow: false, winX: 860 }) + stand('s5n', NIRALI_P.home, 540, feet(.78), .78),
  html: pillH(540, 300, 'c18', 'Aapke ghar mein bhi? <span class="hl">"Paisa barbaad"</span> 👇', 'maroon') +
    bub(190, 560, 220, 'c18+0.6', '', 'Papa 😂') + bub(880, 640, 240, 'c18+1.0', '', 'Mummy 🙄') + bub(190, 780, 220, 'c18+1.4', '', 'Dadi 👵') + bub(880, 860, 200, 'c19-0.3', '', 'Sab 😭') +
    pillH(540, 1110, 'c19', 'Comment mein batao 👇', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { life('s5n', t, { speak: true, mouth: 'talk', brows: 'up', look: [0, 0], L: [120, -60], hL: 'open', R: [120, -60], hR: 'open', seed: 2 }); }
});

// ================= S6 Papa looks at the meter… goes in… comes back with his sherwani =================
addScene('c20', 'c24', {
  svg: room('s6', { noWindow: false, winX: 300 }) + roomDoorSVG('s6d', 20, FLOOR + 10, 200, 580) + `<g transform="translate(965,1200) scale(.72)">${paisaMeterSVG('s6m', 600, '')}</g>` +
    stand('s6n', NIRALI_P.home, 640, feet(.68), .68) + stand('s6mm', MUMMY_N, 800, feet(.68), .68) +
    `<g id="s6pw">${stand('s6p', PAPA_N, 0, feet(.7), .7)}</g>` + `<g id="s6sh" opacity="0">${sherwaniHangerSVG('s6s', '#E8D3A5', '#C9AE6A', .55)}</g>` +
    `<g transform="translate(720,560)"><g data-t="c21+0.4" data-k="pop" data-out="c22+0.4"><text text-anchor="middle" font-size="80">🤔</text></g></g>`,
  html: pillH(480, 300, 'c20', 'Papa ne <span class="hl">meter</span> dekha… 😶', '', 'c21-0.05') + pillH(480, 300, 'c21', '<span class="hl">Chup chaap</span> andar… 🚪', 'maroon', 'c23+0.9') +
    bub(400, 560, 380, 'c23', '', '"Ye bhi <span class="hl">daal de</span>…" 😶', 38) +
    pillH(480, 300, 'c23+0.9', 'Papa convinced ✅ · Sherwani listed ✅ 😂', 'gold'),
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    meterSet('s6m', 1.2, t, 600);
    // stare → walk to the door and out → come back with the sherwani
    let x = 400, bob = 0, o = 1, face = 1;
    if (t > T('c21')) { const g = glide(t, T('c21'), 1.0, 400, 110); x = g[0]; bob = g[1]; face = -1; o = 1 - P(t, T('c21') + .9, .3); }
    if (t > T('c22')) { const g = glide(t, T('c22'), 1.0, 110, 400); x = g[0]; bob = g[1]; face = 1; o = P(t, T('c22'), .25); }
    $('s6pw').setAttribute('transform', `translate(${x},${bob}) scale(${face},1)`); op($('s6pw'), o);
    doorOpen('s6d', P(t, T('c21') + .6, .3) - P(t, T('c22') + .6, .3));
    const back = t > T('c22');
    const Pp = life('s6p', t, { speak: t > T('c23'), mouth: t > T('c23') ? 'talk' : 'flat', brows: t > T('c23') ? 'sure' : 'up', look: [.8, 0], L: [9, -14], R: back ? [150, -90] : [9, -14], hR: 'fist', seed: 3 });
    op($('s6sh'), back ? o : 0); if (back) tf($('s6sh'), x + 80 * face, FLOOR - 330 + bob);
    const lookEach = t > T('c21') && t < T('c22') + .4, lol = t > T('c23') + .2;
    life('s6n', t, { mouth: lol ? 'grin' : lookEach ? 'flat' : 'o', brows: 'up', look: lookEach ? [.8, 0] : [-.8, 0], L: lol ? CLASP : [9, -14], R: lol ? CLASP : [9, -14], seed: 2 });
    life('s6mm', t, { mouth: lol ? 'grin' : lookEach ? 'flat' : 'o', brows: 'up', look: lookEach ? [-.8, 0] : [-.8, 0], L: lol ? [120, -110] : [9, -14], hL: 'open', R: lol ? [120, -110] : [9, -14], hR: 'open', y: lol ? -Math.abs(Math.sin(t * 10)) * 8 : 0, seed: 7 });
  }
});

// ================= S7 CTA: Apne outfits ka paisa wasool karo — Comment RENT =================
addScene('c24', 'c25e+0.3', {
  svg: room('s7', { noWindow: false, winX: 860 }) + rosettes('s7r', 540, 760, .12, C.goldTan) + stand('s7n', NIRALI_P.home, 220, feet(.68), .68) + stand('s7p', PAPA_N, 540, feet(.7), .7) + stand('s7m', MUMMY_N, 860, feet(.68), .68) +
    `<g transform="translate(540,470)"><g data-t="c25" data-k="pop">${commentBoxSVG('s7c', 720)}</g></g>`,
  html: pillH(540, 300, 'c24', 'Apne outfits ka <span class="hl">paisa wasool</span> karo 💰', 'maroon', 'c25-0.1') + pillH(540, 300, 'c25', 'Comment karo <span class="hl">RENT</span> 👇', 'gold'),
  cam: [1, 1.03], fy: 860, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s7r'), 540, 760, 1, t * 6);
    life('s7n', t, { speak: true, mouth: 'grin', brows: 'up', look: [.4, 0], L: [9, -14], R: [150, -60], hR: 'point', seed: 2 });
    life('s7p', t, { mouth: 'smile', brows: 'sure', L: CLASP, R: CLASP, seed: 3 });
    life('s7m', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], L: [9, -14], R: [9, -14], seed: 7 });
    commentType('s7c', t, T('c25') + .3, 'RENT', 720, 8);
  }
});

// ================= follow card =================
addScene('c25e+0.3', 9999, {
  svg: room('s8', { noWindow: false, winX: 860 }) + rosettes('s8r', 540, 780, .1, '#D9B98A') + stand('s8n', NIRALI_P.home, 220, feet(.68), .68) + stand('s8p', PAPA_N, 540, feet(.7), .7) + stand('s8m', MUMMY_N, 860, feet(.68), .68),
  html: `<div class="follow" style="left:540px;top:430px" data-t="c25e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) { tf($('s8r'), 540, 780, 1, t * 5); life('s8n', t, { mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP, seed: 2 }); life('s8p', t, { mouth: 'smile', brows: 'sure', L: CLASP, R: CLASP, seed: 3 }); life('s8m', t, { mouth: 'grin', brows: 'up', tilt: -4, L: CLASP, R: CLASP, seed: 7 }); }
});
