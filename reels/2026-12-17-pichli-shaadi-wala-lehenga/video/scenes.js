// ===== Pichli Shaadi Wala Lehenga: husband-wife comedy, two voices (Pati = male, Patni = female) =====
// Mouths move only for whoever is talking (SPK below + talkMouth). New in the library: PP_PATI, PP_PATNI,
// coupleRoomBG (bedroom with an opening wardrobe), rupeeEyesSVG. Reused: sofaBackSVG/sofaFrontSVG, phoneSVG, arHeader,
// outfitTile, thoughtCloudSVG, walletSVG/walletMoth, roomDoorSVG/doorOpen, heartBurst, sparkleTrail, lehengaHangerSVG,
// coinJarSVG/jarFill, confetti, weddingThemeBG.
const PT = PP_PATI.shirt, PS = PP_PATI.sherwani, NO = PP_PATNI.old, NG = PP_PATNI.glam;
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const phone = (id, inner, sc = .8, x = 600, y = 820) => at(x, y, phoneSVG(id, 0, 0, 560, 1000, inner), sc);
// who speaks each caption chunk (c1…c24): M = Pati, F = Patni
const SPK = 'MMMMMMFFMMMMFFMMFFFMMFFF';
function spkAt(t) { let i = 0; for (let k = 1; k <= SPK.length; k++) if (t >= T('c' + k)) i = k; return i ? SPK[i - 1] : ''; }
const talk = (t, who, rest = 'smile') => (t < VOICE_END && spkAt(t) === who) ? talkMouth(t, true) : rest;
const sofa = (x, w, inner) => sofaBackSVG(x, FLOOR + 110, w) + inner + sofaFrontSVG(x, FLOOR + 110, w);
const billCard = (amt, r) => at(0, 0, `<rect x="-120" y="-66" width="240" height="132" rx="12" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="-22" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#655C57">BILL</text><text y="34" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${C.red}">${amt}</text>`, 1, r);
const sweat = id => [0, 1, 2].map(i => `<path id="${id}${i}" d="M0,-16 Q12,4 0,12 Q-12,4 0,-16 Z" fill="#8FD3F4" stroke="${OL}" stroke-width="3"/>`).join('');
function sweatUpd(id, t, x, y) { [0, 1, 2].forEach(i => { const k = (t * .9 + i / 3) % 1; tf($(id + i), x + [-70, 80, 110][i], y + [0, -30, 40][i] + k * 90, 1); op($(id + i), Math.sin(k * Math.PI)); }); }

// ================= S1: "Ruko ruko ruko!" — she's in the old maroon lehenga =================
addScene(0, 'c3', {
  svg: coupleRoomBG('s1') + stand('n1', NO, 700, 860, .76) + sofa(290, 520, bust('p1', PT, 290, FLOOR + 110, .82)),
  html: `<div class="title" style="top:340px;font-size:66px" data-t="0.05">Har shaadi se pehle<br><span class="g">ghar ka scene 😂</span></div>`,
  cam: [1, 1.06],
  upd(t) {
    const shock = t > .25;
    life('p1', t, { pivot: 0, look: [0.8, -0.2], mouth: talk(t, 'M', 'shock'), brows: shock ? 'up' : 'norm', tilt: shock ? -6 : 3, y: hop(t, .25, 16),
      R: shock ? [110, 40] : [30, -90], hR: 'open', L: [30, -90], hL: 'fist' });
    life('n1', t, { look: [0.8, -0.4], mouth: 'smile', brows: 'norm', tilt: 6, L: [150, 60], R: [150, 60], hL: 'open', hR: 'open', sway: 3 });
  }
});

