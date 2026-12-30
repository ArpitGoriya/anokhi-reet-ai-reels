// ===== Pehli baar SAREE pehenni thi… 20 tutorials, 0 pleats 😭 (female: Isha, one voice) =====
// Isha (ISHA_PB), Mummy (MUMMY_PB), little sister (BEHEN_PB), Mausi (MAUSI_SW). App = "? ? ?" until the banner (c15).
// ₹49 = the real listing fee, okayed by Arpit (2026-12-30).
const IS = ISHA_PB.tee, IR = ISHA_PB.ready, MU = MUMMY_PB, SY = ['#E8B23A', '#C48F22', '#B3121E'];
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
const over = (x, sc, inner) => `<g transform="translate(${x},${feet(sc)}) scale(${sc})">${inner}</g>`; // drawn on top of a stand() person
const CAMPH = `<rect x="-28" y="-50" width="56" height="100" rx="11" fill="#23232B" stroke="${OL}" stroke-width="5"/><circle cx="-10" cy="-32" r="8" fill="#8FB4EC"/>`;
const PINKW = id => weddingThemeBG(id, 'marigold');

// ================= S1 hook: Isha tangled in 6 metres of saree, tutorial 20/20 on the bed, little sister filming =================
addScene(0, 'c3', {
  svg: HOME('s1h') + bedSVG(250, FLOOR - 60, 470, '#8FB4EC') + `<g transform="translate(300,${FLOOR - 175}) rotate(-5)"><g id="s1t">${tutorialPhoneSVG('20/20')}</g></g>` + stand('s1i', IS, 600, feet(.84), .84) + over(600, .84, `<g id="s1g">${tangleSVG('s1w', ...SY)}</g>`) + stand('s1b', BEHEN_PB, 945, feet(.6), .6) + `<g id="s1p">${CAMPH}</g>` + EMO('s1e', 425, 600, '😭', 78),
  html: `<div class="title" style="top:335px;font-size:62px" data-t="-1"><span class="g">20 TUTORIALS…</span><br>0 pleats 😭</div>`,
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1290,
  upd(t) {
    life('s1i', t, { mouth: t < .8 ? 'worry' : talkMouth(t, t < T('c3') - .2), brows: 'worry', look: [Math.sin(t * 2) * .6, .4], tilt: Math.sin(t * 3) * 5, L: [110, -190 + Math.sin(t * 6) * 16], hL: 'open', R: [110, -180 - Math.sin(t * 6) * 16], hR: 'open', seed: 7 });
    tf($('s1g'), 0, 0, 1, Math.sin(t * 3) * 1.2); tf($('s1w-pallu'), 0, 0, 1, Math.sin(t * 4) * 3); tf($('s1t'), 0, 0, 1 + Math.max(0, Math.sin(t * 5)) * .04);
    const B = life('s1b', t, { mouth: 'grin', brows: 'up', look: [-.8, -.3], tilt: Math.sin(t * 8) * 3, L: [70, -160], hL: 'fist', R: [9, -14], seed: 23 }); atHand('s1p', 's1b', B.hl, -4, -20, -6, .72); popIn('s1e', t, T('c2') + 2);
  }
});

