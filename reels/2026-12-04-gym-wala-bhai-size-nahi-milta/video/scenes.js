// ===== Gym wala bhai, size hi nahi milta (Vikram narrates; shopkeepers, the tailor, two gym friends; male voice) =====
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const tag = (x, y, at, txt, w = 260, fill = '#fff', col = C.text) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="${fill}" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${col}">${txt}</text></g></g>`;
// a standing character with extra drawing inside their own group (sways with them), in person coordinates
function standX(id, o, x, sc, extra) { const s = stand(id, o, x, feet(sc), sc), i = s.lastIndexOf('</g>', s.length - 5); return s.slice(0, i) + extra + s.slice(i); }
const sweat = `<path d="M96,-470 q-12,20 0,26 q12,-6 0,-26 Z M120,-420 q-9,15 0,20 q9,-5 0,-20 Z" fill="#8FD3F4" stroke="${OL}" stroke-width="3"/>`;
// an undersized cream sherwani pulled on, stuck at the shoulders (much narrower than his chest), with strain marks
const STUCK = `<path d="M-78,-262 L78,-262 L84,-60 Q0,-44 -84,-60 Z" fill="#E8D3A5" stroke="${OL}" stroke-width="${OW}" stroke-linejoin="round"/><path d="M0,-262 V-50" stroke="#C9AE6A" stroke-width="6"/>` +
  [0, 1, 2, 3].map(i => `<circle cx="10" cy="${-230 + i * 44}" r="7" fill="${C.gold}" stroke="${OL}" stroke-width="2.5"/>`).join('') +
  `<path d="M-26,-262 L0,-236 L26,-262" fill="none" stroke="#C9AE6A" stroke-width="7"/>` +
  [-1, 1].map(k => `<path d="M${k * 92},-276 l${k * 18},-12 M${k * 98},-250 l${k * 22},0 M${k * 92},-226 l${k * 18},12" stroke="#D9363E" stroke-width="6" stroke-linecap="round"/>`).join('');
const SHER = [['#E8D3A5', '#C9AE6A'], ['#2F4F7A', '#22395A'], ['#F2E2C4', '#C9A24A'], ['#5A7A3A', '#43602A'], ['#E8D3A5', '#C9AE6A'], ['#7A4FA0', '#5D3A7E']];
const shopS = id => wallSVG('#F3E3CC', '#EAD3B4') + rackSVG(id + 'r', 540, 560, SHER.map(([c, d]) => ({ k: 's', c, d })), 920) + floorSVG('#A47648');
const label = (txt, at) => `<g transform="translate(200,440)"><g data-t="${at}" data-k="pop"><rect x="-130" y="-38" width="260" height="76" rx="14" fill="${C.red}" stroke="${OL}" stroke-width="${OW}"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#FFF2DF" letter-spacing="2">${txt}</text></g></g>`;
const shake = t => Math.sin(t * 9) * 7;