// ================= S2: "Pinky ki shaadi mein bhi pehna tha! Mausi ne photo daali thi" =================
const FAM = `<rect x="-280" y="-500" width="560" height="110" fill="${C.teal}"/><text x="-240" y="-432" font-family="Inter" font-weight="800" font-size="30" fill="#fff">Family Group 👨‍👩‍👧</text>` +
  `<g data-t="c3+0.2" data-k="pop"><rect x="-250" y="-360" width="500" height="600" rx="18" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
  `<text x="-226" y="-322" font-family="Inter" font-weight="800" font-size="26" fill="${C.red}">Mausi</text>` +
  `<clipPath id="s2c"><rect x="-226" y="-300" width="452" height="400" rx="12"/></clipPath><g clip-path="url(#s2c)"><rect x="-226" y="-300" width="452" height="400" fill="#F7D9E0"/>` +
  [...Array(8)].map((_, i) => `<circle cx="${-200 + i * 58}" cy="-270" r="10" fill="${[C.gold, C.red][i % 2]}"/>`).join('') + bust('ph2', NO, 0, 210, .62) + `</g>` +
  `<text x="-226" y="150" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Pinky ki shaadi 💍</text>` +
  `<text x="-226" y="200" font-family="Inter" font-weight="600" font-size="24" fill="#655C57">Kitni pyaari lag rahi ho! ❤️</text></g>` +
  `<g data-t="c4" data-k="pop" transform="translate(150,190)"><circle r="34" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><text y="12" text-anchor="middle" font-size="34">❤️</text></g>` +
  `<g data-t="c5" data-k="stamp"><ellipse cx="0" cy="20" rx="170" ry="110" fill="none" stroke="${C.red}" stroke-width="9"/></g>` +
  `<g transform="translate(0,330)"><g data-t="c5+0.3" data-k="stamp">${burstStickerSVG('SAME LEHENGA!', C.red, 44)}</g></g>`;
addScene('c3', 'c7', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F1EC"/><circle cx="600" cy="820" r="520" fill="url(#glow)"/>` + phone('s2p', FAM, .78, 620, 800) + bust('p2', PT, 200, 1330, .72),
  upd(t) {
    life('p2', t, { pivot: 0, look: [0.8, -0.5], mouth: talk(t, 'M', 'flat'), brows: 'angry', tilt: 6, R: [80, 10], hR: 'point', y: hop(t, T('c5'), 10) });
  }
});

// ================= S3: "Naya? Pakka? Baad mein mat bolna…" — her smirk =================
addScene('c7', 'c9', {
  svg: coupleRoomBG('s3') + bust('n3', NO, 540, 1340, 1.25),
  html: pillH(540, 360, 'c7+0.2', 'Pakka? 😏', 'gold big'),
  cam: [1.02, 1.1], fx: 540, fy: 900,
  upd(t) { life('n3', t, { pivot: 0, look: [-0.5, -0.1], mouth: talk(t, 'F', 'smirk'), brows: 'sure', tilt: -8 + Math.sin(t * 2) * 2, L: [150, 60], hL: 'open' }); }
});

// ================= S4: "Haan haan, jaao na!" — he waves her off, she walks out =================
addScene('c9', 'c10', {
  svg: coupleRoomBG('s4') + `<g id="s4-n">${stand('n4', NO, 0, 0, .72)}</g>` + sofa(470, 680, bust('p4', PT, 470, FLOOR + 110, .86)),
  upd(t) {
    const g = glide(t, T('c9') + .5, 1.6, 860, 1300); tf($('s4-n'), g[0], 860 + g[1], 1);
    life('n4', t, { look: [0.8, 0], mouth: 'smirk', brows: 'sure', tilt: 4, sway: 3, L: [60, -70], hL: 'fist', R: [60, -70], hR: 'fist' });
    life('p4', t, { pivot: 0, look: [0.7, -0.2], mouth: talk(t, 'M', 'grin'), brows: 'up', tilt: -4, R: WAVE(t, T('c9')), hR: 'open', L: [30, -90], hL: 'fist' });
  }
});