// ================= S2 comedy: spinning, pallu one way, pleats the other 😩 =================
addScene('c3', 'c4', {
  svg: HOME('s2h') + `<g transform="translate(230,${FLOOR + 30})"><g id="s2k" opacity="0">${sareePileSVG(...SY)}</g></g><g id="s2s">` + stand('s2i', IS, 540, feet(.86), .86) + over(540, .86, tangleSVG('s2w', ...SY)) + `</g>` + EMO('s2e', 330, 610, '😩', 80) + `<g id="s2a" opacity="0"><path d="M880,760 h90 m-32,-30 l34,30 l-34,30" fill="none" stroke="${C.red}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g><g id="s2b" opacity="0"><path d="M200,1010 h-90 m32,-30 l-34,30 l34,30" fill="none" stroke="${C.red}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  html: BUB(540, 380, 'c3', '<b>PALLU</b> idhar, <b>PLEATS</b> udhar! 😩', 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    const u = t - T('c3'), q = Math.cos(u * 5.2), k = u < 2.4 ? (Math.abs(q) < .25 ? .25 * (q < 0 ? -1 : 1) : q) : 1; $('s2s').setAttribute('transform', `translate(${540 - 540 * k},0) scale(${k},1)`);
    life('s2i', t, { mouth: u > 2.4 ? 'worry' : 'shock', brows: 'worry', look: [0, .3], tilt: Math.sin(t * 5) * 6, L: [120, -150], hL: 'open', R: [120, -150], hR: 'open', seed: 7 }); tf($('s2w-pallu'), 0, 0, 1, Math.sin(t * 7) * 6);
    op($('s2a'), P(t, T('c3') + .3, .2)); op($('s2b'), P(t, T('c3') + 1.3, .2)); popIn('s2k', t, T('c3') + 1.3); popIn('s2e', t, T('c3') + 2.5);
  }
});

// ================= S3 Mummy drapes it three times, it falls three times ❌❌❌; then "2 GHANTE ⏰" =================
addScene('c4', 'c6', {
  svg: HOME('s3h') + `<g id="s3f">` + stand('s3i', IS, 320, feet(.82), .82) + `<g transform="translate(320,${FLOOR + 48})"><g id="s3k">${sareePileSVG(...SY)}</g></g></g><g id="s3o">` + stand('s3t', ISHA_PB.tried, 320, feet(.82), .82) + `</g>` + stand('s3m', MU, 840, feet(.84), .84) +
    [0, 1, 2].map(i => `<g transform="translate(${400 + i * 140},480)"><g id="s3x${i}" opacity="0"><circle r="50" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M-20,-20 L20,20 M20,-20 L-20,20" stroke="#D9363E" stroke-width="15" stroke-linecap="round"/></g></g>`).join('') + `<g transform="translate(575,560) scale(.8)"><g id="s3c" opacity="0">${countdownClockSVG('s3cc', '2 GHANTE', 92)}</g></g>`,
  html: LBL('c4', 'Mummy ki koshish: <span class="hl">3 BAAR</span> 💪', 'c5', 340, 50) + LBL('c5', 'Shaadi mein sirf <span class="hl">2 GHANTE!</span> ⏰', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    const u = t - T('c4'), n = Math.min(2, Math.floor(u / 1.05)), v = u - n * 1.05, on = u < 3.15 && v > .12 && v < .72; op($('s3o'), on ? 1 : 0); op($('s3f'), on ? 0 : 1); const c5 = t >= T('c5');
    [0, 1, 2].forEach(i => { popIn('s3x' + i, t, T('c4') + i * 1.05 + .72); if (c5) op($('s3x' + i), 0); }); tf($('s3k'), 0, 0, .8, 0); popIn('s3c', t, T('c5')); if (c5) tf($('s3c'), 0, 0, P(t, T('c5'), .3, E.back), Math.sin(t * 26) * 4);
    const sad = { mouth: c5 ? 'shock' : 'worry', brows: 'worry', look: [.5, .5], tilt: Math.sin(t * 5) * 4, L: [c5 ? 60 : 9, c5 ? -260 : -14], hL: 'open', R: [c5 ? 60 : 9, c5 ? -260 : -14], hR: 'open', seed: 7 }; life('s3i', t, sad); life('s3t', t, { mouth: 'grin', brows: 'up', look: [0, .4], tilt: 0, L: [70, -60], hL: 'open', R: [70, -60], hR: 'open', seed: 7 });
    life('s3m', t, { mouth: on ? 'smile' : c5 ? 'worry' : 'o', brows: on ? 'up' : 'worry', look: [-.8, .2], tilt: Math.sin(t * 4) * 4, L: c5 ? [50, -120] : [150, -90 + Math.sin(t * 14) * 18], hL: 'open', R: [60, -100], hR: 'open', seed: 41 });
  }
});

