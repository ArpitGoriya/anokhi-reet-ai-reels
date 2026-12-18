// ===== Boss ne sabko bola: "Dekho meri beti ka lehenga kitna sundar hai!"… wo lehenga MERA tha (female voice) =====
// Nidhi (NIDHI_BB) narrates; boss Mr. Desai (DESAI_BB), his daughter Riya (RIYA_BB) in Nidhi's peach lehenga, office
// friends Kunal (KUNAL_S) and Priya (PRIYA_OS), guests GUESTS_BB. App = "? ? ?"; name at the reveal. Full bodies.
const NB = NIDHI_BB;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const BUB = (x, y, at, html, fs = 40, out = '') => `<div class="pill" style="left:${x}px;top:${y}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const TAG = (id, x, y, text) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0">${tagPillSVG(text)}</g></g>`;
const HOME = (id, o = {}) => homeBG(id, Object.assign({ noShelf: true, noClock: true }, o));
const VENUE = id => flowerVenueBG(id) + fairyLightsSVG(470);
const TITLE_BB = ['Peach Gota', 'Lehenga'];
const FLASH_AT = 12.1; // "Ek baar pehna…" — the flashback cuts from the cousin's wedding to the almari

// ================= S1 hook: Mr. Desai beaming beside Riya; Nidhi in the crowd, hand on her mouth 😳 =================
addScene(0, 'c2', {
  svg: VENUE('s1') + stand('s1n', NB.suit, 190, feet(.62), .62) + stand('s1d', DESAI_BB, 560, feet(.74), .74) + stand('s1r', RIYA_BB, 820, feet(.7), .7) +
    EMO('s1e', 190, 520, '😳', 70) + sparks([[700, 700], [940, 760]], 0.8),
  html: `<div class="title" style="top:330px;font-size:56px" data-t="-1">Boss ki beti ka lehenga… <span class="g">MERA</span> tha 😳</div>`,
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1280,
  upd(t) {
    life('s1d', t, { mouth: 'grin', brows: 'up', look: [.7, 0], R: [100, -40], hR: 'point', L: [9, -14], seed: 2 });
    life('s1r', t, { mouth: 'smile', brows: 'up', look: [-.3, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 });
    life('s1n', t, { mouth: 'o', brows: 'up', look: [.9, 0], R: [9, -14], L: [130, -150], hL: 'open', seed: 5 }); popIn('s1e', t, .6);
  }
});

// ================= S2 Boss: "Dekho meri beti ka lehenga… kitna SUNDAR hai! 😍" · guests nodding 👏 =================
addScene('c2', 'c3', {
  svg: VENUE('s2') + stand('s2g0', GUESTS_BB[0], 150, feet(.6), .6) + stand('s2g1', GUESTS_BB[1], 330, feet(.62), .62) +
    stand('s2d', DESAI_BB, 600, feet(.74), .74) + stand('s2r', RIYA_BB, 860, feet(.7), .7) + EMO('s2e', 240, 500, '👏', 70),
  html: BUB(560, 460, 'c2+0.2', 'Dekho meri beti ka lehenga… kitna <b>SUNDAR</b> hai! 😍', 34),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1280,
  upd(t) {
    life('s2d', t, { mouth: talkMouth(t, t < T('c3') - .3), brows: 'up', look: [-.6, 0], R: [100, -40], hR: 'point', L: [60, -60], hL: 'open', seed: 2 });
    life('s2r', t, { mouth: 'shy', brows: 'up', closed: true, look: [-.3, 0], tilt: Math.sin(t * 2) * 3, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 7 });
    [0, 1].forEach(i => life('s2g' + i, t, { mouth: 'smile', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5 + i) * 4, R: [60, -60], hR: 'open', L: [60, -60], hL: 'open', seed: 11 + i }));
    popIn('s2e', t, T('c2') + .8);
  }
});

// ================= S3 Nidhi, eyes huge — "Wo lehenga… MERA tha 😳" =================
addScene('c3', 'c4', {
  svg: VENUE('s3') + stand('s3n', NB.suit, 540, feet(.84), .84) + EMO('s3e', 860, 500, '😳', 90),
  html: LBL('c3+1.2', 'Wo lehenga… <span class="hl">MERA</span> tha 😳', '', 340, 48),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1280,
  upd(t) { life('s3n', t, { mouth: t > T('c3') + 1.2 ? 'shock' : 'o', brows: 'up', look: [0, 0], R: [9, -14], L: [130, -150], hL: 'open', seed: 5 }); popIn('s3e', t, T('c3') + 1.4); }
});