// ================= S5: "Arre… maine ye kya bol diya… is mahine ki EMI gayi!" =================
addScene('c10', 'c11+1.6', {
  svg: coupleRoomBG('s5') + `<rect width="${W}" height="${H}" fill="#1E140F" opacity=".25"/>` + sofa(540, 760, bust('p5', PT, 540, FLOOR + 110, .92)) + sweat('s5w') +
    `<g data-t="c10+0.5" data-k="pop">${[[600, 850, 16], [570, 790, 24]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="4"/>`).join('')}${at(540, 520, thoughtCloudSVG(880, 420))}</g>` +
    `<g transform="translate(330,470)"><g data-t="c11" data-k="pop">${billCard('₹25,000', -8)}</g></g>` +
    `<g transform="translate(590,450)"><g data-t="c11+0.4" data-k="pop">${billCard('₹40,000', 6)}</g></g>` +
    `<g transform="translate(790,610)"><g data-t="c11+0.8" data-k="pop">${at(0, 0, walletSVG('s5wal'), 1)}</g></g>`,
  upd(t) {
    walletMoth('s5wal', t, T('c11') + 1);
    const p = toScene('p5', [0, -380]); sweatUpd('s5w', t, p[0], p[1]);
    life('p5', t, { pivot: 0, look: [0, -0.8], mouth: talk(t, 'M', 'worry'), brows: 'worry', tilt: Math.sin(t * 9) * 2, L: [150, 120], R: [150, 120], hL: 'open', hR: 'open' });
  }
});

// ================= S6: the door bursts open — glow-up entry. "B… b… bill kitna aaya?" =================
addScene('c11+1.6', 'c13', {
  svg: coupleRoomBG('s6') + roomDoorSVG('s6d', 480, 1010, 260, 540) + `<g id="s6-glow"><circle cx="610" cy="760" r="300" fill="url(#glow)"/></g>` +
    `<g id="s6-n">${stand('n6', NG, 0, 0, 1)}</g>` + sparkleTrailSVG('s6k', 12) + at(610, 700, heartBurstSVG('s6h', 10)) + sofa(230, 440, bust('p6', PT, 230, FLOOR + 110, .78)),
  cam: [1, 1.05],
  upd(t) {
    const t0 = T('c11') + 1.6, k = clamp((t - t0) / .5); doorOpen('s6d', k);
    const w = E.out(clamp((t - t0 - .3) / 2.2)); tf($('s6-n'), 610, lerp(860, 940, w), lerp(.6, .86, w)); op($('s6-n'), clamp((t - t0 - .2) / .4)); op($('s6-glow'), k);
    sparkleTrail('s6k', 12, t, 610, 900, 240); heartBurst('s6h', 10, t, t0 + .6);
    life('n6', t, { look: [0.5, -0.2], mouth: 'grin', brows: 'sure', tilt: 6, sway: 2, L: [150, 60], hL: 'open', R: [40, -60], hR: 'open' });
    life('p6', t, { pivot: 0, look: [0.8, -0.4], mouth: talk(t, 'M', 'shock'), brows: 'up', tilt: 8, R: [120, 60], hR: 'open', y: hop(t, t0 + .4, 14) });
  }
});

// ================= S7: "Rent pe liya hai… Anokhi Reet se! Ghar ke paas ki shop se, try karke." =================
const BOOK = arHeader(-430) + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Meri booking</text>` +
  `<g transform="translate(0,-110)"><g data-t="c13+0.2" data-k="pop">${outfitTile('#F4B6C2', '#E08FA0', 300)}</g></g>` +
  `<g transform="translate(0,110)"><g data-t="c13+0.8" data-k="pop"><rect x="-230" y="-40" width="460" height="80" rx="40" fill="#E3F3EA" stroke="#1F7A4D" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#1F7A4D">Booking confirmed ✓</text></g></g>` +
  `<g data-t="c14"><rect x="-240" y="190" width="480" height="70" rx="16" fill="#F2EEE9"/><text x="-216" y="236" font-family="Inter" font-weight="800" font-size="28" fill="#141110">📍 Shop · ghar ke paas</text></g>` +
  `<g data-t="c14+0.8"><rect x="-240" y="280" width="480" height="70" rx="16" fill="#F2EEE9"/><text x="-216" y="326" font-family="Inter" font-weight="800" font-size="28" fill="#141110">👗 Shop pe try kiya ✓</text></g>`;