// ================= S4 comments — "Pehli saree ki kahaani? 👇" =================
addScene('c6', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/>` + rosettes('s4r', 540, 900, .14, '#BFDDEE') + stand('s4y', IS, 220, feet(.76), .76) + `<g transform="translate(560,0)">${commentChipsSVG('s4c', ['Khul gayi 😭', 'Mummy ne baandhi 🙈', 'Abhi tak nahi pehni 😂', '10 safety pins 🧷'])}</g>`,
  html: LBL('c6', 'Aapki <span class="hl">PEHLI SAREE</span> ki kahaani? 👇', '', 340, 45),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s4r'), 540, 900, 1, t * 6); commentChips('s4c', 4, t, T('c6') + .1, .5, -60, 1080); life('s4y', t, { mouth: talkMouth(t, t < T('c7') - .4), brows: 'up', look: [.3, 0], L: [9, -14], R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S5 the app "? ? ?": a ready-to-wear saree, pleats ✓ pallu ✓ Rent ✓ =================
addScene('c7', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FCE6EB"/>${rosettes('s5r', 690, 860, .16, '#F1B9C6')}${stand('s5i', IS, 205, feet(.76), .76)}<g transform="translate(700,850) scale(.72)">${phoneSVG('s5p', 0, 0, 560, 1000, readySareeScreen('s5a', '#F4A9BC', '#DB8499', '#FFF1D6'))}</g>` + EMO('s5e', 330, 580, '💡', 84),
  html: LBL('c7', '<span class="hl">READY-TO-WEAR</span> saree?! 😍', '', 330, 52),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) { tf($('s5r'), 690, 860, 1, t * 6); popIn('s5e', t, T('c7') + 1.2); op($('s5a-t0'), P(t, T('c8') + .2, .2)); op($('s5a-t1'), P(t, T('c8') + 1.45, .2)); op($('s5a-rent'), P(t, T('c8') + 2.05, .15)); life('s5i', t, { mouth: talkMouth(t, t < T('c9') - .2), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 3) * 3, R: [100, -80], hR: 'point', L: [9, -14], seed: 7 }); }
});

// ================= S6 "2 MINUTE ⏱️": on in one move ✨ =================
addScene('c9', 'c10', {
  svg: HOME('s6h') + `<circle cx="470" cy="880" r="400" fill="url(#glow)" opacity=".6"/><g id="s6a">` + stand('s6i', IS, 460, feet(.86), .86) + `</g><g id="s6b" opacity="0">` + stand('s6j', IR, 460, feet(.86), .86) + `</g><g transform="translate(860,760) scale(1.25)">${stopwatchSVG('s6w')}</g>` + sparks([[190, 620], [720, 560], [200, 1010], [740, 1060]], 'c9+0.75') + flash('s6f'),
  html: LBL('c9', 'Sirf <span class="hl">2 MINUTE</span> ⏱️', 'c9+1.2', 340, 58) + LBL('c9+1.2', '<span class="hl">READY!</span> ✨', '', 340, 64),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    const a = T('c9') + .6, on = t >= a, k = clamp((t - T('c9')) / 1.2); op($('s6a'), on ? 0 : 1); op($('s6b'), on ? 1 : 0); flashAt('s6f', t, a); $('s6w-n').textContent = k < 1 ? `${Math.min(1, Math.floor(k * 2))}:${String(Math.floor(k * 120) % 60).padStart(2, '0')}` : '2:00'; tf($('s6w-h'), 0, 0, 1, k * 720);
    life('s6i', t, { mouth: 'grin', brows: 'up', look: [0, .3], tilt: Math.sin(t * 9) * 5, L: [100, -150], hL: 'open', R: [100, -150], hR: 'open', seed: 7 }); life('s6j', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3) * 5, L: [9, -14], hL: 'open', R: [100, -110], hR: 'open', seed: 7 });
  }
});

