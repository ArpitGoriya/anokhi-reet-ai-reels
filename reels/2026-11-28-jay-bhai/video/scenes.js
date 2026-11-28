// ===== Jay bhai, har shaadi mein nayi sherwani — new version (stage with curtains, night chai tapri, dark flashback) =====
// Same approved voice (male-nayi-sherwani-take4.mp3) and story; phrase captions (PHRASE in captions.js).
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
const stage = id => archStageBG(id) + stageCurtainsSVG();

// ================= S1 hook + S2: the stage — Jay in a maroon sherwani between Harsh and Mitesh; "WOW!"; 🤑 =================
const bucks = [[90, 760], [990, 760], [100, 980], [980, 980], [540, 1120]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="c4+${(i * .2).toFixed(1)}" data-k="pop" data-bob="12" data-ph="${i}"><text text-anchor="middle" font-size="64">${['💲', '🤑', '💲', '💸', '💲'][i]}</text></g></g>`).join('');
addScene(0, 'c7', {
  svg: stage('s1') + `<circle cx="540" cy="820" r="360" fill="url(#glow)" opacity=".7"/>` + stand('s1h', HARSH, 230, feet(.68), .68) + stand('s1m', MITESH, 860, feet(.68), .68) + stand('s1j', JAY.maroon, 540, feet(.82), .82) +
    burst(540, 560, '0.4', 'WOW!', '#F7D23A', 100, 54, -8, 'c4') + bucks,
  html: `<div class="title" style="top:380px;font-size:70px" data-t="-1" data-out="c4">Har shaadi, <span class="g">NAYI sherwani</span> 🤵</div>` +
    pillH(540, 380, 'c4', 'Sab sochte the… <span class="hl">ameer hai</span> 🤑', 'gold', 'c5-0.05') + pillH(540, 380, 'c5', 'Secret <span class="hl">end mein</span> 🤫', 'gold'),
  noWm: true, cam: [1, 1.05], fy: 800,
  upd(t) {
    const whisper = t > T('c4');
    life('s1j', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: 3, R: [9, -14], L: whisper ? [9, -14] : [60, -150], hL: 'fist', seed: 1 });
    life('s1h', t, { mouth: whisper ? talkMouth(t, true) : 'shock', brows: 'up', look: whisper ? [.8, 0] : [.6, -.2], lean: whisper ? 8 : 0, R: whisper ? [40, -150] : [9, -14], hR: 'open', L: [9, -14], seed: 2 });
    life('s1m', t, { mouth: whisper ? 'o' : 'shock', brows: 'up', look: [-.8, 0], lean: whisper ? -8 : 0, L: whisper ? [40, -150] : [9, -14], hL: 'open', R: [9, -14], seed: 3 });
  }
});

// ================= S3 four weddings, four looks: dark background, four comic panels =================
const LOOKS = [['NOV', JAY.maroon, '#F7D23A', 40, 410, 'c7'], ['DEC', JAY.ivory, '#8FD3E8', 550, 410, 'c8'], ['JAN', JAY.bandhgala, '#F4A0B8', 40, 880, 'c9'], ['FEB', JAY.jodhpuri, '#B8E08F', 550, 880, 'c10']];
addScene('c7', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#141418"/>` +
    LOOKS.map(([m, look, bg, x, y, at], i) => `<g data-t="${at}" data-k="pop">${comicPanel('s3p' + i, x, y, 490, 450, bg, stand('s3j' + i, look, x + 245, y + 232, .46) +
      `<g transform="translate(${x + 80},${y + 60})"><rect x="-58" y="-32" width="116" height="64" rx="12" fill="${C.red}" stroke="#1A1A1A" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${C.cream}">${m}</text></g>` +
      `<g transform="translate(${x + 420},${y + 70})"><g data-t="${at}+0.15" data-k="pop" data-out="${at}+0.6">${flashSVG(50)}</g></g>`)}</g>`).join(''),
  html: pillH(540, 330, 'c7', '4 shaadi · <span class="hl">4 NAYE look</span> 😳'),
  noWm: true, cam: [1, 1.02], fy: 860, capY: 1440,
  upd(t) {
    LOOKS.forEach((_, i) => life('s3j' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: [4, -4, 3, -3][i], R: i % 2 ? [9, -14] : [150, -30], hR: 'thumb', L: [9, -14], seed: i + 1 }));
  }
});

// ================= S4-S6 the night chai tapri: "teri salary kitni hai?" — guesses — the phone — "kharcha toh kharcha" =================
const rentRow = (y, m, at) => `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-230" y="-56" width="460" height="112" rx="18" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
  `<rect x="-214" y="-30" width="96" height="60" rx="12" fill="${C.red}"/><text x="-166" y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.cream}">${m}</text>` +
  `<text x="-96" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">Rent ₹1,500</text><circle cx="180" cy="0" r="26" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M167,0 L176,10 L193,-10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></g>`;
const rentScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<text x="-230" y="-310" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">My rentals 🤵</text>` + ['NOV', 'DEC', 'JAN', 'FEB'].map((m, i) => rentRow(-190 + i * 140, m, `c17+${(i * .3).toFixed(1)}`)).join('');
addScene('c11', 'c23', {
  svg: chaiTapriBG('s4') + stand('s4h', HARSH, 190, feet(.7), .7) + stand('s4m', MITESH, 410, feet(.7), .7) + stand('s4j', JAY.kurta, 820, feet(.74), .74) +
    `<g id="s4cup"><g transform="scale(.5)">${chaiSVG()}</g></g><g transform="translate(540,780) scale(.62)"><g data-t="c17-0.3" data-k="pop" data-out="c20-0.05">${phoneSVG('s4p', 0, 0, 560, 1000, rentScr)}</g></g>` +
    [['s4x1', 'c15+0.6'], ['s4x2', 'c16+0.6']].map(([id, at], i) => `<g transform="translate(${[220, 820][i]},${[560, 560][i]})"><g data-t="${at}" data-k="pop" data-out="c17">${crossSVG(40)}</g></g>`).join('') +
    burst(560, 560, 'c19+0.4', '₹6,000 TOTAL', '#F7D23A', 120, 40, -6, 'c20'),
  html: bub(330, 520, 520, 'c11', 'c14-0.05', '"Bhai <span class="hl">sach bata…</span> teri salary kitni hai? Har shaadi naya!"', 34) +
    bub(800, 560, 280, 'c14', 'c15-0.05', '"<span class="hl">Guess</span> karo." 😏', 38) +
    pillH(540, 330, 'c14', 'Jay ne kitne kharche? <span class="hl">₹ ???</span>', 'gold', 'c17-0.05') + pillH(540, 440, 'c15', 'Aapka guess? 👇', '', 'c17-0.05') +
    bub(220, 560, 280, 'c15', 'c17-0.05', '"₹2 lakh?"', 40) + bub(800, 560, 330, 'c16', 'c17-0.05', '"₹3 lakh?!"', 40) + bub(540, 1120, 420, 'c16+0.6', 'c17-0.05', '"Loan liya hai kya?" 💸', 36) +
    pillH(540, 330, 'c18', '4 sherwani = sirf ₹6,000 <span class="hl">RENT PAR!</span>', 'gold', 'c20-0.05') + UDA(540, 1180, 'c18', 'c20-0.05') +
    bub(330, 520, 520, 'c20', 'c22-0.05', '"Theek hai… kam hai. Par <span class="hl">kharcha toh kharcha</span> hai na?"', 34) +
    pillH(540, 330, 'c21', 'Asli <span class="hl">TWIST</span> abhi baaki hai 👀', 'gold') + bub(800, 540, 340, 'c22', '', '"Kharcha? <span class="hl">Ruk…</span>" ☝️', 40),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1420,
  upd(t) {
    const phone = t > T('c17') - .3 && t < T('c20'), shake = (t > T('c15') && t < T('c17')) ? Math.sin(t * 10) * .9 : 0;
    const J = life('s4j', t, { mouth: (t > T('c14') && t < T('c15')) || (t > T('c17') && t < T('c20')) || t > T('c22') ? talkMouth(t, true) : 'smile', brows: 'up', look: [shake - .5, 0],
      R: phone ? [100, -60] : (t > T('c22') ? [150, -10] : [9, -14]), hR: t > T('c22') ? 'point' : 'fist', L: [80, -120], hL: 'fist', closed: t > T('c11') && t < T('c13'), seed: 1 });
    atHand('s4cup', 's4j', J.hl, 0, -20, 0);
    const ask = (t < T('c14')) || (t > T('c20') && t < T('c22'));
    life('s4h', t, { mouth: ask ? talkMouth(t, true) : (t > T('c18') && t < T('c20') ? 'shock' : 'flat'), brows: 'up', look: [.9, 0], R: ask ? [110, -40] : [9, -14], hR: 'open', L: [9, -14], seed: 2 });
    life('s4m', t, { mouth: t > T('c15') && t < T('c17') ? talkMouth(t, true) : (t > T('c18') && t < T('c20') ? 'shock' : 'flat'), brows: 'up', look: [.9, 0], R: t > T('c20') ? [60, -60] : [9, -14], L: t > T('c20') ? [60, -60] : [9, -14], hR: 'open', hL: 'open', seed: 3 });
  }
});

