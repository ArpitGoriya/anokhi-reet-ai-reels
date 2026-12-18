// ===== Padosan aunty ko laga hamare ghar ROZ shaadi ho rahi hai (female voice) =====
// Krisha (KRISHA_PA) narrates; Kokila aunty (KOKILA_PA), Krisha's Mummy (MUMMY_DB), renters (RENTERS_PA).
// App = "? ? ?"; name at the reveal. Full bodies in every scene.
const KS = KRISHA_PA, KO = KOKILA_PA;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TAG = (id, x, y, text) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${tagPillSVG(text)}</g></g>`;
const CORR = (id, o = {}) => societyCorridorBG(id, Object.assign({ names: ['Shah', 'Kokila'] }, o));
const MINI_PHONE = (id, inner) => `<g id="${id}"><g transform="scale(.2)">${phoneSVG(id + 'p', 0, 0, 560, 1000, inner)}</g></g>`;
const BAGS = [[C.pink, '👗'], ['#F2E2C4', '🤵'], [C.marigold, '🥻']];
const LOOKS = [{ c: C.pink, d: C.pinkDark, dupatta: C.gold }, SHER_PA, { c: '#E0A526', d: '#C08A16', dupatta: C.red }], NAMES = ['Pink Lehenga', 'Cream Sherwani', 'Silk Saree'];
const GROUP = (msgs) => groupChatScreen('🏢 Shanti Nagar Society', '48 members', msgs);

// ================= S1 hook: a girl leaves Krisha's door with a lehenga bag; Kokila aunty on the phone, eyes huge 😳 =================
addScene(0, 'c3', {
  svg: CORR('s1') + `<g id="s1gw">${stand('s1g', RENTERS_PA[0], 0, feet(.74), .74)}</g>` + `<g id="s1bg">${shopBagSVG(C.pink, '👗', .5)}</g>` +
    stand('s1k', KO, 860, feet(.76), .76) + MINI_PHONE('s1ph', GROUP([])) + EMO('s1e', 1000, 500, '😳', 60),
  html: `<div class="title" style="top:320px;font-size:52px" data-t="-1">Padosan aunty ko laga hamare ghar <span class="g">ROZ</span> shaadi hai 😂</div>`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    doorOpen('s1-dA', P(t, .1, .4)); doorOpen('s1-dB', 1);
    const gx = lerp(220, 470, P(t, .5, 5, E.io)); tf($('s1gw'), gx, 0);
    const G = life('s1g', t, { mouth: 'smile', brows: 'up', look: [.6, 0], R: [9, -14], hR: 'fist', L: [9, -14], seed: 7 }); atHand('s1bg', 's1g', G.hr, gx, 80);
    const A = life('s1k', t, { mouth: t > 1.5 ? talkMouth(t, true) : 'o', brows: 'up', look: [-.8, 0], R: [9, -14], L: [160, -170], hL: 'fist', seed: 12 }); atHand('s1ph', 's1k', A.hl, -60, -40, -10);
    popIn('s1e', t, .8);
  }
});

// ================= S2 "Aunty ne kya kiya? End tak dekho 😂" — Krisha winks =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s2r', 540, 900, .14, '#F0DDB4') + stand('s2p', KS, 540, feet(.84), .84),
  html: LBL('c3', 'Aunty ne kya kiya? <span class="hl">End tak</span> dekho 😂', '', 340, 44),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1280,
  upd(t) { tf($('s2r'), 540, 900, 1, t * 6); life('s2p', t, { mouth: 'smirk', brows: 'up', look: [0, 0], closed: t > T('c3') + .9 && t < T('c3') + 1.3, R: [150, -150], hR: 'point', L: [9, -14], seed: 5 }); }
});

// ================= S3 Somvaar · Budhvaar · Shukravaar: a girl, a boy, an aunty walk out with bags; Kokila aunty peeks =================
const S3_DAYS = ['📅 SOMVAAR', '📅 BUDHVAAR', '📅 SHUKRAVAAR'], S3_AT = ['c4', 'c5', 'c6'];
addScene('c4', 'c7', {
  svg: CORR('s3') + RENTERS_PA.map((r, i) => `<g id="s3rw${i}" opacity="0">${stand('s3r' + i, r, 0, feet(.74), .74)}</g>`).join('') +
    BAGS.map(([c, e], i) => `<g id="s3b${i}" opacity="0">${shopBagSVG(c, e, .5)}</g>`).join('') +
    `<g id="s3kw">${stand('s3k', KO, 860, feet(.76), .76)}</g>` + S3_DAYS.map((d, i) => TAG('s3t' + i, 540, 300, d)).join('') + EMO('s3e', 1010, 520, '👀', 60),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const i = t < T('c5') ? 0 : t < T('c6') ? 1 : 2, t0 = T(S3_AT[i]), d = (i < 2 ? T(S3_AT[i + 1]) : T('c7')) - t0, u = clamp((t - t0) / d);
    doorOpen('s3-dA', u < .85 ? P(u, 0, .12) : 1 - P(u, .85, .15)); doorOpen('s3-dB', .55 + .45 * P(u, .1, .2));
    RENTERS_PA.forEach((_, j) => op($('s3rw' + j), j === i ? 1 : 0)); BAGS.forEach((_, j) => op($('s3b' + j), j === i ? 1 : 0));
    const gx = lerp(220, 470, E.io(P(u, .1, .8))); tf($('s3rw' + i), gx, 0);
    const G = life('s3r' + i, t, { mouth: 'smile', brows: 'up', look: [.6, 0], R: [9, -14], hR: 'fist', L: [9, -14], seed: 7 + i });
    atHand('s3b' + i, 's3r' + i, G.hr, gx, 80);
    S3_DAYS.forEach((_, j) => op($('s3t' + j), j === i ? 1 : 0));
    tf($('s3kw'), lerp(40, 0, P(u, .1, .3)), 0);
    life('s3k', t, { mouth: i === 2 ? 'o' : 'flat', brows: 'up', look: [-.8, Math.sin(t * 2) * .2], tilt: -6, R: [9, -14], L: CLASP, hL: 'open', seed: 12 });
    popIn('s3e', t, T('c4') + .6);
  }
});

// ================= S4 society group: Kokila aunty's message + replies =================
addScene('c7', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#EDE6F5"/>` + rosettes('s4r', 640, 900, .14, '#D9CDEA') + stand('s4k', KO, 180, feet(.68), .68) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s4ph', 0, 0, 560, 1000, GROUP([
      { who: 'Kokila aunty', col: '#6B3FA0', lines: ['Inke ghar kuch toh chal', 'raha hai! ROZ shaadi ka', 'saamaan ja raha hai! 👀'], at: 'c8' },
      { who: 'Mehta aunty', col: C.teal, lines: ['😳'], at: 'c8+1.2' },
      { who: 'Desai uncle', col: '#C0611A', lines: ['Kya baat hai!'], at: 'c8+1.8' },
      { who: 'Joshi aunty', col: C.red, lines: ['Pata karo! 🕵️‍♀️'], at: 'c8+2.4' }]))}</g>`,
  html: LBL('c7', 'Society <span class="hl">group</span> mein 📢', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) { tf($('s4r'), 640, 900, 1, t * 6); life('s4k', t, { mouth: t > T('c8') ? talkMouth(t, t < T('c9') - .4) : 'smirk', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 12 }); }
});

// ================= S5 comments — "Aapki society mein Kokila aunty hai? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FBEFD6"/>` + rosettes('s5r', 540, 900, .14, '#F0DDB4') + stand('s5k', KO, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Haan, 2-3 😂', 'Main hi hoon 🙈', 'Har society mein 😭', 'Mere saamne wali 👀'])}</g>`,
  html: LBL('c9', 'Aapki society mein <span class="hl">Kokila aunty</span>? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); commentChips('s5c', 4, t, T('c9') + .3, .8, -60, 1100); life('s5k', t, { mouth: 'smirk', brows: 'up', look: [.8, -.3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 12 }); }
});