// ================= S1 hook: tiny sherwani held up — SIZE HI NAHI HAI?! — tag your gym friend =================
addScene(0, 'c6', {
  svg: shopS('s1') + stand('s1v', VIKRAM.gym, 380, feet(.8), .8) + stand('s1d', DUKAANDAR_V, 820, feet(.72), .72) +
    `<g id="s1tiny">${sherwaniHangerSVG('s1th', '#E8D3A5', '#C9AE6A', .5)}</g>`,
  html: pillH(540, 300, 'c1', 'Shaadi ke liye <span class="hl">SHERWANI</span> 🤵', 'gold', 'c3-0.1') + pillH(540, 300, 'c3', 'SIZE HI <span class="hl">NAHI</span> HAI?! 😩', 'maroon', 'c5-0.1') +
    pillH(540, 300, 'c5', 'Gym wale dost ko <span class="hl">TAG</span> karoge 💪', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330,
  upd(t) {
    const V = life('s1v', t, { mouth: t > T('c3') ? 'o' : 'flat', brows: t > T('c3') ? 'worry' : 'up', look: [.3, 0], L: [60, -150], hL: 'fist', R: [60, -150], hR: 'fist', seed: 3 });
    const p = toScene('s1v', V.hl), q = toScene('s1v', V.hr); tf($('s1tiny'), (p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 40);
    const no = t > T('c2') && t < T('c5');
    life('s1d', t, { speak: t > T('c3') && t < T('c4'), mouth: 'flat', brows: 'worry', look: [-.6 + (no ? Math.sin(t * 9) * .4 : 0), 0], tilt: no ? shake(t) : 0, L: [9, -14], R: no ? [120, -110] : [9, -14], hR: 'open', seed: 5 });
  }
});

// ================= S2 Dukaan 1: stuck at the shoulders =================
addScene('c6', 'c8', {
  svg: shopS('s2') + label('DUKAAN 1', 'c6') + standX('s2v', VIKRAM.gym, 400, .8, STUCK + sweat) + stand('s2d', DUKAANDAR_V, 830, feet(.72), .72) +
    tag(760, 450, 'c7', 'Shoulder mein fit nahi ❌', 440),
  noWm: true, cam: [1, 1.05], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    life('s2v', t, { mouth: 'o', brows: 'worry', look: [.3, -.2], L: [120, -170], hL: 'fist', R: [120, -170], hR: 'fist', tilt: Math.sin(t * 6) * 4, sway: 3, seed: 3 });
    life('s2d', t, { mouth: 'flat', brows: 'worry', look: [-.6, 0], tilt: shake(t), L: CLASP, R: CLASP, seed: 5 });
  }
});

// ================= S3 Dukaan 2: buttons pop =================
addScene('c8', 'c10', {
  svg: shopS('s3') + label('DUKAAN 2', 'c8') + standX('s3v', VIKRAM.tight, 400, .8, sweat) + stand('s3d', BHAVESH_D, 830, feet(.72), .72) +
    [0, 1, 2, 3].map(i => `<circle id="s3b${i}" r="9" fill="${C.gold}" stroke="${OL}" stroke-width="3" opacity="0"/>`).join('') +
    `<g transform="translate(610,680)"><g data-t="c9+0.2" data-k="pop" data-out="c9+1.2">${burstSVG('POP!', '#F7D23A', 80, 40)}</g></g>` + tag(800, 460, 'c9+0.4', 'Bahut tight ❌', 300),
  noWm: true, cam: [1, 1.05], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    life('s3v', t, { mouth: t > T('c9') ? 'o' : 'flat', brows: 'worry', look: [.2, .3], L: [40, -30], R: [40, -30], seed: 3 });
    life('s3d', t, { speak: t > T('c9'), mouth: 'flat', brows: 'worry', look: [-.6, 0], L: [9, -14], R: [120, -110], hR: 'open', seed: 4 });
    for (let i = 0; i < 4; i++) {
      const k = P(t, T('c9') + .2 + i * .1, .7), b = toScene('s3v', [0, -215 + i * 46]), dir = i % 2 ? 1 : -1;
      op($(`s3b${i}`), k > 0 && k < 1 ? 1 : 0); tf($(`s3b${i}`), b[0] + dir * k * (180 + i * 40), b[1] - k * 160 + k * k * 360);
    }
  }
});

// ================= S4 the tailor: "Silwa lo… 3 hafte lagenge!" — wedding in 5 days =================
addScene('c10', 'c14', {
  svg: wallSVG('#E9E1D2', '#DCD2C0') + `<rect x="60" y="430" width="300" height="200" rx="12" fill="#F6EEE0" stroke="${OL}" stroke-width="4"/>` +
    [0, 1, 2].map(i => `<rect x="${80 + i * 92}" y="${460 + (i % 2) * 20}" width="80" height="140" rx="8" fill="${['#C0262D', '#2F7F7A', '#E0A33A'][i]}" stroke="${OL}" stroke-width="3"/>`).join('') + floorSVG('#9A6E44') +
    stand('s4d', DARZI_V, 290, feet(.72), .72) + stand('s4v', VIKRAM.gym, 790, feet(.8), .8) +
    `<g transform="translate(540,640) scale(.7)"><g data-t="c12" data-k="pop">${calendarSVG('s4cal', 'SHAADI', '5')}</g></g>` + tag(540, 790, 'c13', '5 din baad 😰', 300, C.red, '#fff'),
  html: bub(540, 330, 760, 'c11', '', '"Silwa lo… <span class="hl">3 hafte</span> lagenge!" 🧵', 40),
  noWm: true, cam: [1, 1.04], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    life('s4d', t, { speak: t > T('c10') && t < T('c12'), mouth: 'talk', brows: 'sure', look: [.6, 0], L: [9, -14], R: [150, -60], hR: 'open', seed: 6 });
    life('s4v', t, { mouth: t > T('c13') ? 'o' : 'flat', brows: t > T('c12') ? 'worry' : 'up', look: [-.6, 0], L: t > T('c13') ? [120, -170] : [9, -14], hL: 'open', R: t > T('c13') ? [120, -170] : [9, -14], hR: 'open', seed: 3 });
  }
});