// ================= S4a flashback: Nidhi at her cousin's wedding in the peach lehenga — "Pichle saal…" =================
addScene('c4', FLASH_AT, {
  svg: weddingThemeBG('s4', 'pink') + stand('s4n', NB.leh, 540, feet(.82), .82) + sparks([[230, 700], [850, 700]], 'c4+0.3') + TAG('s4t', 540, 470, '📅 Pichle saal · cousin ki shaadi 💃'),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) { life('s4n', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 4, R: [150, -60], hR: 'open', L: [150, -60], hL: 'open', seed: 5 }); popIn('s4t', t, T('c4') + .2); }
});

// ================= S4b "Ek baar pehna ✓" → into the almari 🔒 =================
addScene(FLASH_AT, 'c5', {
  svg: HOME('s4b') + almirahSVG('s4al', 330, FLOOR, 1.05) + stand('s4bn', NB.home, 790, feet(.78), .78) +
    TAG('s4bt', 540, 470, 'Ek baar pehna ✓ · phir ALMARI 🔒') + EMO('s4bk', 330, 900, '🔒', 110),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s4al-inside').innerHTML = `<g transform="translate(0,-470)">${lehengaHangerSVG('', PEACH_GOTA_BB, .6)}</g>`; },
  upd(t) {
    const k = 1 - P(t, FLASH_AT + .9, .5, E.io); tf($('s4al-dL'), 0, 0, lerp(1, .13, k), 0, -150 * k, 0, 1); tf($('s4al-dR'), 0, 0, lerp(1, .13, k), 0, 150 * k, 0, 1);
    life('s4bn', t, { mouth: 'flat', brows: 'worry', look: [-.8, 0], R: [9, -14], L: [100, -60], hL: 'point', seed: 5 }); popIn('s4bt', t, FLASH_AT + .2); popIn('s4bk', t, FLASH_AT + 1.5);
  }
});

// ================= S5 the app "? ? ?": Photo → Size → Rent → Ready — "2 mahine pehle LIST kiya 📲" =================
addScene('c5', 'c6', {
  svg: `<rect width="${W}" height="${H}" fill="#FDEBE2"/>` + rosettes('s5r', 640, 900, .14, '#F6D3C3') + stand('s5n', NB.home, 180, feet(.66), .66) +
    `<g transform="translate(660,880) scale(.66)">${phoneSVG('s5ph', 0, 0, 560, 1000, listScreen('s5a', PEACH_GOTA_BB, TITLE_BB))}</g>`,
  html: LBL('c5', '📅 2 mahine pehle <span class="hl">LIST</span> kiya 📲', '', 340, 42),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1260,
  upd(t) {
    tf($('s5r'), 640, 900, 1, t * 6);
    [0, 1, 2, 3].forEach(i => op($(`s5a-s${i}`), P(t, T('c5') + .3 + i * .4, .2))); op($('s5a-card'), P(t, T('c5') + 2, .25));
    life('s5n', t, { mouth: 'grin', brows: 'up', look: [.8, 0], R: [100, -60], hR: 'point', L: [9, -14], seed: 5 });
  }
});

// ================= S6 back at the engagement: Riya twirls, colleagues watch — "Poore OFFICE ke saamne 😬" =================
addScene('c6', 'c8', {
  svg: VENUE('s6') + stand('s6k', KUNAL_S, 140, feet(.6), .6) + stand('s6p', PRIYA_OS, 300, feet(.58), .58) + stand('s6n', NB.suit, 450, feet(.6), .6) +
    stand('s6r', RIYA_BB, 780, feet(.74), .74) + sparks([[640, 640], [930, 640], [780, 520]], 'c6+0.4') + EMO('s6e', 450, 560, '😬', 64),
  html: LBL('c7', 'Poore <span class="hl">OFFICE</span> ke saamne 😬', '', 340, 46),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1280,
  upd(t) {
    life('s6r', t, { mouth: 'grin', brows: 'up', closed: true, look: [0, 0], tilt: Math.sin(t * 4) * 7, R: [150, -60], hR: 'open', L: [150, -60], hL: 'open', seed: 7 });
    life('s6k', t, { mouth: 'o', brows: 'up', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 12 });
    life('s6p', t, { mouth: 'smile', brows: 'up', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 13 });
    life('s6n', t, { mouth: 'grit', brows: 'worry', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 5 }); popIn('s6e', t, T('c7') + .2);
  }
});

