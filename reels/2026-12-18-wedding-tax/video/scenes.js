// ===== Shaadi ki shopping ka "Wedding Tax": comic pop style (reference), one male narrator voice =====
// Every beat gets its own flat colour backdrop or a new set; the spoken line shows in a comic box at the top
// (comicCaptionUpd, speaker tags for Raju / Dukandar). New in the library: WT_RAJU, WT_BEHEN (+.glam), WT_DUKANDAR,
// popBG/popUpd, lehengaGaliBG, cubbyShopBG, woodCounterSVG, flipTagSVG/tagFlip, comicCaptionUpd, look option `vest`.
const RJ = WT_RAJU, BH = WT_BEHEN, DK = WT_DUKANDAR;
const BHb = Object.assign({}, BH, { drape: null });
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const phone = (id, inner, sc = .78, x = 540, y = 1000) => at(x, y, phoneSVG(id, 0, 0, 560, 1000, inner), sc);
const CC_OPT = { tags: { c5: 'Raju', c7: 'Dukandar' }, colors: { c3: 'pink', c10: 'yellow', c16: 'yellow', c36: 'yellow' } };
let CCN = 0;
// every scene: the comic caption box on top, no caption bar
function sc(a, b, o) {
  const n = ++CCN, u = o.upd;
  o.html = (o.html || '') + `<div id="cc${n}" style="position:absolute;left:0;top:290px;width:${W}px;text-align:center"></div>`;
  o.noCap = true;
  // bigger, clearer picture: everything 1.2x, floor moved from y 1190 down to 1500; hazard edge on top in screen space
  o.svg = `<rect width="${W}" height="${H}" fill="#141110"/><g transform="translate(540,1500) scale(1.2) translate(-540,-1190)">${o.svg}</g>` +
    `<rect width="${W}" height="40" fill="#141110"/>` + [...Array(28)].map((_, i) => `<path d="M${i * 40},40 l20,-22 l20,22 Z" fill="#fff"/>`).join('');
  o.upd = (t, lt, s) => { comicCaptionUpd($('cc' + n), t, CC_OPT); if (u) u(t, lt, s); };
  addScene(a, b, o);
}
const stamp = (x, y, t0, txt, col = C.red, fs = 60, r = -8) => `<g transform="translate(${x},${y}) rotate(${r})"><g data-t="${t0}" data-k="stamp">${burstStickerSVG(txt, col, fs)}</g></g>`;
function starEyes(id) {
  if ($(id + '-se')) return;
  const star = x => `<path transform="translate(${x},-378)" d="M0,-30 L8,-9 L30,-9 L12,4 L19,26 L0,12 L-19,26 L-12,4 L-30,-9 L-8,-9 Z" fill="${POP.yellow}" stroke="${OL}" stroke-width="3"/>`;
  $(id + '-eyes').insertAdjacentHTML('afterend', `<g id="${id}-se">${star(-38)}${star(38)}</g>`);
}

// ================= S1: the hook — Raju and behen in a busy lehenga market lane =================
sc(0, 'c2', {
  svg: lehengaGaliBG('s1') + `<g id="s1-g">${stand('b1', BH, -150, 0, .8)}${stand('r1', RJ, 90, 0, .82)}<g id="s1-bagR">${shopBagSVG('#F06AA4', '🛍️', .55)}</g><g id="s1-bagB">${shopBagSVG('#F9D976', '🛍️', .5)}</g></g>`,
  cam: [1.05, 1],
  upd(t) {
    lehengaGaliUpd('s1', t);
    const g = glide(t, 0, 2.2, 360, 540); tf($('s1-g'), g[0], 900 + g[1], 1);
    const hr = life('r1', t, { look: [-0.3, -0.2], mouth: 'grin', brows: 'up', tilt: 3, sway: 2, R: [20, -10], hR: 'fist', L: [30, -40], hL: 'open' });
    const hb = life('b1', t, { look: [0.5, -0.2], mouth: 'smile', brows: 'up', tilt: -4, sway: 2, L: [20, -10], hL: 'fist', R: [40, -50], hR: 'open', seed: 3 });
    if (hr) tf($('s1-bagR'), hr.hr[0] * .82 + 90, hr.hr[1] * .82 + 120, 1);
    if (hb) tf($('s1-bagB'), hb.hl[0] * .8 - 150, hb.hl[1] * .8 + 110, 1);
  }
});