addScene('c13', 'c15', {
  svg: `<rect width="${W}" height="${H}" fill="#F7E1E8"/><circle cx="600" cy="820" r="520" fill="url(#glow)"/>` + phone('s7p', BOOK, .8, 620, 800) + bust('n7', NG, 200, 1340, .74),
  html: pillH(540, 340, 'c13+0.3', '<span class="hl">Rent</span> pe liya! 😎', 'gold big'),
  upd(t) { life('n7', t, { pivot: 0, look: [0.8, -0.4], mouth: talk(t, 'F', 'grin'), brows: 'sure', tilt: 6, R: [80, 10], hR: 'point' }); }
});

// ================= S8: "Bhagwan ka shukar hai!" — he flops back in relief =================
addScene('c15', 'c16', {
  svg: coupleRoomBG('s8') + `<g id="s8-rays">${[...Array(12)].map((_, i) => `<path d="M0,0 L${Math.cos(i * .524) * 900},${Math.sin(i * .524) * 900} L${Math.cos(i * .524 + .2) * 900},${Math.sin(i * .524 + .2) * 900} Z" fill="#FFF3C4" opacity=".45"/>`).join('')}</g>` +
    sofa(540, 760, bust('p8', PT, 540, FLOOR + 110, .95)) + `<g transform="translate(540,1240)"><g data-t="c15+0.3" data-k="pop"><text text-anchor="middle" font-size="90">🙏</text></g></g>`,
  upd(t) {
    tf($('s8-rays'), 540, 760, 1, t * 12);
    const k = E.out(clamp((t - T('c15')) / .5));
    life('p8', t, { pivot: 0, look: [0, -1], mouth: talk(t, 'M', 'grin'), brows: 'up', tilt: lerp(0, -12, k), y: lerp(0, 30, k), L: CLASP, R: CLASP });
  }
});

// ================= S9: "Aur ye purana wala?" — the old lehenga on its hanger =================
addScene('c16', 'c17', {
  svg: coupleRoomBG('s9') + `<g transform="translate(560,560)"><g id="s9-h">${lehengaHangerSVG('s9hg', { c: '#8E1B2A', b: '#C9A24A' }, 1.6)}</g></g>` +
    stand('p9', PT, 230, 880, .74) + stand('n9', NG, 860, 880, .74),
  upd(t) {
    tf($('s9-h'), 0, 0, 1, Math.sin(t * 2.4) * 4);
    life('p9', t, { look: [0.8, -0.3], mouth: talk(t, 'M', 'o'), brows: 'up', tilt: 4, R: [80, 10], hR: 'point' });
    life('n9', t, { look: [-0.8, -0.2], mouth: 'smirk', brows: 'sure', tilt: -4, L: [150, 60], hL: 'open', R: [150, 60], hR: 'open' });
  }
});

// ================= S10: listed on Anokhi Reet → someone else wears it → the rent comes to her =================
const LISTED = arHeader(-430) + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Mera purana lehenga</text>` +
  `<g transform="translate(0,-90)"><g data-t="c17+0.2" data-k="pop">${outfitTile('#8E1B2A', '#6E1320', 320)}</g></g>` +
  `<g transform="translate(0,170)"><g data-t="c17+0.9" data-k="stamp"><rect x="-180" y="-44" width="360" height="88" rx="44" fill="#E3F3EA" stroke="#1F7A4D" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="#1F7A4D">Listed ✓</text></g></g>`;
const GIRL = Object.assign({}, NO, { hairStyle: 'braid', skin: '#E0A57E', skin2: '#C98B62', hair: '#3A2418', bindi: false });
addScene('c17', 'c20', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><circle cx="540" cy="640" r="480" fill="url(#glow)"/>` + phone('s10p', LISTED, .6, 540, 620) +
    `<g transform="translate(210,880)"><g data-t="c18" data-k="rise">${stand('g10', GIRL, 0, 0, .56)}</g></g>` +
    `<g transform="translate(860,980)"><g data-t="c19" data-k="pop">${at(0, 0, coinJarSVG('s10j', 8, 'Kiraya 💰'), .72)}</g></g>`,
  upd(t) {
    jarFill('s10j', 8, t, T('c19') + .2, 1.6);
    life('g10', t, { look: [0.3, -0.2], mouth: 'grin', brows: 'up', tilt: Math.sin(t * 3) * 6, sway: 3, L: CLASP, R: CLASP });
  }
});

