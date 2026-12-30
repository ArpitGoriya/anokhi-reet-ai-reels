// ===== Husband ko laga main chupke se NAUKRI kar rahi hoon 😳 (female: Nisha, one voice) =====
// Nisha (NISHA_SW.home), Karan (KARAN_HN, proud all the way, never suspicious), Saas (SAAS_SW), relatives (PARTY_HN).
// No earnings or booking counts. App = "? ? ?" until the reveal (c16).
const NI = NISHA_SW.home, KA = KARAN_HN, SA = SAAS_SW;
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
const PHONE = `<rect x="-22" y="-44" width="44" height="88" rx="10" fill="#23232B" stroke="${OL}" stroke-width="5"/>`;
const LEHH = (i, h) => { const s = h / 365; return `<g transform="translate(0,${98 * s})">${lehengaHangerSVG('', LEH_HN[i], s)}</g>`; };
const MINE = h => [LEHH(0, h), LEHH(1, h), OUT_DI(0, h), OUT_DI(3, h), OUT_DI(4, h), OUT_DI(5, h)];
const EARH = [122, 127], UP = [118, 42]; // arm angles: hand at the ear / cheek, arm thrown up happily
const ear = (pid, who, h) => atHand(pid, who, h, 0, -26, 0, .8);
// desk with laptop and notebook, top at y
const DESK = (x, y, w = 330) => deskSVG(x, y, w) + `<g transform="translate(${x - 50},${y - 4})">${laptopSVG(.95)}</g><g transform="translate(${x + 112},${y - 12})"><rect x="-44" y="-12" width="88" height="22" rx="5" fill="#B3121E" stroke="${OL}" stroke-width="4"/><path d="M-40,2 H40" stroke="#fff" stroke-width="5"/></g>`;
// the party crowd at the back, clapping
const CROWD = (id, xs) => `<g transform="translate(0,-105)">` + xs.map((x, i) => stand(id + i, PARTY_HN[i], x, feet(.56), .56)).join('') + `</g>`;
const crowdUp = (id, n, t, o = {}) => { for (let i = 0; i < n; i++) { const c = Math.sin(t * 11 + i * 1.7) > 0 ? CLASP : [36, -120]; life(id + i, t, Object.assign({ mouth: 'grin', brows: 'up', look: [0, .2], tilt: Math.sin(t * 4 + i) * 4, L: c, hL: 'open', R: c, hR: 'open', seed: 11 + i * 7 }, o)); } };