// ================= S2: "Dukaan mein ghuste hi 'shaadi hai' bolna! GALTI!" =================
sc('c2', 'c4', {
  svg: popBG('s2', POP.red, { noEdge: true, sw: 340 }) + bust('r2', RJ, 540, 1460, 1.35) +
    `<g transform="translate(860,760)"><g data-t="c3" data-k="stamp"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="${OL}" stroke-width="44" stroke-linecap="round"/><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#E21B23" stroke-width="30" stroke-linecap="round"/></g></g>` +
    stamp(540, 1260, 'c3+0.9', 'GALTI!', '#E21B23', 80, -6),
  upd(t) {
    popUpd('s2', t); const oops = t > T('c3');
    life('r2', t, { pivot: 0, look: [0.2, -0.2], mouth: oops ? 'o' : 'talk', brows: oops ? 'up' : 'norm', tilt: oops ? -6 : 2, R: oops ? [150, 140] : [30, -90], hR: 'open', y: hop(t, T('c3'), 14) });
  }
});

// ================= S3: "Bhaiya, behen ki shaadi hai!" — in the lehenga shop =================
sc('c4', 'c6', {
  svg: cubbyShopBG('s3', { sign: false }) + bust('d3', DK, 250, 1080, .9) + bust('r3', RJ, 560, 1080, .9) + bust('b3', BHb, 830, 1080, .9) +
    `<g id="s3-l">${lehengaHangerSVG('s3lh', { c: '#E23D5A', d: '#B82540', b: C.gold }, 1.15)}</g>` + woodCounterSVG(1080),
  upd(t) {
    const pt = t > T('c5');
    life('d3', t, { pivot: 0, look: [0.7, -0.1], mouth: pt ? 'grin' : 'smile', brows: 'up', tilt: 4, L: CLASP, R: CLASP });
    life('r3', t, { pivot: 0, look: pt ? [-0.8, -0.1] : [0.6, 0], mouth: pt ? 'talk' : 'smile', brows: 'up', tilt: -4, R: pt ? [90, 0] : [20, -10], hR: pt ? 'point' : 'open' });
    const hb = life('b3', t, { pivot: 0, look: [-0.5, -0.4], mouth: 'grin', brows: 'up', tilt: -6, L: [140, 60], hL: 'fist', R: [140, 60], hR: 'fist' });
    tf($('s3-l'), 860, 930 + Math.sin(t * 2) * 6, 1, Math.sin(t * 2.4) * 3);
  }
});

// ================= S4: "Bas! Aankhein chamak gayi! 'Shaadi hai? Ye wala dikhata hoon!'" =================
sc('c6', 'c8', {
  svg: popBG('s4', POP.yellow, { noEdge: true, sw: 340 }) + bust('d4', DK, 540, 1460, 1.35) + stamp(860, 780, 'c6+0.4', 'TING! ✨', C.red, 56, 8),
  upd(t) {
    popUpd('s4', t); starEyes('d4');
    const talkNow = t > T('c7');
    life('d4', t, { pivot: 0, look: [0, -0.2], mouth: talkNow ? 'talk' : 'grin', brows: 'up', tilt: Math.sin(t * 3) * 4, L: talkNow ? [100, 30] : CLASP, hL: 'open', R: CLASP, y: hop(t, T('c6') + .3, 12) });
  }
});