// ================= S7 Kunal whispers — "Ye TERA wala nahi hai? 👀" · Nidhi "CHUP! 🤫" =================
addScene('c8', 'c10', {
  svg: VENUE('s7') + stand('s7k', KUNAL_S, 340, feet(.8), .8) + stand('s7n', NB.suit, 720, feet(.8), .8),
  html: BUB(330, 450, 'c8+0.2', 'Ye <b>TERA</b> wala nahi hai? 👀', 38, 'c9') + BUB(700, 450, 'c9+0.2', '<b>CHUP!</b> Boss ko pata nahi chalna chahiye 🤫', 32),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const k = t < T('c9');
    life('s7k', t, { mouth: k ? talkMouth(t, true) : 'smirk', brows: 'up', look: [.9, 0], tilt: 8, R: [60, -60], hR: 'open', L: [9, -14], seed: 12 });
    life('s7n', t, { mouth: k ? 'o' : talkMouth(t, t < T('c10') - .3), brows: k ? 'up' : 'angry', look: [-.9, 0], R: [9, -14], L: [9, -14], seed: 5 });
  }
});

// ================= S8 comments — "Aisa awkward moment hua hai? 👇" =================
addScene('c10', 'c11', {
  svg: `<rect width="${W}" height="${H}" fill="#F3EEF9"/>` + rosettes('s8r', 540, 900, .14, '#E2D8F0') + stand('s8n', NB.suit, 220, feet(.7), .7) +
    `<g transform="translate(560,0)">${commentChipsSVG('s8c', ['Haan 😭', 'Isse bhi bura 🙈', 'Abhi tak nahi 😂', 'Boss ke saath? 😳'])}</g>`,
  html: LBL('c10', 'Aisa <span class="hl">awkward</span> moment hua hai? 👇', '', 340, 40),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s8r'), 540, 900, 1, t * 6); commentChips('s8c', 4, t, T('c10') + .3, .7, -60, 1100); life('s8n', t, { mouth: 'grin', brows: 'up', look: [.8, -.3], R: [150, -150], hR: 'point', L: [9, -14], seed: 5 }); }
});