// ================= S1 hook: Nisha on a call, laptop + notebook; Karan peeks from the kitchen door 😳 =================
addScene(0, 'c3', {
  svg: HOME('s1h') + `<rect x="775" y="575" width="290" height="${FLOOR - 575}" fill="#8C5F3C" stroke="${OL}" stroke-width="7"/><rect x="800" y="600" width="240" height="${FLOOR - 600}" fill="#F7D9A8"/>` + DESK(560, 985, 300) + stand('s1n', NI, 270, feet(.82), .82) + `<g id="s1p">${PHONE}</g>` + stand('s1k', KA, 915, feet(.74), .74) + EMO('s1e', 770, 600, '😳', 76),
  html: `<div class="title" style="top:325px;font-size:55px" data-t="-1">Husband ko laga main<br>chupke se <span class="g">NAUKRI</span> kar rahi hoon 😳</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    const A = life('s1n', t, { mouth: talkMouth(t, t < T('c3') - .2), brows: 'up', look: [.3, .2], tilt: Math.sin(t * 2.2) * 4, R: EARH, hR: 'fist', L: [90, -90 + Math.sin(t * 4) * 18], hL: 'open', seed: 7 }); ear('s1p', 's1n', A.hr);
    life('s1k', t, { mouth: t < 3 ? 'shock' : 'o', brows: 'up', look: [-1, 0], tilt: -8 + Math.sin(t * 2) * 3, L: EARH, hL: 'open', R: [9, -14], seed: 23 }); popIn('s1e', t, -.4);
  }
});

// ================= S2 "Phir jo hua… END tak dekho 👀": Karan's shock turns proud 🥹 =================
addScene('c3', 'c4', {
  svg: `<rect width="${W}" height="${H}" fill="#FCE9C8"/>` + rosettes('s2r', 540, 860, .16, '#EFCB8B') + stand('s2k', KA, 540, feet(.82), .82) + EMO('s2a', 765, 590, '😳', 96) + EMO('s2b', 765, 590, '🥹', 96),
  html: LBL('c3', 'Phir jo hua… <span class="hl">END</span> tak dekho 👀', '', 340, 52),
  noWm: true, cam: [1, 1.06], fy: 820, capY: 1300,
  upd(t) { const p = t > T('c3') + 1.2; tf($('s2r'), 540, 860, 1, t * 8); life('s2k', t, { mouth: p ? 'grin' : 'shock', brows: 'up', look: [0, p ? -.3 : 0], tilt: p ? Math.sin(t * 3) * 5 : 0, L: p ? CLASP : EARH, hL: 'open', R: p ? CLASP : EARH, hR: 'open', seed: 23 }); popIn('s2a', t, T('c3')); if (p) op($('s2a'), 0); popIn('s2b', t, T('c3') + 1.2); }
});

// ================= S3 the call: split screen, Nisha and a renter — "Size M… 15 ko chahiye? 📞" =================
addScene('c4', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/><path d="M0,0 H600 L480,${H} H0 Z" fill="#FCE9C8"/><path d="M600,0 L480,${H}" stroke="#fff" stroke-width="16"/>` + stand('s3n', NI, 265, feet(.82), .82) + `<g id="s3p">${PHONE}</g>` + stand('s3r', RENT_GIRLS_SM[0], 810, feet(.8), .8) + `<g id="s3q">${PHONE}</g>` + EMO('s3e', 540, 640, '📞', 80),
  html: BUB(540, 380, 'c4', 'Size <b>M</b>… 15 ko chahiye? 👗', 50, 'c4+2.75') + BUB(540, 380, 'c4+2.75', '<b>BOOKING</b> ho jayegi! ✓', 54),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    const A = life('s3n', t, { mouth: talkMouth(t, true), brows: 'up', look: [.6, 0], tilt: Math.sin(t * 2.4) * 4, R: EARH, hR: 'fist', L: [90, -100 + Math.sin(t * 4) * 16], hL: 'open', seed: 7 }); ear('s3p', 's3n', A.hr);
    const B = life('s3r', t, { mouth: 'grin', brows: 'up', look: [-.5, 0], tilt: Math.sin(t * 5) * 4, L: EARH, hL: 'fist', R: [60, -110], hR: 'open', seed: 31 }); ear('s3q', 's3r', B.hl); popIn('s3e', t, T('c4')); tf($('s3e'), 0, 0, 1, Math.sin(t * 24) * 7);
  }
});

// ================= S4 the diary: names, dates ✓ and "Payment received ✓" =================
addScene('c5', 'c6', {
  svg: `<rect width="${W}" height="${H}" fill="#F6E6CC"/>${rosettes('s4r', 640, 860, .13, '#E3C592')}<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#E3C69B"/><path d="M0,${FLOOR} H${W}" stroke="${OL}" stroke-width="5"/><g transform="translate(700,800) scale(.76)">${diaryPageSVG('s4p', 'Clients', [[LEHH(0, 122), 'Riya', '15 January'], [LEHH(1, 122), 'Krupa', '22 January'], [OUT_DI(4, 122), 'Meera', '28 January']])}</g>` + stand('s4n', NI, 180, feet(.74), .74) +
    `<g transform="translate(560,1125)"><g id="s4m" opacity="0"><rect x="-270" y="-50" width="540" height="100" rx="30" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="-212" r="32" fill="${C.emerald}"/><path d="M-226,0 l11,12 l19,-24" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><text x="-160" y="14" font-family="Inter" font-weight="900" font-size="39" fill="${C.text}">Payment received</text></g></g>`,
  html: LBL('c5', 'Naam, <span class="hl">DATES</span>… sab likha 📒', 'c5+2', 340, 50) + LBL('c5+2', 'Har hafte <span class="hl">PAYMENT!</span> 💰', '', 340, 54),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1310,
  upd(t) { tf($('s4r'), 640, 860, 1, t * 4); [0, 1, 2].forEach(i => { op($('s4p-r' + i), P(t, T('c5') + .1 + i * .5, .2)); popIn('s4p-k' + i, t, T('c5') + .45 + i * .5); }); popIn('s4m', t, T('c5') + 2.4); life('s4n', t, { mouth: talkMouth(t, t < T('c6') - .3), brows: 'up', look: [.9, 0], tilt: Math.sin(t * 2.4) * 3, R: [66, -90], hR: 'point', L: [9, -14], seed: 7 }); }
});