// ================= S5 question to the viewer =================
addScene('c14', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFE3"/>` + rosettes('s5r', 540, 760, .12, C.goldTan) + stand('s5v', VIKRAM.gym, 540, feet(.8), .8),
  html: pillH(540, 300, 'c14', 'Aapko bhi kabhi <span class="hl">SIZE</span> nahi mila? 👀', 'maroon') +
    bub(190, 600, 300, 'c14+0.5', '', 'Haan bhai 😭') + bub(890, 700, 280, 'c14+1.0', '', 'Har baar! 🙈') + bub(190, 860, 320, 'c15', '', 'XXL problem 💪') +
    pillH(540, 1110, 'c15', 'Comment mein batao 👇', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { tf($('s5r'), 540, 760, 1, t * 6); life('s5v', t, { speak: true, mouth: 'talk', brows: 'up', look: [0, 0], L: [120, -60], hL: 'open', R: [120, -60], hR: 'open', seed: 3 }); }
});

// ================= S6 Asli TWIST! =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#8E1219"/>` + [...Array(16)].map((_, i) => `<path d="M540,820 L${540 + Math.cos(i / 16 * 6.283) * 1500},${820 + Math.sin(i / 16 * 6.283) * 1500} L${540 + Math.cos((i + .5) / 16 * 6.283) * 1500},${820 + Math.sin((i + .5) / 16 * 6.283) * 1500} Z" fill="#B3161F"/>`).join('') +
    `<g transform="translate(540,800)"><g data-t="c16" data-k="pop">${burstSVG('Asli TWIST! 🔥', '#F7D23A', 210, 64)}</g></g>`,
  noWm: true, capY: 1330, tin: .1, trans: 'fade', cam: [1, 1.08], fy: 800
});

// ================= S7 the app: size XXL, a maroon sherwani, a shop nearby =================
const appScreen = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#FBF6EE"/>` + arHeader(-430) +
  `<text x="-230" y="-330" font-family="Inter" font-weight="800" font-size="28" fill="#655C57">Size</text><g transform="translate(0,-270)">${sizeChips('s7z', ['M', 'L', 'XL', 'XXL'])}</g>` +
  `<g transform="translate(0,40)"><g data-t="c18" data-k="pop"><rect x="-230" y="-200" width="460" height="420" rx="22" fill="#fff" stroke="#E8D3A5" stroke-width="3"/><rect x="-210" y="-180" width="420" height="270" rx="16" fill="#F6E3CF"/>` +
  `<g transform="translate(0,-55)">${sherwaniHangerSVG('s7sh', '#7A1F2B', '#5C1520', .5)}</g>` +
  `<text x="-200" y="140" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">Maroon sherwani</text><text x="-200" y="182" font-family="Inter" font-weight="700" font-size="26" fill="#655C57">Size XXL ✓</text></g></g>` +
  `<g transform="translate(0,350)"><g data-t="c18+0.8" data-k="pop"><rect x="-200" y="-36" width="400" height="72" rx="36" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#fff">📍 Paas ki dukaan</text></g></g>`;
addScene('c17', 'c19', {
  svg: room('s7', { noWindow: false, winX: 860 }) + stand('s7v', VIKRAM.gym, 170, feet(.66), .66) +
    `<g transform="translate(620,800) scale(.86)"><g data-t="c17" data-k="pop">${phoneSVG('s7p', 0, 0, 560, 1000, appScreen)}</g></g>`,
  html: '',
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    chipOn('s7z', 'XXL', t > T('c17') + 1.2);
    life('s7v', t, { mouth: t > T('c18') ? 'grin' : 'flat', brows: 'up', look: [.8, 0], L: [9, -14], R: [120, -110], hR: 'point', seed: 3 });
  }
});

