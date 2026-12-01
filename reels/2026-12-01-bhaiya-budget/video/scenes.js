// ===== Bhaiya ki shaadi, mera budget sirf ₹3,000 (home + the four functions; male voice) =====
// Open loops: "end mein Papa ne jo kiya" and "asli twist"; the app stays "? ? ?" until the CTA names Anokhi Reet.
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const banner = (id, x, y, at, txt, fill = '#C0262D', col = '#fff', w = 900, rot = -4, out = '', fs = 56) => `<g transform="translate(${x},${y}) rotate(${rot})"><g id="${id}" data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>` +
  `<rect x="${-w / 2}" y="-52" width="${w}" height="104" rx="8" fill="${fill}" stroke="${OL}" stroke-width="6"/>` +
  `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}" stroke="${OL}" stroke-width="${col === '#fff' ? 8 : 0}" paint-order="stroke">${txt}</text></g></g>`;
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
const FNS = [['haldi', 'HALDI 💛', 'peela kurta', AMAN.haldi], ['mehendi', 'MEHENDI 💚', 'hara kurta', AMAN.mehendi], ['sangeet', 'SANGEET 💜', 'Indo-western', AMAN.sangeet], ['shaadi', 'SHAADI ❤️', 'sherwani', AMAN.shaadi]];
const OLD_SHERWANI = (sc = 1) => `<g transform="scale(${sc})">${kidOutfitSVG('sherwani', '#F2E2C4', '#C9A24A')}</g>`;

// ================= S1 hook: Aman, an empty wallet (a moth flies out), the 4-function list — "4 FUNCTION · ₹3,000 BUDGET 😭" =================
addScene(0, 'c4', {
  svg: homeBG('s1', { noClock: true }) + stand('s1a', AMAN.home, 400, feet(.84), .84) + `<g id="s1w">${walletSVG('s1wl')}</g>` +
    `<g transform="translate(800,860)"><g data-t="c1+0.4" data-k="pop">${todoListSVG('Bhaiya ki shaadi', ['Haldi 💛', 'Mehendi 💚', 'Sangeet 💜', 'Shaadi ❤️'])}</g></g>` +
    banner('s1b', 540, 420, 'c3', '4 FUNCTION · ₹3,000 BUDGET 😭', '#C0262D', '#fff', 960, -3, '', 50),
  html: UDA(540, 540, 'c3+0.4'),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1320,
  upd(t) {
    const broke = t > T('c2');
    const B = life('s1a', t, { mouth: broke ? 'worry' : 'smile', brows: broke ? 'worry' : 'up', look: broke ? [.3, .6] : [0, 0], sweat: t > T('c3') ? .7 : 0, R: [120, -40], hR: 'open', L: [9, -14], seed: 1 });
    atHand('s1w', 's1a', B.hr, 10, -40, 0, .6);
    walletMoth('s1wl', t, T('c2') + .3);
  }
});

// ================= S2 "Papa ko bhejoge 😄" — Aman grins, Papa reads the paper behind him =================
addScene('c4', 'c7', {
  svg: homeBG('s2', { noClock: true }) + stand('s2p', PAPA_A, 800, feet(.74), .74) + `<g id="s2np"><rect x="-90" y="-70" width="180" height="140" rx="6" fill="#F4F1EA" stroke="${OL}" stroke-width="4"/>` +
    [...Array(5)].map((_, i) => `<path d="M-70,${-44 + i * 24} H70" stroke="#A9A39A" stroke-width="7"/>`).join('') + `</g>` + stand('s2a', AMAN.home, 400, feet(.86), .86),
  html: pillH(540, 340, 'c4+0.2', '<span class="hl">Papa ko</span> bhejoge 😄', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    life('s2a', t, { speak: true, brows: 'up', look: [0, 0], tilt: 4, R: [70, -60], L: [70, -60], hR: 'open', hL: 'open', seed: 1 });
    const P = life('s2p', t, { mouth: 'flat', brows: 'norm', look: [-.3, .4], R: [60, -110], L: [60, -110], hR: 'open', hL: 'open', seed: 4 });
    atHand('s2np', 's2p', P.hr, -60, -30, 0, .9);
  }
});