// ================= S5 Karan whispers to Mummy, proud 🥹; Saas: "Toh PARTY toh banti hai! 🎉" =================
addScene('c6', 'c8', {
  svg: HOME('s5h') + stand('s5k', KA, 315, feet(.84), .84) + stand('s5s', SA, 770, feet(.84), .84) + EMO('s5a', 540, 560, '🥹', 64) + confettiSVG('s5c', 30),
  html: BUB(540, 375, 'c6', '🤫 Mummy… Nisha ne <b>NAUKRI</b> join kar li!', 42, 'c6+3.4') + BUB(540, 375, 'c6+3.4', 'Shayad <b>SHARMA</b> rahi hai batane mein 🥹', 42, 'c7') + BUB(540, 375, 'c7+0.6', 'Toh <b>PARTY</b> toh banti hai! 🎉', 54),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    const s = t >= T('c7'); life('s5k', t, { mouth: s ? 'grin' : talkMouth(t, t > T('c6') + 1), brows: 'up', look: [.9, 0], tilt: s ? Math.sin(t * 6) * 4 : 8, R: s ? CLASP : [58, 118], hR: 'open', L: s ? CLASP : [9, -14], hL: 'open', seed: 23 });
    life('s5s', t, { mouth: s ? talkMouth(t, t < T('c8') - .2) : t > T('c6') + 2.4 ? 'grin' : 'o', brows: 'up', look: [-.8, 0], tilt: s ? Math.sin(t * 6) * 5 : -5, L: s ? [118, 42 + Math.sin(t * 8) * 14] : CLASP, hL: 'open', R: s ? [118, 42 - Math.sin(t * 8) * 14] : CLASP, hR: 'open', seed: 41 });
    popIn('s5a', t, T('c6') + 1.6); if (s) op($('s5a'), 0); confettiFall('s5c', t, T('c7') + 1.2, 30, W, 1100);
  }
});