// ================= S8 trial room mirror: PERFECT FIT, SWAG! =================
const mirror8 = standMirrorSVG('s8m').replace('<g id="s8m-ref" opacity=".7"></g>', `<g id="s8m-ref" opacity=".7"><g transform="translate(0,-400) scale(-.5,.5)">${person('s8r', VIKRAM.sherwani)}</g></g>`);
addScene('c19', 'c21', {
  svg: trialRoomBG('s8') + stand('s8v', VIKRAM.sherwani, 330, feet(.8), .8) + `<g transform="translate(790,${FLOOR})">${mirror8}</g>` +
    tag(330, 420, 'c20', 'PERFECT FIT ✓', 360, C.emerald, '#fff') +
    `<g transform="translate(790,420)"><g data-t="c20+0.6" data-k="pop">${burstSVG('SWAG! 😎', '#F7D23A', 100, 44)}</g></g>` + sparks([[150, 640], [560, 620]], 'c20+0.2'),
  html: '',
  cam: [1, 1.05], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    const flex = t > T('c20');
    for (const id of ['s8v', 's8r']) life(id, t, { mouth: flex ? 'grin' : 'flat', brows: 'up', look: [.6, 0], L: flex ? [120, -170] : [9, -14], hL: 'fist', R: flex ? [120, -170] : [9, -14], hR: 'fist', seed: 3 });
  }
});

// ================= S9 the wedding: "Bhai, ye toh tere liye hi bani hai!" =================
addScene('c21', 'c23', {
  svg: archStageBG('s9') + stand('s9a', MUMMY_RP, 170, feet(.64), .64) + stand('s9b', SNEHA.wedding, 910, feet(.64), .64) + stand('s9v', VIKRAM.sherwani, 540, feet(.8), .8) +
    sparks([[330, 560], [760, 560]], 'c22'),
  html: bub(540, 360, 800, 'c22', '', '"Bhai, ye toh <span class="hl">tere liye hi</span> bani hai!" 😍', 40),
  cam: [1, 1.04], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    life('s9v', t, { mouth: 'grin', brows: 'up', look: [0, 0], L: [9, -14], R: t > T('c22') ? [150, -150] : [9, -14], hR: 'open', seed: 3 });
    life('s9a', t, { speak: t > T('c22'), mouth: 'grin', brows: 'up', look: [.7, 0], L: CLASP, R: CLASP, seed: 6 });
    life('s9b', t, { mouth: t > T('c22') ? 'o' : 'grin', brows: 'up', look: [-.7, 0], L: [9, -14], R: [120, -150], hR: 'open', seed: 4 });
  }
});

// ================= S10 he lists his old custom sherwani — bookings come in =================
addScene('c23', 'c26', {
  svg: room('s10', { noWindow: false, winX: 860 }) + stand('s10v', VIKRAM.gym, 200, feet(.66), .66) +
    `<g transform="translate(620,560)"><g data-t="c23" data-k="pop">${uiCard(600, 330)}<rect x="-270" y="-135" width="200" height="270" rx="16" fill="#F6E3CF"/><g transform="translate(-170,10)">${sherwaniHangerSVG('s10sh', '#22396B', '#182A50', .55)}</g>` +
    `<text x="-40" y="-60" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">Custom Sherwani</text><text x="-40" y="-14" font-family="Inter" font-weight="700" font-size="28" fill="#655C57">Size XXL</text>` +
    `<g transform="translate(70,60)"><g data-t="c24" data-k="pop"><rect x="-110" y="-28" width="220" height="56" rx="28" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff">Listed ✓</text></g></g></g></g>` +
    [0, 1, 2].map(i => `<g transform="translate(620,${820 + i * 130})"><g data-t="c25+${(i * .6).toFixed(1)}" data-k="pop">${notifSVG('Anokhi Reet', '🔔 Booking!', 560)}</g></g>`).join(''),
  html: '',
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { life('s10v', t, { mouth: t > T('c25') ? 'grin' : 'flat', brows: 'up', look: [.8, 0], L: [9, -14], R: [120, -110], hR: 'point', seed: 3 }); }
});