// ================= S9 next morning, office: Boss — "Nidhi, ZARA andar aana 🧐" · Nidhi gulps 😰 =================
addScene('c11', 'c13', {
  svg: officeBG('s9') + stand('s9n', NB.office, 300, feet(.8), .8) + stand('s9d', DESAI_BB, 790, feet(.8), .8) + EMO('s9e', 470, 600, '😰', 70),
  html: LBL('c11', '☀️ Agle din, <span class="hl">office</span>', 'c11+1.6', 340, 42) + BUB(760, 450, 'c11+1.6', 'Nidhi, <b>ZARA</b> andar aana 🧐', 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s9d', t, { mouth: t > T('c11') + 1.6 && t < T('c11') + 2.8 ? talkMouth(t, true) : 'flat', brows: 'angry', look: [-.9, 0], R: [9, -14], L: [100, -60], hL: 'point', seed: 2 });
    life('s9n', t, { mouth: t > T('c12') ? 'worry' : 'o', brows: 'worry', look: [.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s9e', t, T('c12'));
  }
});

// ================= S10 the cabin: "Riya bata rahi thi…" → "Toh ye TUMHARA lehenga tha? 🤨" =================
addScene('c13', 'c15', {
  svg: cabinBG('s10') + stand('s10d', DESAI_BB, 330, feet(.82), .82) + stand('s10n', NB.office, 760, feet(.78), .78),
  html: BUB(540, 450, 'c13+0.3', 'Riya boli… wo hamare office ki <b>NIDHI</b> hai 👀', 34, 'c14') + BUB(480, 450, 'c14', 'Toh ye <b>TUMHARA</b> lehenga tha? 🤨', 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    life('s10d', t, { mouth: talkMouth(t, t < T('c15') - .3), brows: t > T('c14') ? 'up' : 'angry', look: [.9, 0], R: t > T('c14') ? [100, -60] : [9, -14], hR: 'point', L: [9, -14], seed: 2 });
    life('s10n', t, { mouth: 'worry', brows: 'worry', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 });
  }
});

// ================= S11 Nidhi, tiny voice — "Haan sir… 🙈" =================
addScene('c15', 'c16', {
  svg: cabinBG('s11') + stand('s11d', DESAI_BB, 330, feet(.82), .82) + stand('s11n', NB.office, 760, feet(.78), .78) + EMO('s11e', 920, 640, '🙈', 64),
  html: BUB(760, 470, 'c15+1', 'Haan sir… 🙈', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s11d', t, { mouth: 'flat', brows: 'up', look: [.9, 0], R: [9, -14], L: [9, -14], seed: 2 });
    life('s11n', t, { mouth: t > T('c15') + 1 ? talkMouth(t, t < T('c16') - .3) : 'shy', brows: 'worry', look: [-.4, .5], tilt: -6, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s11e', t, T('c15') + 1.2);
  }
});

// ================= S12 Boss bursts out laughing — "ASLI tareef toh tumhari thi! 😄" =================
addScene('c16', 'c17', {
  svg: cabinBG('s12') + stand('s12d', DESAI_BB, 330, feet(.82), .82) + stand('s12n', NB.office, 760, feet(.78), .78) + EMO('s12e', 160, 620, '😂', 70),
  html: BUB(540, 450, 'c16+1', '<b>ASLI</b> tareef toh <b>tumhari</b> thi! 😄', 38),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    const laugh = t < T('c16') + 1;
    life('s12d', t, { mouth: laugh ? 'big' : talkMouth(t, t < T('c17') - .3), brows: 'up', closed: laugh, look: [.9, 0], tilt: laugh ? Math.sin(t * 14) * 4 : 0, R: [60, -60], hR: 'open', L: [60, -60], hL: 'open', seed: 2 });
    life('s12n', t, { mouth: t > T('c16') + 1.6 ? 'grin' : 'o', brows: 'up', look: [-.9, 0], R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 5 }); popIn('s12e', t, T('c16') + .1);
  }
});

// ================= S13 Boss, a bit shy — "Meri wife ki 10 SAREES… list karna sikha dogi? 🙏" =================
addScene('c17', 'c18', {
  svg: cabinBG('s13') + stand('s13d', DESAI_BB, 360, feet(.82), .82) + stand('s13n', NB.office, 760, feet(.78), .78),
  html: BUB(540, 450, 'c17+0.6', 'Meri wife ki <b>10 SAREES</b> almari mein… list karna <b>sikha dogi?</b> 🙏', 30),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  upd(t) {
    life('s13d', t, { mouth: talkMouth(t, t < T('c18') - .3), brows: 'worry', look: [.9, .2], tilt: 6, R: CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 2 });
    life('s13n', t, { mouth: t > T('c17') + 3 ? 'grin' : 'o', brows: 'up', look: [-.9, 0], R: [9, -14], L: [9, -14], seed: 5 });
  }
});

// ================= S14 "Naya client: MERA BOSS 😂" =================
addScene('c18', 'c19', {
  svg: cabinBG('s14') + stand('s14d', DESAI_BB, 360, feet(.82), .82) + stand('s14n', NB.office, 760, feet(.78), .78) + sparks([[540, 620], [200, 700], [900, 700]], 'c18+0.6'),
  html: LBL('c18+0.4', 'Naya client: <span class="hl">MERA BOSS</span> 😂', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1280,
  upd(t) {
    life('s14d', t, { mouth: 'grin', brows: 'up', look: [.9, 0], R: [9, -14], L: [150, -60], hL: 'thumb', seed: 2 });
    life('s14n', t, { mouth: 'grin', brows: 'up', look: [-.5, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 5 });
  }
});

// ================= S15 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c19', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s15r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s15p', 0, 0, 560, 1000, listScreen('s15a', PEACH_GOTA_BB, TITLE_BB))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c19+0.9') + flash('s15fl'),
  html: LBL('c19', 'Woh <span class="hl">app</span>? 🤔', 'c19+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c19+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { [0, 1, 2, 3].forEach(i => op($(`s15a-s${i}`), 1)); op($('s15a-card'), 1); },
  upd(t) {
    tf($('s15r'), 540, 900, 1, t * 6); op($('s15a-real'), P(t, T('c19') + .9, .3));
    const f = t - T('c19') - .9; op($('s15fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S16 end card: Nidhi and Mr. Desai; comment box types RENT; "Office wale dost ko tag karo 😂" =================
addScene('c20', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FDEBE2"/>` + rosettes('s16r', 540, 900, .16, '#F6D3C3') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s16n', NB.office, 360, feet(.72), .72) + stand('s16d', DESAI_BB, 720, feet(.74), .74) +
    `<g transform="translate(540,470)"><g data-t="c20+0.3" data-k="pop">${commentBoxSVG('s16cb', 700)}</g></g>`,
  html: LBL('c20', 'Apne outfits <span class="hl">rent</span> par do, aur kamao ✨', 'c21', 320, 42) +
    LBL('c21', '<span class="hl">Office wale dost</span> ko tag karo 😂', '', 320, 42) +
    `<img id="s16wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1220,
  init() { $('s16wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s16r'), 540, 900, 1, t * 6);
    life('s16n', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: [9, -14], L: [150, -120], hL: 'open', seed: 5 });
    life('s16d', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], R: [150, -60], hR: 'thumb', L: [9, -14], seed: 2 });
    commentType('s16cb', t, T('c20') + 1.0, 'RENT', 700, 7);
  }
});