// ================= S6 the family group chat: everyone is invited =================
addScene('c8', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/>${rosettes('s6r', 700, 850, .14, '#BFDDEE')}${stand('s6k', KA, 205, feet(.76), .76)}<g transform="translate(700,850) scale(.72)">${phoneSVG('s6p', 0, 0, 560, 1000, groupChatScreen('Khaandan 👨‍👩‍👧‍👦', 'Poora parivaar', [
    { me: true, lines: ['Sab aaj shaam aao!', 'Nisha ki NEW JOB', 'party hai 🎉'], fs: 34, at: 'c8+0.1' }, { who: 'Mausi', col: '#6A3FA0', lines: ['Congrats Nisha!! 🎊'], fs: 32, at: 'c8+0.7' }, { who: 'Chachi', col: '#C9547D', lines: ['Hum aa rahe hain! 🥳'], fs: 32, at: 'c8+1.1' }, { who: 'Dadaji', col: '#1F7A4D', lines: ['Khoob tarakki karo 🙏'], fs: 32, at: 'c8+1.5' }, { who: 'Chacha', col: '#B36B12', lines: ['Cake main laaunga 🎂'], fs: 32, at: 'c8+1.8' }]))}</g>`,
  html: LBL('c8', '<span class="hl">POORA KHAANDAN</span> invited 😳', '', 330, 50),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) { tf($('s6r'), 700, 850, 1, t * 6); life('s6k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: [90, -100], hR: 'point', L: [9, -14], hL: 'fist', seed: 23 }); }
});

// ================= S7 comments — "Bina pooche poori PLANNING? 👇" =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FCE9C8"/>` + rosettes('s7r', 540, 900, .16, '#EFCB8B') + stand('s7y', NI, 220, feet(.76), .76) + `<g transform="translate(560,0)">${commentChipsSVG('s7c', ['Husband 😂', 'Mummy 🙈', 'Saare 😭', 'Main khud 🤭'])}</g>`,
  html: LBL('c9', 'Bina pooche poori <span class="hl">PLANNING?</span> 👇', '', 340, 48),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s7r'), 540, 900, 1, t * 6); commentChips('s7c', 4, t, T('c9') + .2, .6, -60, 1080); life('s7y', t, { mouth: talkMouth(t, t < T('c10') - .3), brows: 'up', look: [.3, 0], L: [9, -14], R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S8 the party: crowd, balloons, the NEW JOB cake; Nisha 😳 =================
addScene('c10', 'c11', {
  svg: jobPartyBG('s8b') + CROWD('s8c', [375, 510, 645, 780, 60]) + stand('s8n', NI, 215, feet(.76), .76) + stand('s8k', KA, 900, feet(.76), .76) + `<g transform="translate(555,1075) scale(1,.55)">${roundTableSVG(0, 0, 440).replace(/<rect x="-20" y="-70".*$/, '</g>')}</g>` + `<g transform="translate(555,1062) scale(.92)"><g id="s8q">${jobCakeSVG()}</g></g>` + confettiSVG('s8f', 40),
  html: LBL('c10', 'Ghar aayi toh… 🎈', 'c10+0.95', 360, 54) + LBL('c10+0.95', 'Cake pe: <span class="hl">"NEW JOB, NISHA!"</span> 🎂', '', 360, 47),
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1330,
  upd(t) {
    crowdUp('s8c', 5, t); confettiFall('s8f', t, T('c10') + .3, 40, W, 1150); tf($('s8q'), 0, 0, 1 + Math.max(0, Math.sin((t - T('c10')) * 4)) * .02); tf($('s8b-b1'), 0, Math.sin(t * 2) * 8, 1, Math.sin(t * 1.6) * 3); tf($('s8b-b2'), 0, Math.sin(t * 2 + 1) * 8, 1, Math.sin(t * 1.6 + 1) * 3);
    life('s8n', t, { mouth: 'shock', brows: 'up', look: [.7, .3], tilt: Math.sin(t * 3) * 3, L: EARH, hL: 'open', R: EARH, hR: 'open', seed: 7 }); life('s8k', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 6) * 4, L: [80, -40], hL: 'open', R: [118, 42 + Math.sin(t * 8) * 14], hR: 'open', seed: 23 });
  }
});