// ================= S11: "Matlab… shaadi mein jaake bhi paise kamaogi?!" — rupees in his eyes =================
addScene('c20', 'c21', {
  svg: coupleRoomBG('s11') + bust('p11', PT, 540, 1340, 1.25) + [...Array(7)].map((_, i) => `<g id="s11c${i}">${coinSVG(0, 0, 28)}</g>`).join(''),
  cam: [1.02, 1.08], fx: 540, fy: 900,
  upd(t) {
    if (!$('p11-re')) $('p11-eyes').insertAdjacentHTML('afterend', `<g id="p11-re" transform="translate(0,-378)">${rupeeEyesSVG()}</g>`);
    $('p11-re').setAttribute('transform', `translate(0,-378) scale(${(1 + Math.sin(t * 14) * .08).toFixed(3)},1)`);
    [...Array(7)].forEach((_, i) => { const k = (t * .7 + i / 7) % 1; tf($('s11c' + i), 120 + i * 140, -60 + k * 1500, 1, k * 360); });
    life('p11', t, { pivot: 0, look: [0, 0], mouth: talk(t, 'M', 'big'), brows: 'up', tilt: Math.sin(t * 4) * 4, y: hop(t, T('c20') + .4, 12) });
  }
});

// ================= S12: "Ruko… meri sherwani bhi list karo!" — the wardrobe opens =================
addScene('c21', 'c22', {
  svg: coupleRoomBG('s12') + stand('p12', PT, 400, 880, .76),
  html: pillH(540, 340, 'c21+0.4', 'Meri <span class="hl">sherwani</span> bhi! 😂', 'gold big'),
  upd(t) {
    const k = E.out(clamp((t - T('c21') - .2) / .5)); doorOpen('s12-wdL', k); doorOpen('s12-wdR', k);
    tf($('s12-sher'), -lerp(0, 220, E.io(clamp((t - T('c21') - .8) / .8))), 0, 1);
    life('p12', t, { look: [0.8, -0.2], mouth: talk(t, 'M', 'grin'), brows: 'up', tilt: 6, R: [80, 10], hR: 'point', L: [60, -70], hL: 'fist', y: hop(t, T('c21'), 12) });
  }
});

// ================= S13: both dressed up — Rent. Earn. Repeat. — end card =================
addScene('c22', 9999, {
  svg: weddingThemeBG('s13', 'pink') + confettiSVG('s13c', 40) + stand('p13', PS, 340, 1070, .66) + stand('n13', NG, 740, 1070, .66),
  html: `<div class="title" style="top:340px;font-size:58px" data-t="c22">Har shaadi naya look,<br><span class="g">bina naya lehenga khareede</span></div>` +
    pillH(540, 585, 'c23', '<span class="hl">Rent.</span> Earn. <span class="hl">Repeat.</span>', 'gold big') +
    pillH(540, 675, 'c24', 'P2P traditional wear renting app · <span class="hl">anokhireet.in</span>') +
    `<div class="follow" style="left:540px;top:1240px" data-t="c24+1"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="s13-b"><span id="s13-f">Follow</span></span></div>`,
  noWm: true,
  upd(t) {
    confettiFall('s13c', t, T('c22'));
    life('p13', t, { look: [0.5, -0.2], mouth: talk(t, 'M', 'grin'), brows: 'up', tilt: 4, R: WAVE(t, T('c22')), hR: 'open', L: [60, -70], hL: 'fist' });
    life('n13', t, { look: [-0.5, -0.2], mouth: talk(t, 'F', 'grin'), brows: 'sure', tilt: -5, L: [60, -70], hL: 'fist', R: [150, 60], hR: 'open', sway: 2 });
    const tp = VOICE_END + 1.4, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('s13-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('s13-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});