// ================= S11 the gym: friends cheer — "mere jaise gym wale bhai" =================
addScene('c26', 'c27', {
  svg: wallSVG('#D9DEE4', '#C9CFD6') + `<rect x="80" y="400" width="920" height="300" rx="10" fill="#E8EEF3" stroke="${OL}" stroke-width="4"/><text x="540" y="580" text-anchor="middle" font-family="Inter" font-weight="900" font-size="90" fill="#C9D3DC" letter-spacing="10">GYM</text>` +
    floorSVG('#4A4F58') + `<g transform="translate(540,${FLOOR - 30})">${dumbbellSVG(1)}</g>` +
    stand('s11a', GYM_D1, 230, feet(.74), .74) + stand('s11b', GYM_D2, 850, feet(.74), .74) + stand('s11v', VIKRAM.gym, 540, feet(.78), .78) +
    `<g transform="translate(230,470)"><g data-t="c26+0.2" data-k="pop">${bookedTagSVG()}</g></g><g transform="translate(850,470)"><g data-t="c26+0.5" data-k="pop">${bookedTagSVG()}</g></g>`,
  html: '',
  cam: [1, 1.04], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    for (const [id, s] of [['s11a', 1], ['s11b', 2], ['s11v', 3]]) life(id, t, { mouth: 'grin', brows: 'up', y: hop(t, T('c26') + s * .15, 18), L: [120, -170], hL: 'fist', R: [120, -170], hR: 'fist', seed: s });
  }
});

// ================= S12 size solved, earning started =================
addScene('c27', 'c29', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFE3"/>` + rosettes('s12r', 540, 760, .12, C.goldTan) + stand('s12v', VIKRAM.sherwani, 540, feet(.8), .8) + sparks([[260, 700], [820, 700]], 'c28'),
  html: pillH(540, 300, 'c27', 'Size problem <span class="hl">SOLVE</span> ✅', 'maroon') + pillH(540, 410, 'c28', 'Kamaai <span class="hl">SHURU</span> 💰', 'gold'),
  cam: [1, 1.03], fy: 800, capY: 1330, tin: .2, trans: 'fade',
  upd(t) { tf($('s12r'), 540, 760, 1, t * 6); life('s12v', t, { mouth: 'grin', brows: 'up', look: [0, 0], L: [120, -170], hL: 'fist', R: [120, -170], hR: 'fist', seed: 3 }); }
});

// ================= S13 CTA end card, dark red: sizes XS…5XL, Sherwani, comment LOOK =================
addScene('c29', 'c31e+0.3', {
  svg: `<rect width="${W}" height="${H}" fill="#7A0F14"/>` + rosettes('s13r', 540, 820, .16, '#E8C25E') +
    `<g transform="translate(540,410) scale(.84)"><g data-t="c29+0.3" data-k="pop">${sizeChips('s13z', ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'])}</g></g>` +
    tag(540, 500, 'c29+0.8', '🤵 Sherwani', 280) +
    `<g transform="translate(540,610)"><g data-t="c30" data-k="pop">${commentBoxSVG('s13c', 720)}</g></g>` +
    stand('s13v', VIKRAM.sherwani, 540, feet(.62), .62),
  html: pillH(540, 300, 'c29', 'Apne size ka outfit? <span class="hl">Anokhi Reet</span> 🤵', 'gold', 'c31-0.1') + pillH(540, 300, 'c31', 'Comment karo <span class="hl">LOOK</span> 👇', 'gold'),
  cam: [1, 1.02], fy: 820, capY: 1330, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s13r'), 540, 820, 1, t * 5);
    chipOn('s13z', 'XXL', t > T('c29') + 1);
    life('s13v', t, { speak: true, mouth: 'grin', brows: 'up', look: [0, -.3], L: [9, -14], R: [150, -150], hR: 'point', seed: 3 });
    commentType('s13c', t, T('c31') + .3, 'LOOK', 720, 8);
  }
});

// ================= follow card: Vikram and his gym friends, full-body =================
addScene('c31e+0.3', 9999, {
  svg: room('s14', { noWindow: false, winX: 860 }) + rosettes('s14r', 540, 780, .1, '#D9B98A') + stand('s14a', GYM_D1, 220, feet(.66), .66) + stand('s14b', GYM_D2, 860, feet(.66), .66) + stand('s14v', VIKRAM.sherwani, 540, feet(.72), .72),
  html: `<div class="follow" style="left:540px;top:430px" data-t="c31e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s14r'), 540, 780, 1, t * 5);
    life('s14v', t, { mouth: 'grin', brows: 'up', L: CLASP, R: CLASP, seed: 3 });
    life('s14a', t, { mouth: 'grin', brows: 'up', tilt: 4, L: [120, -170], hL: 'fist', R: [9, -14], seed: 1 });
    life('s14b', t, { mouth: 'grin', brows: 'up', tilt: -4, L: [9, -14], R: [120, -170], hR: 'fist', seed: 2 });
  }
});