// ================= S9 Karan, beaming: "Kaunsi COMPANY? Hum sab KHUSH hain! 🥹" =================
addScene('c11', 'c12', {
  svg: jobPartyBG('s9b', '') + CROWD('s9c', [90, 300, 540, 790, 985]) + stand('s9k', KA, 380, feet(.84), .84) + stand('s9n', NI, 740, feet(.8), .8),
  html: BUB(540, 380, 'c11+0.7', 'Batao na… kaunsi <b>COMPANY?</b>', 50, 'c11+2.5') + BUB(540, 380, 'c11+2.5', 'Hum sab bahut <b>KHUSH</b> hain! 🥹', 50),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { crowdUp('s9c', 5, t); life('s9k', t, { mouth: talkMouth(t, t > T('c11') + .6 && t < T('c12') - .2), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 5, R: [80, -30], hR: 'open', L: UP, hL: 'open', seed: 23 }); life('s9n', t, { mouth: t > T('c11') + 2.6 ? 'shy' : 'o', brows: 'worry', look: [-.7, 0], tilt: 6, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); }
});

// ================= S10 the laptop "? ? ?": Clients = RENTERS =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#E8F4EA"/>` + rosettes('s10r', 660, 860, .15, '#B9DCC0') + `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#CDE6D2"/><path d="M0,${FLOOR} H${W}" stroke="${OL}" stroke-width="5"/>` + deskSVG(715, 1050, 660) + `<g transform="translate(715,1034)"><g id="s10l">${laptopFrontSVG('s10s', laptopRentScreen('s10a', [[LEHH(0, 200), 'Peach lehenga'], [LEHH(1, 200), 'Emerald lehenga']]), .66)}</g></g>` + stand('s10n', NI, 180, feet(.78), .78) + EMO('s10e', 320, 560, '😌', 76),
  html: LBL('c12', 'Laptop <span class="hl">GHUMAYA…</span> 💻', 'c12+1.6', 340, 54) + LBL('c12+1.6', 'Clients = <span class="hl">RENTERS!</span> 👗', '', 340, 56),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) { tf($('s10r'), 660, 860, 1, t * 5); const k = P(t, T('c12') + .3, .6, E.out); $('s10l').setAttribute('transform', `scale(${Math.max(.06, k)},1)`); popIn('s10a-b0', t, T('c12') + 2.4); popIn('s10a-b1', t, T('c12') + 2.8); popIn('s10e', t, T('c12') + 1.7); life('s10n', t, { mouth: talkMouth(t, t < T('c13') - .2), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 3) * 4, R: [90, -110], hR: 'point', L: [9, -14], seed: 7 }); }
});

// ================= S11 "Company = meri ALMARI 😂": the almari with a company board =================
addScene('c13', 'c14', {
  svg: HOME('s11h') + `<g transform="translate(710,${FLOOR + 10}) scale(.88)">${openAlmariSVG('s11a', MINE(200))}</g><g transform="translate(710,575)"><g id="s11s">${companySignSVG('NISHA & CO.')}</g></g>` + stand('s11n', NI, 205, feet(.8), .8) + EMO('s11e', 352, 545, '😂', 66),
  html: LBL('c13', 'Company = meri <span class="hl">ALMARI!</span> 😂', '', 340, 54),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { popIn('s11s', t, T('c13') + .5); popIn('s11e', t, T('c13') + .9); life('s11n', t, { mouth: 'grin', brows: 'up', look: [.6, 0], tilt: Math.sin(t * 5) * 5, R: [80, -10], hR: 'open', L: [9, -14], hL: 'open', seed: 7 }); }
});

// ================= S12 Karan laughing: "Almari ka INCREMENT meri company se zyada?! 😂" =================
addScene('c14', 'c15', {
  svg: jobPartyBG('s12b', '') + CROWD('s12c', [90, 300, 540, 790, 985]) + stand('s12k', KA, 370, feet(.84), .84) + stand('s12n', NI, 735, feet(.8), .8),
  html: BUB(540, 380, 'c14+1', 'Teri almari ka <b>INCREMENT…</b> 📈', 50, 'c14+3') + BUB(540, 380, 'c14+3', 'Meri company se <b>ZYADA</b> hai?! 😂', 48),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) { crowdUp('s12c', 5, t, t < T('c14') + 2 ? { mouth: 'shock' } : {}); life('s12k', t, { mouth: talkMouth(t, t < T('c15') - .3) === 'smile' ? 'grin' : talkMouth(t, t < T('c15') - .3), brows: 'up', look: [.7, 0], tilt: Math.sin(t * 8) * 6, R: [84, -20], hR: 'open', L: CLASP, hL: 'open', seed: 23 }); life('s12n', t, { mouth: 'grin', brows: 'up', look: [-.6, 0], tilt: Math.sin(t * 6) * 4, L: [9, -14], R: [90, -120], hR: 'open', seed: 7 }); }
});