// ================= S5: "Bees hazaar ka tha… achanak paintees hazaar ka ho gaya!" =================
sc('c8', 'c10', {
  svg: popBG('s5', POP.pink, { noEdge: true, sw: 380 }) + `<g transform="translate(540,1180)">${mannequinSVG('#E23D5A', '#B82540', C.gold, 1.25)}</g>` +
    `<g transform="translate(690,760)">${flipTagSVG('s5t', '₹20,000', '₹35,000')}</g>` + stand('r5', RJ, 190, 900, .72) + stand('b5', BH, 880, 900, .7),
  upd(t) {
    popUpd('s5', t); tagFlip('s5t', (t - T('c9') - .2) / .5); tf($('s5t'), 0, 0, 1, Math.sin(t * 2.2) * 5);
    const shock = t > T('c9') + .4;
    life('r5', t, { look: [0.8, -0.3], mouth: shock ? 'shock' : 'smile', brows: 'up', tilt: shock ? -8 : 2, R: shock ? [150, 130] : [20, -10], L: shock ? [150, 130] : [20, -10], hL: 'open', hR: 'open', y: hop(t, T('c9') + .4, 14) });
    life('b5', t, { look: [-0.8, -0.3], mouth: shock ? 'o' : 'smile', brows: 'up', tilt: shock ? 8 : -2, L: shock ? [150, 140] : CLASP, R: shock ? [150, 140] : CLASP, hL: 'open', hR: 'open', seed: 3 });
  }
});

// ================= S6: "Ise kehte hain… WEDDING TAX!" — calculator and a crown =================
sc('c10', 'c11', {
  svg: popBG('s6', POP.red, { noEdge: true, sx: 420, sw: 280 }) + stand('d6', DK, 420, 900, .8) + `<g id="s6-calc">${calculatorSVG('s6c', '35,000')}</g>` +
    `<g id="s6-cr">${crownSVG(.55)}</g>` + stand('r6', RJ, 820, 920, .66) + stamp(760, 480, 'c10+0.6', 'KA-CHING! 💰', '#141110', 46, 6),
  upd(t) {
    popUpd('s6', t);
    const h = life('d6', t, { look: [0.3, -0.2], mouth: 'grin', brows: 'up', tilt: 4, L: [110, 40], R: [110, 40], hL: 'open', hR: 'open' });
    tf($('s6-calc'), 420, 860, .78); tf($('s6-cr'), 420, 900 - 560 * .8 + Math.sin(t * 3) * 4, 1, Math.sin(t * 2) * 6);
    life('r6', t, { look: [-0.7, 0.2], mouth: 'sad', brows: 'worry', tilt: 6, L: [20, -10], R: [20, -10], hL: 'open', hR: 'open' });
  }
});

// ================= S7: "₹35,000 ka lehenga… ek din. Phir saalon tak almari mein." =================
sc('c11', 'c15', {
  svg: popBG('s7', POP.blue, { noEdge: true, sx: 620, sw: 260 }) + almirahSVG('s7a', 620, 1190, 1.35) + stand('r7', RJ, 210, 900, .74) +
    `<g id="s7-dust">${[...Array(16)].map((_, i) => `<circle id="s7d${i}" r="${3 + i % 4}" fill="#fff" opacity=".7"/>`).join('')}</g>` +
    at(450, 470, cobwebSVG(.9)) + at(800, 470, cobwebSVG(.8), 1, 90) +
    `<g transform="translate(620,780)">${walletSVG('s7w').replace('<g id="s7w">', '<g id="s7w" opacity="0">')}</g>` +
    pillH(620, 1290, 'c13', '👗 <span class="hl">1 din</span> → 🕸️ saalon tak', 'maroon big'),
  upd(t) {
    popUpd('s7', t);
    const k = E.out(clamp((t - T('c11') - .3) / .6)); tf($('s7a-dL'), 0, 0, lerp(1, .12, k), 0, -150, 0, 1); tf($('s7a-dR'), 0, 0, lerp(1, .12, k), 0, 150, 0, 1);
    if (!$('s7a-inside').innerHTML) $('s7a-inside').innerHTML = almirahOutfitsInside('s7a');
    walletMoth('s7w', t, T('c14'));
    [...Array(16)].forEach((_, i) => { const q = (t * .25 + i / 16) % 1; tf($('s7d' + i), 460 + (i * 61) % 330 + Math.sin(t + i) * 20, 1100 - q * 700, 1); op($('s7d' + i), k * Math.sin(q * Math.PI) * .8); });
    life('r7', t, { look: [0.8, -0.2], mouth: t > T('c12') ? 'sad' : 'flat', brows: 'worry', tilt: 5, R: [80, 10], hR: 'open', L: [20, -10], hL: 'open' });
  }
});