// ================= S6 next day: Kokila aunty at Krisha's door — "Sach batao… KISKI shaadi hai? 🧐"; Mummy peeks =================
addScene('c10', 'c11', {
  svg: CORR('s6') + stand('s6m', MUMMY_DB, 130, feet(.66), .66) + stand('s6p', KS, 300, feet(.76), .76) + stand('s6k', KO, 640, feet(.76), .76),
  html: LBL('c10', 'Agle din… 📅', '', 340, 42) + BUB(560, 450, 'c10+1.6', 'Sach batao… <b>KISKI</b> shaadi hai? 🧐', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    doorOpen('s6-dA', 1); doorOpen('s6-dB', .3);
    const ask = t > T('c10') + 1.6;
    life('s6k', t, { mouth: ask ? talkMouth(t, t < T('c11') - .3) : 'flat', brows: 'angry', look: [-.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 12 });
    life('s6p', t, { mouth: ask ? 'grit' : 'smile', brows: ask ? 'worry' : 'up', look: [.8, 0], R: [9, -14], L: [9, -14], seed: 5 });
    life('s6m', t, { mouth: 'o', brows: 'up', look: [.8, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 9 });
  }
});

// ================= S7 Krisha shows the phone "? ? ?": lehenga, sherwani, saree — each "Rent ✓" =================
addScene('c11', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#F5E6EE"/>` + rosettes('s7r', 640, 900, .14, '#E8CCDA') + stand('s7p', KS, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s7ph', 0, 0, 560, 1000, returnsScreen('s7a', LOOKS, NAMES))}</g>`,
  html: LBL('c12', 'Ghar ke saare outfits… <span class="hl">RENT</span> pe 📲', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s7r'), 640, 900, 1, t * 6); [0, 1, 2].forEach(i => op($(`s7a-r${i}`), P(t, T('c12') + .2 + i * .5, .25)));
    life('s7p', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S8 "Koi SHAADI nahi… bas KAMAAI 😎" — coin jar fills (no number) =================
addScene('c13', 'c14', {
  svg: CORR('s8') + stand('s8p', KS, 260, feet(.76), .76) + `<g transform="translate(560,${FLOOR - 130}) scale(.8)">${coinJarSVG('s8j', 12)}</g>` + stand('s8k', KO, 850, feet(.76), .76),
  html: LBL('c13', 'Koi <span class="hl">SHAADI</span> nahi… bas <span class="hl">KAMAAI</span> 😎', '', 340, 44),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    doorOpen('s8-dA', 1); doorOpen('s8-dB', .3); jarFill('s8j', 12, t, T('c13') + .3, 1.8);
    life('s8p', t, { mouth: 'smirk', brows: 'up', look: [.8, 0], R: [9, -14], L: [9, -14], seed: 5 });
    life('s8k', t, { mouth: 'shock', brows: 'up', look: [-.8, .3], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 12 });
  }
});

// ================= S9 Kokila aunty, shy — "Beta… mere paas bhi 10 SAREES hain. Kal photo kheenchne aa jaana 🙈" =================
addScene('c14', 'c16', {
  svg: CORR('s9') + stand('s9p', KS, 300, feet(.76), .76) + stand('s9k', KO, 680, feet(.76), .76) + EMO('s9e', 860, 720, '🙈', 60),
  html: LBL('c14', 'Aunty… <span class="hl">chup</span> 😶', 'c15') + BUB(560, 340, 'c15', 'Beta… mere paas bhi <b>10 SAREES</b> hain.<br>Kal photo kheenchne aa jaana 🙈', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    doorOpen('s9-dA', 1); doorOpen('s9-dB', .3);
    const talk = t > T('c15');
    life('s9k', t, { mouth: talk ? talkMouth(t, t < T('c16') - .3) : 'flat', brows: talk ? 'worry' : 'up', look: [-.8, talk ? .3 : 0], tilt: talk ? -6 : 0, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 12 });
    life('s9p', t, { mouth: talk ? 'grin' : 'smile', brows: 'up', look: [.8, 0], R: [9, -14], L: [9, -14], seed: 5 });
    popIn('s9e', t, T('c15') + 1);
  }
});

// ================= S10 next day in the group: "Main bhi us APP pe hoon! 😎" with a saree photo =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#EDE6F5"/>` + rosettes('s10r', 640, 900, .14, '#D9CDEA') + stand('s10k', KO, 180, feet(.68), .68) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s10ph', 0, 0, 560, 1000, GROUP([
      { who: 'Kokila aunty', col: '#6B3FA0', lines: ['🥻🥻🥻', 'Main bhi us APP pe hoon! 😎'], at: 'c16+1.6' },
      { who: 'Mehta aunty', col: C.teal, lines: ['😂😂'], at: 'c16+2.4' },
      { who: 'Joshi aunty', col: C.red, lines: ['Mujhe bhi batao!'], at: 'c16+3' }]))}</g>`,
  html: LBL('c16', 'Agle din… <span class="hl">society group</span> 📢', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) { tf($('s10r'), 640, 900, 1, t * 6); life('s10k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 12 }); }
});

// ================= S11 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s11p', 0, 0, 560, 1000, returnsScreen('s11a', LOOKS, NAMES))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c17+0.9') + flash('s11fl'),
  html: LBL('c17', 'Woh <span class="hl">app</span>? 🤔', 'c17+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c17+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2].forEach(i => op($(`s11a-r${i}`), 1)); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6); op($('s11a-real'), P(t, T('c17') + .9, .3));
    const f = t - T('c17') - .9; op($('s11fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S12 end card: Krisha and Kokila aunty; comment box types RENT; "Padosan ko tag karo 😂" =================
addScene('c18', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#F5E6EE"/>` + rosettes('s12r', 540, 900, .16, '#E8CCDA') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s12p', KS, 370, feet(.74), .74) + stand('s12k', KO, 720, feet(.76), .76) +
    `<g transform="translate(540,470)"><g data-t="c18+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c18', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c19', 320, 42) +
    `<div class="pill" style="left:540px;top:320px;font-size:40px" data-t="c19">Padosan ko <b>tag</b> karo 😂</div>` +
    `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s12r'), 540, 900, 1, t * 6);
    life('s12p', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: WAVE(t, T('c18')), hL: 'open', seed: 5 });
    life('s12k', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 12 });
    commentType('s12cb', t, T('c18') + 1.0, 'RENT', 700, 7);
  }
});