// ================= S13 Saas with an armful of sarees: "Party CANCEL nahi hogi! Meri sarees bhi list karo 😎" =================
addScene('c15', 'c16', {
  svg: jobPartyBG('s13b', '') + stand('s13k', KA, 175, feet(.68), .68) + stand('s13n', NI, 900, feet(.68), .68) + `<g id="s13w">` + stand('s13s', SA, 540, feet(.86), .86) + `<g id="s13p">${[['#7A4FA0', '#F2C14E'], ['#C0262D', '#F2C14E'], ['#2F8F9D', '#F2C14E'], ['#E8B23A', '#B3121E']].map(([c, b], i) => `<g transform="translate(${(i % 2 ? 6 : -6)},${-i * 32}) scale(.86,.42)">${foldedSilkSVG(c, b, 1)}</g>`).join('')}</g></g>` + EMO('s13e', 720, 640, '😎', 84) + confettiSVG('s13f', 36),
  html: BUB(540, 375, 'c15+1.9', 'Party <b>CANCEL</b> nahi hogi! 🎉', 52, 'c15+3.2') + BUB(540, 375, 'c15+3.2', 'Ab meri <b>SAREES</b> bhi list karo! 😎', 48),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1310,
  upd(t) {
    const x = lerp(-420, 0, P(t, T('c15'), 1.1, E.out)); tf($('s13w'), x, 0); const A = life('s13s', t, { mouth: talkMouth(t, t > T('c15') + 1.9 && t < T('c16') - .2), brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 41 }), a = toScene('s13s', A.hr), b = toScene('s13s', A.hl); tf($('s13p'), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 4);
    life('s13k', t, { mouth: 'grin', brows: 'up', look: [.8, 0], tilt: Math.sin(t * 6) * 4, L: [9, -14], R: [90, -120], hR: 'open', seed: 23 }); life('s13n', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], tilt: Math.sin(t * 5) * 4, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); popIn('s13e', t, T('c15') + 3.2); confettiFall('s13f', t, T('c15') + 1.9, 36, W, 1150);
  }
});

// ================= S14 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c16', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s14p', 0, 0, 560, 1000, outfitGridScreen('s14a', MINE(136)))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c16+0.92') + flash('s14fl'),
  html: LBL('c16', 'Woh <span class="hl">app</span>? 🤔', 'c16+0.92') + `<div class="title" style="top:340px;font-size:88px" data-t="c16+0.92">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 6; i++) op($('s14a-t' + i), 1); },
  upd(t) { tf($('s14r'), 540, 900, 1, t * 6); op($('s14a-real'), P(t, T('c16') + .92, .3)); flashAt('s14fl', t, T('c16') + .92, .6); }
});

// ================= S15 end card: Karan, Nisha, Saas; comment box types RENT; "Husband ko tag karo 😂" =================
addScene('c17', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s15r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s15k', KA, 225, feet(.7), .7) + stand('s15n', NI, 540, feet(.7), .7) + stand('s15s', SA, 855, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c17+0.3" data-k="pop">${commentBoxSVG('s15cb', 700)}</g></g>`,
  html: LBL('c17', 'Apne outfits <span class="hl">RENT</span> pe do, kamao 💃', 'c18', 320, 44) + LBL('c18', '<span class="hl">HUSBAND</span> ko tag karo 😂', '', 320, 54) + `<img id="s15wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s15wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { tf($('s15r'), 540, 900, 1, t * 6); life('s15k', t, { mouth: 'grin', brows: 'up', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, L: [9, -14], R: CLASP, hR: 'open', seed: 23 }); life('s15n', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); life('s15s', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, L: CLASP, hL: 'open', R: [9, -14], seed: 41 }); commentType('s15cb', t, T('c17') + 1.9, 'RENT', 700, 7); }
});