// ================= S8: "Isliye… smart log ab khareedte nahi… rent karte hain!" — the twist =================
sc('c15', 'c17', {
  svg: popBG('s8', POP.mint, { noEdge: true, sw: 340 }) + bust('r8', RJ, 440, 1460, 1.25) + `<g id="s8-ph">${phoneSVG('s8p', 0, 0, 560, 1000, arHeader(-430) + `<text y="-40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="56" fill="${C.red}">RENT ✓</text><text y="40" text-anchor="middle" font-family="Inter" font-weight="700" font-size="34" fill="#655C57">khareedo mat</text>`)}</g>` +
    stamp(820, 700, 'c16', 'TWIST 😎', '#141110', 54, 8),
  upd(t) {
    popUpd('s8', t);
    const up = E.back(clamp((t - T('c15') - .4) / .5));
    life('r8', t, { pivot: 0, look: [0.6, -0.3], mouth: t > T('c16') ? 'grin' : 'smirk', brows: 'sure', tilt: 6, R: [100, 40], hR: 'fist' });
    tf($('s8-ph'), 800, lerp(1500, 1000, up), .5, 8);
  }
});

// ================= S9: TRICK 1 — the price shows first =================
const CARDS = arHeader(-430) + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Lehenga · mere budget mein</text>` +
  [['#E23D5A', '#B82540', -130, -170, 'c18'], ['#F06AA4', '#D24E88', 130, -170, 'c18+0.3'], ['#2E9E6A', '#1F7A4D', -130, 110, 'c19'], ['#7A4FA0', '#5D3A7E', 130, 110, 'c19+0.3']].map(([c, d, x, y, tt]) =>
    `<g transform="translate(${x},${y})"><g data-t="${tt}" data-k="pop">${outfitTile(c, d, 230)}<rect x="-80" y="96" width="160" height="40" rx="20" fill="#E3F3EA" stroke="#1F7A4D" stroke-width="3"/><text y="124" text-anchor="middle" font-family="Inter" font-weight="900" font-size="24" fill="#1F7A4D">Rent ✓</text></g></g>`).join('') +
  `<text x="-240" y="330" font-family="Inter" font-weight="800" font-size="28" fill="#141110">Budget</text><g transform="translate(0,390)">${rangeSlider('s9s', 440)}</g>`;
sc('c17', 'c21', {
  svg: popBG('s9', POP.mint, { noEdge: true, noShadow: true }) + phone('s9p', CARDS, .78, 540, 1020),
  upd(t) { popUpd('s9', t); const k = E.io(clamp((t - T('c19') - .6) / 1)); rangeSet('s9s', 440, lerp(.05, .15, k), lerp(.95, .6, k)); }
});

// ================= S10: TRICK 2 — buy vs rent =================
sc('c21', 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="${POP.pink}"/><rect x="0" y="500" width="540" height="900" fill="#F9C9C4"/><rect x="540" y="500" width="540" height="900" fill="#C9F0D8"/><path d="M540,500 V1400" stroke="${OL}" stroke-width="8"/>` +
    `<g transform="translate(270,820)"><g data-t="c22" data-k="pop">${mannequinSVG('#E23D5A', '#B82540', C.gold, .8)}</g></g><g transform="translate(810,820)"><g data-t="c22+0.4" data-k="pop">${mannequinSVG('#E23D5A', '#B82540', C.gold, .8)}</g></g>` +
    `<g transform="translate(290,1010)"><g data-t="c22+0.2"><rect x="-170" y="-50" width="340" height="100" rx="18" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="15" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#141110">Khareedo ₹35,000</text></g></g>` +
    `<g transform="translate(790,1010)"><g data-t="c22+0.6"><rect x="-170" y="-50" width="340" height="100" rx="18" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="#1F7A4D">Rent ✓</text></g></g>` +
    `<g transform="translate(270,1180)"><g data-t="c22+0.9" data-k="stamp"><circle r="70" fill="#E21B23" stroke="${OL}" stroke-width="6"/><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="#fff" stroke-width="16" stroke-linecap="round"/></g></g>` +
    `<g transform="translate(810,1180)"><g data-t="c22+1.1" data-k="stamp"><circle r="70" fill="#1F9D55" stroke="${OL}" stroke-width="6"/><path d="M-34,0 L-8,26 L36,-26" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>` +
    `<g transform="translate(540,1290)"><g data-t="c23" data-k="pop"><rect x="-260" y="-46" width="520" height="92" rx="46" fill="#F9E15C" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="#141110">🧮 Rent vs Buy calculator</text></g></g>`
});