// ================= S7 the wedding: Mausi "Itni PERFECT saree kisne baandhi? 😍" — "KISI ne nahi! 😌" =================
addScene('c10', 'c12', {
  svg: PINKW('s7b') + stand('s7i', IR, 330, feet(.84), .84) + stand('s7m', MAUSI_SW, 770, feet(.82), .82) + EMO('s7e', 550, 610, '😍', 78) + EMO('s7g', 550, 610, '😌', 78),
  html: BUB(540, 380, 'c10+0.6', 'Itni <b>PERFECT</b> saree kisne baandhi?', 45, 'c11') + BUB(540, 380, 'c11+0.5', '<b>KISI NE NAHI!</b> 😌', 60),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) {
    const a = t >= T('c11'); life('s7i', t, { mouth: a ? (t > T('c11') + 1.3 ? 'smirk' : talkMouth(t, true)) : 'smile', brows: 'up', look: [a ? .5 : .8, 0], tilt: a ? 6 : Math.sin(t * 2) * 3, L: [9, -14], hL: 'open', R: a ? [90, -140] : [9, -14], hR: 'open', closed: false, seed: 7 });
    life('s7m', t, { mouth: a ? 'shock' : talkMouth(t, t > T('c10') + 1.3), brows: 'up', look: [-.8, a ? 0 : .3], tilt: Math.sin(t * 3) * 4, L: a ? [50, -190] : [110, -90], hL: a ? 'open' : 'point', R: [9, -14], seed: 41 }); popIn('s7e', t, T('c10') + 1.5); if (a) op($('s7e'), 0); popIn('s7g', t, T('c11') + .7);
  }
});

// ================= S8 the almari: four folded sarees, "Kabhi bandhi hi nahi 😅" =================
addScene('c12', 'c13', {
  svg: HOME('s8h') + `<g transform="translate(700,${FLOOR + 10})">${foldedAlmariSVG('s8a', SAR_PB)}</g>` + stand('s8i', IS, 215, feet(.8), .8) + EMO('s8e', 352, 545, '😅', 64),
  html: LBL('c12', 'Meri almari: <span class="hl">4 SAREES</span> 🥻', 'c12+3', 340, 50) + BUB(540, 380, 'c12+3', 'Mujhse kabhi <b>BANDHI</b> hi nahi! 😅', 47),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) { [0, 1, 2, 3].forEach(i => { const f = t - (T('c12') + 2.05 + i * .16); tf($('s8a-f' + i), 0, f > 0 && f < .35 ? -Math.sin(f / .35 * Math.PI) * 24 : 0, 1); }); popIn('s8e', t, T('c12') + 3.1); life('s8i', t, { mouth: talkMouth(t, t < T('c13') - .2), brows: t > T('c12') + 3 ? 'worry' : 'up', look: [.8, 0], tilt: Math.sin(t * 2.4) * 4, R: [100, -100], hR: t > T('c12') + 3 ? 'open' : 'point', L: [9, -14], seed: 7 }); }
});

// ================= S9 the same app: her four sarees, Listed ✓ × 4 =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/>${rosettes('s9r', 690, 860, .14, '#BFDDEE')}${stand('s9i', IS, 205, feet(.76), .76)}<g transform="translate(700,850) scale(.72)">${phoneSVG('s9p', 0, 0, 560, 1000, sareeRowsScreen('s9a', SAR_PB, 'Listed ✓'))}</g>` + EMO('s9e', 330, 580, '💛', 78),
  html: LBL('c13', '<span class="hl">LISTED ✓</span> × 4 📱', 'c13+1.75', 340, 58) + LBL('c13+1.75', 'Jinko <span class="hl">BAANDHNI</span> aati hai, unke liye 💛', '', 340, 41),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  init() { for (let i = 0; i < 4; i++) op($('s9a-r' + i), 1); },
  upd(t) { tf($('s9r'), 690, 860, 1, t * 6); for (let i = 0; i < 4; i++) op($('s9a-b' + i), P(t, T('c13') + .3 + i * .28, .15)); popIn('s9e', t, T('c13') + 1.9); life('s9i', t, { mouth: talkMouth(t, t < T('c14') - .2), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 2.4) * 3, R: [100, -80], hR: 'point', L: [9, -14], seed: 7 }); }
});