// ================= S7 flashback: a locked almari → his own wedding sherwani (₹50,000), "Almari mein band nahi… 🔓" =================
addScene('c23', 'c26', {
  svg: `<rect width="${W}" height="${H}" fill="#1E1A22"/>` + comicPanel('s7p', 60, 400, 960, 920, '#3A2E3E', almirahSVG('s7a', 540, 1240, 1.3) +
    `<g id="s7lock" transform="translate(540,900)">${lockSVG()}</g>`, 'rgba(255,255,255,.06)') +
    `<g transform="translate(800,620)"><g data-t="c25" data-swing="8">${priceTagSVG('s7tag', '₹50,000', 0, 0, { fs: 40 })}</g></g>`,
  html: pillH(540, 330, 'c23', 'Jay ki <span class="hl">shaadi wali sherwani</span> 🤵', 'gold', 'c25-0.05') + pillH(540, 330, 'c25', 'Almari mein <span class="hl">band nahi…</span> 🔓', 'gold') + UDA(800, 760, 'c25+0.2'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1400,
  init() { $('s7a-inside').innerHTML = `<g transform="translate(0,-300)">${sherwaniHangerSVG('', '#F2E7D0', '#C9AE6A', 1)}</g>`; },
  upd(t) {
    const open = P(t, T('c25') - .2, .6, E.io); tf($('s7a-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($('s7a-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1);
    const lk = P(t, T('c25') - .5, .4); tf($('s7lock'), 540, 900 + lk * 380, 1, lk * 60); op($('s7lock'), 1 - lk);
  }
});

// ================= S8 rent pe chalti hai: the calendar fills, KA-CHING!, the ledger: Kharcha ₹6,000 · Kamaai ₹9,000 · PROFIT =================
addScene('c26', 'c29', {
  svg: `<rect width="${W}" height="${H}" fill="#1E1A22"/>` + rosettes('s8r', 540, 800, .08, C.gold) + `<g id="s8cal" transform="translate(540,760) scale(.95)">${bookingCalendarSVG('s8c', 'RENT PE 🤵', 9)}</g>` +
    burst(830, 470, 'c26+0.8', 'KA-CHING!', '#F7D23A', 100, 36, 8) +
    `<g id="s8led">${ledgerCardSVG([['Kharcha (rent liya)', '₹6,000', '#D9363E'], ['Kamaai (rent pe diya)', '₹9,000', '#1F7A4D']], ['PROFIT 😎', '₹3,000 ✅'], 860)}</g>`,
  html: pillH(540, 330, 'c26', 'Rent pe <span class="hl">chalti hai</span> 💰', 'gold', 'c27+0.4') + pillH(540, 330, 'c27+0.45', 'Kharcha ₹6,000 · Kamaai ₹9,000 · <span class="hl">PROFIT</span> 😎', 'gold') + UDA(540, 1170, 'c27+0.6'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1400,
  upd(t) {
    for (let k = 0; k < 9; k++) op($(`s8c-t${k}`), t > T('c26') + .15 + k * .12 ? 1 : 0);
    const k = P(t, T('c27'), .5); tf($('s8led'), 540, lerp(1800, 900, k), 1); op($('s8led'), clamp(k * 2)); op($('s8cal'), 1 - k * .6);
  }
});

// ================= S9 back on stage: Jay winks, the friends bow — "Guru!" — DING! =================
addScene('c29', 'c32', {
  svg: stage('s9') + `<circle cx="540" cy="820" r="380" fill="url(#glow)" opacity=".8"/>` + stand('s9h', HARSH, 230, feet(.68), .68) + stand('s9m', MITESH, 860, feet(.68), .68) + stand('s9j', JAY.maroon, 540, feet(.82), .82) +
    burst(900, 510, 'c31', 'DING!', '#fff', 70, 40, 8) + sparks([[330, 520], [760, 500]], 'c30'),
  html: pillH(540, 380, 'c29', 'Shaadi attend karke bhi <span class="hl">PROFIT</span> 😎', 'gold') + `<div class="pill maroon big" style="left:540px;top:1240px" data-t="c31">GURU! 🙇‍♂️🙇‍♂️</div>`,
  noWm: true, cam: [1, 1.05], fy: 800, capY: 1380,
  upd(t) {
    const bow = t > T('c31') - .1;
    life('s9j', t, { mouth: t < T('c31') ? talkMouth(t, true) : 'grin', brows: 'up', look: [0, 0], wink: t > T('c30') && t < T('c30') + .6, tilt: 4, R: [9, -14], L: [9, -14], seed: 1 });
    life('s9h', t, { mouth: bow ? talkMouth(t, true) : 'o', brows: 'up', closed: bow, look: [.8, 0], y: bow ? 18 : 0, R: bow ? CLASP : [9, -14], L: bow ? CLASP : [9, -14], hR: 'open', hL: 'open', seed: 2 });
    life('s9m', t, { mouth: bow ? 'smile' : 'o', brows: 'up', closed: bow, look: [-.8, 0], y: bow ? 18 : 0, R: bow ? CLASP : [9, -14], L: bow ? CLASP : [9, -14], hR: 'open', hL: 'open', seed: 3 });
  }
});

// ================= S10 dark red end card: logo, anokhireet.in, phone with a sherwani, two buttons, Comment RENT =================
const btn = (y, txt, at, fill) => `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-230" y="-50" width="460" height="100" rx="50" fill="${fill}" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${fill === C.red ? C.cream : C.redDark}">${txt}</text></g></g>`;
const appScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arHeader() + `<circle cx="0" cy="-150" r="180" fill="url(#glow)"/><g transform="translate(0,-160) scale(1.5)">${kidOutfitSVG('sherwani', '#F2E2C4', '#C9A24A')}</g>` +
  btn(160, '🤵 Sherwani rent karo', 'c33', C.red) + btn(310, '💰 Apni rent pe do', 'c34', C.gold);
addScene('c32', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 820, .16, C.gold) + `<circle cx="540" cy="820" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,760) scale(.5)">${phoneSVG('s10p', 0, 0, 560, 1000, appScr)}</g>` + sparks([[180, 640], [900, 640]], 'c32'),
  html: `<img id="s10wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` + pillH(540, 400, 'c32+0.3', 'anokhireet.in', 'gold') +
    pillH(540, 1080, 'c35', 'Apni sherwani <span class="hl">rent pe deni hai?</span>') + pillH(540, 1190, 'c37', 'Comment <span class="hl">RENT</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 820, capY: 1340,
  init() { $('s10wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) { tf($('s10r'), 540, 820, 1, t * 5); }
});