// ================= S11a: chat with the owner, confirm the size =================
sc('c24', 'c25', {
  svg: popBG('s11', POP.peach, { noEdge: true, noShadow: true }) + phone('s11p', groupChatScreen('Lehenga owner', 'on Anokhi Reet', [
    { me: true, lines: ['M size milega? 🙏'], at: 'c24+0.1', fs: 32 }, { who: 'Owner', lines: ['Haan ✅ size M ready'], at: 'c24+0.8', fs: 32 }, { me: true, lines: ['Book kar diya 🎉'], at: 'c24+1.4', fs: 32 }], -300), .78, 540, 1020)
});

// ================= S11b: delivered to the door =================
sc('c25', 'c26', {
  svg: popBG('s11b', POP.yellow, { noEdge: true, sx: 700, sw: 260 }) + at(700, 950, doorstepSVG(), 1.1) + stand('r11', RJ, 260, 900, .76) + stamp(760, 560, 'c25+0.5', 'GHAR TAK 📦', C.red, 48, 6),
  upd(t) { popUpd('s11b', t); life('r11', t, { look: [0.8, 0], mouth: 'grin', brows: 'up', tilt: 4, R: WAVE(t, T('c25')), hR: 'open', L: [20, -10], hL: 'open', y: hop(t, T('c25') + .3, 12) }); }
});

// ================= S12: TRICK 3 — the whole family, plus vendors, in one place =================
const FAMILY = arHeader(-430) + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Shaadi · sab ek jagah</text>` +
  [['Dulhan', '#E23D5A', '#B82540', -170, 'c27'], ['Behen', '#F06AA4', '#D24E88', 0, 'c28'], ['Mummy', '#2E9E6A', '#1F7A4D', 170, 'c28+0.3']].map(([n, c, d, x, tt]) =>
    `<g transform="translate(${x},-150)"><g data-t="${tt}" data-k="pop">${outfitTile(c, d, 150)}<text y="110" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#141110">${n}</text></g></g>`).join('') +
  [['🌿', 'Mehendi', -170, 'c29'], ['💄', 'Makeup', 0, 'c29+0.3'], ['📸', 'Photo', 170, 'c29+0.6']].map(([e, n, x, tt]) =>
    `<g transform="translate(${x},140)"><g data-t="${tt}" data-k="pop"><circle r="66" fill="#F2EEE9" stroke="#E6E0D9" stroke-width="3"/><text y="22" text-anchor="middle" font-size="60">${e}</text><text y="110" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#141110">${n}</text></g></g>`).join('');
sc('c26', 'c30', {
  svg: popBG('s12', POP.blue, { noEdge: true, noShadow: true }) + phone('s12p', FAMILY, .78, 540, 1020) + stamp(860, 620, 'c26+0.2', 'TRICK 3', '#141110', 46, 8),
  upd(t) { popUpd('s12', t); }
});