// ================= S3 four functions, four looks: a 2×2 comic grid; Bhaiya waves in the SHAADI panel =================
const PAN = [[80, 410], [560, 410], [80, 870], [560, 870]];
addScene('c7', 'c9', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3DA"/>` + FNS.map(([k, lab], i) => {
    const [x, y] = PAN[i], inner = `<g transform="translate(${x - 17},${y - 224}) scale(.44)">${functionBG(k, 's3f' + i)}</g>` +
      (i === 3 ? stand('s3g', BHAIYA_G, x + 220, y + 200, .4) : `<g transform="translate(${x + 220},${y + 180})">${kidOutfitSVG(i === 2 ? 'bandhgala' : 'kurta', FNS[i][3].top, FNS[i][3].topD)}</g>`);
    return `<g data-t="c7+${(i * .45).toFixed(2)}" data-k="pop">${comicPanel('s3p' + i, x, y, 440, 440, '#fff', inner)}` +
      `<g transform="translate(${x + 220},${y + 400})"><rect x="-150" y="-30" width="300" height="60" rx="30" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${lab}</text></g></g>`;
  }).join(''),
  html: pillH(540, 340, 'c8', 'Har function, <span class="hl">alag look</span>', 'gold'),
  noWm: true, cam: [1, 1.02], fy: 900, capY: 1420,
  upd(t) { life('s3g', t, { mouth: 'grin', brows: 'up', look: [0, 0], R: WAVE(t, T('c8')), hR: 'open', L: [9, -14], seed: 2 }); }
});