// ================= S10 Mummy, proud, hand on Isha's shoulder =================
addScene('c14', 'c15', {
  svg: HOME('s10h') + stand('s10i', IS, 385, feet(.82), .82) + stand('s10m', MU, 680, feet(.86), .86) + EMO('s10e', 215, 640, '😄', 78),
  html: BUB(540, 375, 'c14', 'Chalo… meri beti ki <b>SAREES</b> 🥻', 48, 'c14+2.2') + BUB(540, 375, 'c14+2.2', 'Kisi aur ki shaadi mein <b>PERFECT!</b> 😄', 45),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { life('s10m', t, { mouth: talkMouth(t, t > T('c14') + .7 && t < T('c15') - .3), brows: 'up', look: [-.6, 0], tilt: Math.sin(t * 2.6) * 4, L: [118, -190], hL: 'open', R: [80, -130 + Math.sin(t * 5) * 12], hR: 'open', seed: 41 }); life('s10i', t, { mouth: 'grin', brows: 'up', look: [.7, 0], tilt: Math.sin(t * 6) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); popIn('s10e', t, T('c14') + 2.2); }
});

// ================= S11 the banner + reveal: Anokhi Reet, list your outfit, ₹49 per outfit =================
addScene('c15', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s11r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="480" fill="url(#glow)" opacity=".45"/><g transform="translate(540,880)"><g id="s11b">${feeBannerSVG('s11f')}<g id="s11o">${[1, 0, 4].map((k, i) => `<g transform="translate(${(i - 1) * 200},-80)">${OUT_DI(k, 250)}</g>`).join('')}</g></g></g>` + sparks([[110, 560], [970, 560], [110, 1230], [970, 1230]], 'c15+2.4') + flash('s11fl'),
  html: LBL('c15', 'Ab <span class="hl">AAP BHI!</span> 🫵', 'c15+1.35', 360, 58) + `<div class="title" style="top:330px;font-size:92px" data-t="c15+1.35">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1330,
  upd(t) { tf($('s11r'), 540, 900, 1, t * 6); const k = P(t, T('c15'), .45, E.back); tf($('s11b'), 0, lerp(-500, 0, k), 1, Math.sin(t * 2) * .8); const a = T('c15') + 2.5; popIn('s11f-fee', t, a); op($('s11o'), t < a ? 1 : 0); if (t > a + .4) tf($('s11f-fee'), 0, 0, 1 + Math.sin((t - a) * 5) * .025); flashAt('s11fl', t, T('c15') + 1.35, .5); }
});

// ================= S12 end card: Isha in the pink saree and Mummy; comment box types RENT =================
addScene('c16', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s12r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s12s', IR, 360, feet(.72), .72) + stand('s12m', MU, 730, feet(.72), .72) + `<g transform="translate(540,470)"><g data-t="c16+0.3" data-k="pop">${commentBoxSVG('s12cb', 700)}</g></g>`,
  html: LBL('c16', 'Outfit chahiye ya <span class="hl">RENT</span> pe dena hai? 👗', 'c17+0.2', 320, 42) + LBL('c17+0.2', '<span class="hl">PEHLI SAREE</span> wali dost ko tag karo 😂', '', 320, 41) + `<img id="s12wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s12wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { tf($('s12r'), 540, 900, 1, t * 6); life('s12s', t, { mouth: 'grin', brows: 'up', look: [.3, 0], tilt: Math.sin(t * 2) * 3, L: [100, -110], hL: 'open', R: [9, -14], seed: 7 }); life('s12m', t, { mouth: 'grin', brows: 'up', look: [-.3, 0], tilt: Math.sin(t * 2.4) * 3, L: [9, -14], R: [90, -110], hR: 'open', seed: 41 }); commentType('s12cb', t, T('c17') - .1, 'RENT', 700, 7); }
});