// ================= S13: "Ab dukandar sochega… wedding tax kisse lein?" =================
sc('c30', 'c32', {
  svg: popBG('s13', POP.blue, { noEdge: true, sx: 320, sw: 240 }) + stand('d13', DK, 320, 900, .78) +
    `<g id="s13-sw">${[0, 1, 2].map(i => `<path id="s13w${i}" d="M0,-16 Q12,4 0,12 Q-12,4 0,-16 Z" fill="#8FD3F4" stroke="${OL}" stroke-width="3"/>`).join('')}</g>` +
    `<g id="s13-g">${stand('r13', RJ, 0, 0, .66)}${stand('b13', BH, 170, 0, .64)}</g>`,
  upd(t) {
    popUpd('s13', t);
    life('d13', t, { look: [0.6, -0.4], mouth: 'worry', brows: 'worry', tilt: Math.sin(t * 3) * 5, R: [160, 150], hR: 'open', L: [20, -10], hL: 'open' });
    const p = toScene('d13', [0, -440]); [0, 1, 2].forEach(i => { const q = (t * .9 + i / 3) % 1; tf($('s13w' + i), p[0] + [-80, 70, 100][i], p[1] + [0, -30, 40][i] + q * 80, 1); op($('s13w' + i), Math.sin(q * Math.PI)); });
    const g = glide(t, T('c30') + .3, 2.4, 620, 1300); tf($('s13-g'), g[0], 920 + g[1], 1);
    life('r13', t, { look: [0.8, 0], mouth: 'grin', brows: 'up', tilt: 4, sway: 3, L: [60, -70], hL: 'fist', R: [60, -70], hR: 'fist' });
    life('b13', t, { look: [0.8, 0], mouth: 'grin', brows: 'up', tilt: -4, sway: 3, L: [60, -70], hL: 'fist', R: [60, -70], hR: 'fist', seed: 3 });
  }
});

// ================= S14: "Jiski shaadi aane wali hai, use abhi bhejo! Anokhi Reet app download karo" =================
sc('c32', 'c34', {
  svg: venueGateBG('s14') + stand('b14', BH.glam, 700, 920, .74) + stand('r14', RJ, 330, 920, .74) + `<g id="s14-ph">${at(0, 0, phoneSVG('s14p', 0, 0, 560, 1000, arHeader(-430) + `<text y="40" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="${C.red}">Download</text>`), .26)}</g>`,
  html: pillH(540, 1430, 'c33', '📲 <span class="hl">Link</span> bio mein', 'gold big'),
  upd(t) {
    const h = life('r14', t, { look: [0.3, -0.2], mouth: 'grin', brows: 'up', tilt: 4, R: [130, 70], hR: 'fist', L: [60, -70], hL: 'open' });
    if (h) { const p = toScene('r14', h.hr); tf($('s14-ph'), p[0], p[1] - 90, 1, 6); }
    life('b14', t, { look: [-0.4, -0.2], mouth: 'grin', brows: 'up', tilt: -5, L: CLASP, R: CLASP, sway: 2 });
  }
});

// ================= S15: "Purana lehenga pada hai? List karo, kamao! Rent. Earn. Repeat." — end card =================
sc('c34', 9999, {
  svg: popBG('s15', POP.yellow, { noEdge: true, sw: 340 }) + stand('b15', BH, 540, 900, .8) + `<g id="s15-l">${lehengaHangerSVG('s15lh', { c: '#E23D5A', d: '#B82540', b: C.gold }, .9)}</g>` +
    [...Array(10)].map((_, i) => `<g id="s15c${i}">${coinSVG(0, 0, 24)}</g>`).join(''),
  html: `<div class="follow" style="left:540px;top:1500px" data-t="${(VOICE_END + .6).toFixed(2)}"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="s15-b"><span id="s15-f">Follow</span></span></div>`,
  noWm: true,
  upd(t) {
    popUpd('s15', t);
    const h = life('b15', t, { look: [0.3, -0.3], mouth: t > T('c35') ? 'grin' : 'smile', brows: 'up', tilt: 4, L: [120, 60], hL: 'fist', R: t > T('c35') ? WAVE(t, T('c35')) : [20, -10], hR: 'open' });
    if (h) { const p = toScene('b15', h.hl); tf($('s15-l'), p[0], p[1] + 90, 1, Math.sin(t * 2) * 3); }
    [...Array(10)].forEach((_, i) => { const q = clamp((t - T('c35') - i * .12) / 1.4); tf($('s15c' + i), 140 + i * 90, lerp(420, 1180, E.in ? E.in(q) : q * q), 1, q * 360); op($('s15c' + i), q > 0 && q < 1 ? 1 : 0); });
    const tp = VOICE_END + 2.0, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('s15-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('s15-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});