// ================= S4 the mall: a kurta rack; Aman flips the price tag — ₹4,000 😱 =================
addScene('c9', 'c11', {
  svg: showroomBG('s4') + rackSVG('s4r', 700, 760, [{ k: 's', c: '#F7D23A', d: '#D9A52E' }, { k: 's', c: '#5E9C4A', d: '#467A36' }, { k: 's', c: '#6E3FA0', d: '#55307E' }, { k: 's', c: '#8E1B22', d: '#6E1418' }], 460) +
    stand('s4a', AMAN.home, 300, feet(.84), .84) + priceTag('s4t', '₹4,000', 620, 1000, 'c10+0.2', { fs: 44, fill: '#FFF3C4' }) + burst(300, 470, 'c10+0.6', '😱', '#fff', 70, 70, -6),
  html: UDA(700, 1270, 'c10+0.4'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380,
  upd(t) {
    const shock = t > T('c10') + .4;
    life('s4a', t, { mouth: shock ? 'shock' : 'smile', brows: 'up', look: [.8, .2], sweat: shock ? .8 : 0, R: shock ? THINK : [150, -40], hR: 'open', L: shock ? THINK : [9, -14], hL: 'open', y: hop(t, T('c10') + .4), seed: 1 });
  }
});

// ================= S5 ask: "Aapka shaadi outfit budget kitna hai? 👀" — bubbles ₹2,000 😅 · ₹5,000 · ₹0 😭 =================
const ANS = [['₹2,000 😅', 250, 760, 'c12'], ['₹5,000', 830, 700, 'c12+0.5'], ['₹0 😭', 300, 980, 'c13']];
addScene('c11', 'c14', {
  svg: homeBG('s5', { noClock: true }) + `<rect width="${W}" height="${H}" fill="#FFF3DA" opacity=".5"/>` + bust('s5a', AMAN.home, 600, 1960, 1.15),
  html: `<div class="pill maroon" style="left:540px;top:380px;font-size:42px;white-space:normal;width:880px;text-align:center" data-t="c11">Aapka <span class="hl">shaadi outfit budget</span> kitna hai? 👀</div>` +
    ANS.map(([n, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:48px;padding:16px 30px;white-space:nowrap" data-t="${at}">💬 ${n}</div>`).join(''),
  noWm: true, cam: [1, 1.05], fy: 1100, capY: 1180,
  upd(t) { life('s5a', t, { pivot: 0, speak: true, brows: 'up', look: [0, 0], R: t > T('c13') ? [100, -170] : [9, -14], hR: 'point', tilt: Math.sin(t * 3) * 3, seed: 1 }); }
});

// ================= S6 "Lekin asli twist abhi baaki hai" =================
addScene('c14', 'c16', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s6r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c14+0.2'),
  html: `<div class="title" style="top:860px;font-size:150px" data-t="c14">Asli<br><span class="g">TWIST!</span> 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s6r'), 540, 860, 1, t * 8); }
});

// ================= S7 the phone (app hidden "? ? ?"): 4 outfit cards get a ✓; the budget meter fills to ₹3,000 ✓ =================
const lookScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  FNS.map(([k, lab, , o], i) => { const x = -125 + (i % 2) * 250, y = -230 + (i / 2 | 0) * 330;
    return `<g transform="translate(${x},${y})"><g data-t="c17+${(i * .3).toFixed(2)}" data-k="pop"><rect x="-110" y="-140" width="220" height="290" rx="18" fill="#fff" stroke="#E6D6CF" stroke-width="4"/>` +
      `<g transform="translate(0,-10) scale(.8)">${kidOutfitSVG(i === 3 ? 'sherwani' : (i === 2 ? 'bandhgala' : 'kurta'), o.top, o.topD)}</g>` +
      `<text y="130" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${C.text}">${lab}</text>` +
      `<g transform="translate(80,-110)"><circle r="24" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#fff">✓</text></g></g></g>`; }).join('') +
  `<g transform="translate(0,410)">${budgetMeterSVG('s7m', 440, 'Budget')}</g>`;
addScene('c16', 'c19', {
  svg: homeBG('s7', { noClock: true }) + stand('s7a', AMAN.home, 290, feet(.8), .8) + `<g id="s7ph">${phoneBackSVG(.6)}</g>` +
    `<g transform="translate(740,820) scale(.66)"><g data-t="c16" data-k="pop">${phoneSVG('s7p', 0, 0, 560, 1000, lookScr)}</g></g>` + sparks([[560, 500], [980, 520]], 'c18'),
  html: pillH(540, 340, 'c18', '4 look · <span class="hl">Budget mein ✓</span>', 'gold') + UDA(740, 1290, 'c18+0.3'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1400,
  upd(t) {
    const B = life('s7a', t, { speak: true, brows: 'up', look: [.8, .2], R: [120, -60], hR: 'fist', L: t > T('c18') ? [100, -150] : [9, -14], hL: 'fist', tilt: t > T('c18') ? 5 : 0, seed: 1 });
    atHand('s7ph', 's7a', B.hr, 0, -60, 8);
    const k = clamp((t - T('c18')) / 1.2); budgetMeter('s7m', E.out(k) * .86, '₹3,000 ✓', 440);
  }
});

// ================= S8 montage: haldi → mehendi → sangeet → shaadi (beside Bhaiya), "WOW!" each time =================
const MON = ['c19', 'c20', 'c21', 'c22', 'c23'];
addScene('c19', 'c23', {
  svg: FNS.map(([k, lab, , o], i) => `<g id="s8g${i}" opacity="0">${functionBG(k, 's8f' + i)}` + (i === 3 ? stand('s8g', BHAIYA_G, 760, feet(.8), .8) : '') +
    stand('s8a' + i, o, i === 3 ? 330 : 540, feet(.86), .86) + burst(i % 2 ? 260 : 820, 520, `${MON[i]}+0.4`, 'WOW!', '#F7D23A', 80, 40, i % 2 ? -8 : 8) + `</g>`).join(''),
  html: FNS.map(([, lab], i) => pillH(540, 340, MON[i], lab, 'gold', `${MON[i + 1]}-0.05`)).join(''),
  noWm: true, cam: [1, 1.03], fy: 800,
  upd(t) {
    let cur = 0; MON.slice(0, 4).forEach((a, i) => { if (t >= T(a)) cur = i; });
    FNS.forEach((_, i) => { op($('s8g' + i), i === cur ? 1 : 0); if (i === cur) life('s8a' + i, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: 5, R: i === 3 ? [9, -14] : [60, -110], hR: 'fist', L: [9, -14], y: hop(t, T(MON[i]) + .1), seed: 1 }); });
    life('s8g', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], L: [80, -40], hL: 'open', R: [9, -14], seed: 2 });
  }
});

// ================= S9 Papa peeks at the phone, opens the almari, takes out his cream sherwani — tag "1998" =================
addScene('c23', 'c27', {
  svg: homeBG('s9', { noClock: true, noShelf: true }) + almirahSVG('s9al', 890, FLOOR + 20, 1) + stand('s9a', AMAN.home, 210, feet(.8), .8) + `<g id="s9ph">${phoneBackSVG(.5)}</g>` +
    `<g id="s9pw">${stand('s9p', PAPA_A, 0, 0, .78)}</g>` +
    `<g id="s9sh"><g data-t="c25" data-k="pop">${OLD_SHERWANI(1.2)}<g transform="translate(70,-150)" data-swing="10">${ageTagSVG('1998')}</g></g></g>` +
    `<g transform="translate(540,420)"><g data-t="c23+0.4" data-k="pop" data-out="c24+0.3">${bulbSVG(50)}</g></g>`,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1400,
  upd(t) {
    const B = life('s9a', t, { mouth: t > T('c25') ? 'o' : 'smile', brows: 'up', look: t > T('c24') ? [.8, 0] : [.6, .4], R: [120, -60], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s9ph', 's9a', B.hr, 0, -50, 8);
    const g = glide(t, T('c24'), 1, 600, 650, 8), y = feet(.78); tf($('s9pw'), g[0], y + g[1], 1); PL['s9p'] = { x: g[0], y: y + g[1], sc: .78 };
    const k = clamp((t - T('c24') - .6) / .5); tf($('s9al-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($('s9al-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1);
    const P = life('s9p', t, { mouth: t > T('c25') ? 'grin' : 'o', brows: 'up', look: t > T('c24') ? [.8, 0] : [-.8, .3], R: t > T('c25') ? [140, -100] : [9, -14], hR: 'fist', L: [9, -14], seed: 4 });
    atHand('s9sh', 's9p', P.hr, 40, 120, 0, .9);
  }
});

// ================= S10 "Beta, ye bhi daal de 😎" — Papa hands the sherwani over with a wink =================
addScene('c27', 'c28', {
  svg: homeBG('s10', { noClock: true, noShelf: true }) + stand('s10a', AMAN.home, 300, feet(.82), .82) + stand('s10p', PAPA_A, 720, feet(.8), .8) +
    `<g id="s10sh">${OLD_SHERWANI(1.1)}<g transform="translate(70,-150)">${ageTagSVG('1998')}</g></g>`,
  html: bub(700, 430, 440, 'c27+0.2', '', 'Papa: "<span class="hl">Beta, ye bhi daal de</span>" 😎', 38),
  noWm: true, cam: [1, 1.05], fy: 780, capY: 1400,
  upd(t) {
    const P = life('s10p', t, { speak: true, brows: 'up', wink: t > T('c27') + .9, look: [-.8, 0], R: [9, -14], L: [150, -60], hL: 'fist', tilt: -4, seed: 4 });
    atHand('s10sh', 's10p', P.hl, -30, 120, 0, .9);
    life('s10a', t, { mouth: 'o', brows: 'up', look: [.8, 0], R: [9, -14], L: [9, -14], seed: 1 });
  }
});

// ================= S11 the phone: "Vintage Sherwani (1998) · Listed ✓" → "🔔 Booked! Vintage theme wedding" — coins =================
const sherScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<circle cx="0" cy="-120" r="190" fill="url(#glow)"/><g transform="translate(0,-100) scale(1.3)">${kidOutfitSVG('sherwani', '#F2E2C4', '#C9A24A')}</g>` +
  `<text y="180" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="${C.text}">Vintage Sherwani (1998)</text>` +
  `<g transform="translate(0,300)"><g data-t="c28" data-k="pop" data-out="c30"><rect x="-200" y="-56" width="400" height="112" rx="56" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">Listed ✓</text></g></g>` +
  `<g transform="translate(0,300)"><g data-t="c30" data-k="pop"><rect x="-200" y="-56" width="400" height="112" rx="56" fill="${C.red}" stroke="${OL}" stroke-width="5"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#fff">Booked 🔔</text></g></g>`;
addScene('c28', 'c31', {
  svg: homeBG('s11', { noClock: true, noShelf: true }) + stand('s11p', PAPA_A, 260, feet(.78), .78) +
    `<g transform="translate(720,860) scale(.62)"><g data-t="c28" data-k="pop">${phoneSVG('s11ph', 0, 0, 560, 1000, sherScr)}</g></g>` +
    `<g transform="translate(540,470)"><g data-t="c30" data-k="pop">${notifSVG('🔔 Booked!', 'Vintage theme wedding 💍', 720)}</g></g>` +
    [...Array(7)].map((_, i) => `<g id="s11c${i}">${coinSVG(0, 0, 30)}</g>`).join(''),
  html: '',
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1400,
  upd(t) {
    life('s11p', t, { mouth: t > T('c30') ? 'big' : 'smile', brows: 'up', look: [.8, -.2], R: t > T('c30') ? [60, -170] : [9, -14], hR: 'fist', L: [9, -14], y: hop(t, T('c30') + .2, 26), seed: 4 });
    for (let i = 0; i < 7; i++) { const k = clamp((t - T('c30') - .3 - i * .15) / .9), x = 120 + i * 130; op($('s11c' + i), k > 0 && k < 1 ? 1 : 0); tf($('s11c' + i), x, lerp(280, 1300, E.in(k)), 1, k * 360); }
  }
});

// ================= S12 "Papa ki kamaai = Aman ke 4 look 💰": Papa's coins flow into the 4 look cards =================
addScene('c31', 'c33', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF3DA"/>` + `<circle cx="540" cy="820" r="460" fill="url(#glow)" opacity=".6"/>` +
    `<g transform="translate(540,640)"><g data-t="c31" data-k="pop"><circle r="96" fill="${C.gold}" stroke="${OL}" stroke-width="6"/><text y="30" text-anchor="middle" font-family="Inter" font-weight="900" font-size="90" fill="${C.redDark}">₹</text></g></g>` +
    FNS.map(([k, lab, , o], i) => { const x = 170 + i * 247; return `<g transform="translate(${x},1060)"><g data-t="c32+${(i * .25).toFixed(2)}" data-k="pop"><rect x="-105" y="-150" width="210" height="280" rx="18" fill="#fff" stroke="${OL}" stroke-width="5"/>` +
      `<g transform="translate(0,-20) scale(.72)">${kidOutfitSVG(i === 3 ? 'sherwani' : (i === 2 ? 'bandhgala' : 'kurta'), o.top, o.topD)}</g><text y="110" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="${C.text}">${lab}</text>` +
      `<g transform="translate(70,-120)"><circle r="22" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><text y="9" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="#fff">✓</text></g></g></g>`; }).join('') +
    [...Array(8)].map((_, i) => `<g id="s12c${i}">${coinSVG(0, 0, 24)}</g>`).join(''),
  html: pillH(540, 380, 'c31+0.2', '<span class="hl">Papa ki kamaai</span> = Aman ke 4 look 💰', 'gold') + UDA(540, 1260, 'c32+0.8'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1400,
  upd(t) {
    for (let i = 0; i < 8; i++) { const k = clamp((t - T('c31') - .4 - i * .22) / .7), x = 170 + (i % 4) * 247; op($('s12c' + i), k > 0 && k < 1 ? 1 : 0); tf($('s12c' + i), lerp(540, x, E.io(k)), lerp(640, 920, E.io(k)) - Math.sin(k * Math.PI) * 120, 1, k * 300); }
  }
});

// ================= S13 Papa and Aman high-five — "PAPA NE SPONSOR KAR DIYA 😂" =================
addScene('c33', 'c35', {
  svg: homeBG('s13', { noClock: true }) + stand('s13a', AMAN.shaadi, 360, feet(.84), .84) + stand('s13p', PAPA_A, 700, feet(.82), .82) +
    banner('s13b', 540, 430, 'c33+0.2', 'PAPA NE SPONSOR KAR DIYA 😂', '#C0262D', '#fff', 960, -3, '', 52) + sparks([[540, 560], [460, 620], [620, 610]], 'c34'),
  html: '',
  noWm: true, cam: [1, 1.04], fy: 800,
  upd(t) {
    const hi = t > T('c34');
    life('s13a', t, { mouth: 'big', brows: 'up', closed: hi, look: [.8, 0], R: hi ? [150, -150] : [9, -14], hR: 'open', L: [9, -14], y: hop(t, T('c34'), 20), seed: 1 });
    life('s13p', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], L: hi ? [150, -150] : [9, -14], hL: 'open', R: [9, -14], tilt: -4, seed: 4 });
  }
});

// ================= S14 end card: logo, chips Kurta · Indo-western · Sherwani, comment box typing LOOK → Post =================
addScene('c35', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s14r', 540, 760, .16, C.gold) + `<circle cx="540" cy="760" r="420" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,1000)"><g data-t="c37" data-k="pop">${commentBoxSVG('s14cb', 760)}</g></g>` + sparks([[150, 560], [930, 560]], 'c35') + bust('s14a', AMAN.shaadi, 260, 1960, .95),
  html: `<img id="s14wm" style="position:absolute;left:310px;top:250px;width:460px" src="">` +
    pillH(250, 650, 'c35+0.3', '👔 Kurta', 'gold') + pillH(540, 760, 'c35+0.6', '✨ Indo-western', 'gold') + pillH(830, 650, 'c35+0.9', '🤵 Sherwani', 'gold') +
    pillH(540, 1120, 'c38', 'Comment <span class="hl">LOOK</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s14wm').src = SEAL().replace('seal-on-maroon.svg', 'logo-text.svg'); },
  upd(t) {
    tf($('s14r'), 540, 760, 1, t * 5);
    commentType('s14cb', t, T('c38') + .2, 'LOOK', 760, 5);
    life('s14a', t, { pivot: 0, speak: true, brows: 'up', look: [.3, -.3], tilt: 5, R: WAVE(t, T('c35')), hR: 'open', seed: 1 });
  }
});
