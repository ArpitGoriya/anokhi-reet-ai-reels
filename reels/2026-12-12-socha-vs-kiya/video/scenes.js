// ===== Socha vs Kiya (round 2: the secret comes at the end) =====
// One street, two rental boutiques, time jumps (Din 1 → Hafta 2 → Mahina 3 → Saal 1). Meena ben does "something on
// her phone" (screen hidden); Anokhi Reet is revealed only in scene 2 (flashback to her phone), then the end card.
// New in the library: twoShopStreetBG (o.sub second sign line), paperTowerSVG/paperTowerUpd.
const MS = MEENA.shop;
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const CUST = [dress(CUSTOMER_W, {}), dress(COLLEGE_GIRL, {}), dress(CUSTOMER_W, { top: '#7A4FA0', topD: '#5E3A7E' }), dress(COLLEGE_GIRL, { top: C.marigold, topD: '#C9821E' }), dress(CUSTOMER_W, { top: C.teal, topD: C.tealDark })];
const NP = 44;
// a small phone seen from the back (the screen stays a secret until the reveal)
const phoneBack = `<rect x="-34" y="-58" width="68" height="116" rx="12" fill="#6A0E10" stroke="${OL}" stroke-width="4"/><rect x="-22" y="-48" width="22" height="30" rx="8" fill="#2A1A14"/><text y="30" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="${C.gold}">?</text>`;
const darkPill = (txt, a, b, top = 330) => `<div class="pill big" style="left:540px;top:${top}px;background:#2b0001;color:#F8D36A;border-color:#F8D36A" data-t="${a}"${b ? ` data-out="${b}"` : ''}>${txt}</div>`;

// ================= S1: the street — the hook and every time jump happen on this one set =================
addScene(0, 'c24', {
  svg: `<rect width="${W}" height="${H}" fill="#BFE3F2"/><g transform="translate(0,80)">` + twoShopStreetBG('st', { left: 'RAMESH', right: 'MEENA', sub: 'Rental Boutique' }) +
    `<g transform="translate(110,1180)">${paperTowerSVG('pt', NP)}</g>` +
    bust('ra', RAMESH_SHOP, 300, 1075, .55) + deskSVG(300, 1040, 300) +
    `<g id="file"><rect x="-50" y="-12" width="100" height="16" rx="3" fill="#E7C46A" stroke="${OL}" stroke-width="3"/><rect x="-46" y="-30" width="92" height="20" rx="3" fill="#fff" stroke="${OL}" stroke-width="2.5"/></g>` +
    `<g id="mag">${magnifierSVG(26)}</g>` +
    `<g transform="translate(60,715)"><g id="web" opacity="0">${cobwebSVG(.8)}</g></g>` +
    bust('me', MS, 810, 1075, .55) + `<rect x="600" y="1040" width="440" height="140" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="590" y="1030" width="460" height="22" rx="6" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/>` +
    `<g id="mph">${phoneBack}</g>` +
    `<g id="cu0">${stand('c0', CUST[0], 0, 0, .34)}</g>` +
    [1, 2, 3, 4].map(i => `<g transform="translate(${560 + i * 100},${1200 - 126})"><g data-t="c20+${(i * .15).toFixed(2)}" data-k="rise">${stand('c' + i, CUST[i], 0, 0, .34)}</g></g>`).join('') +
    `<g transform="translate(270,420)"><g data-t="c7" data-out="c9"><g transform="scale(.42)">${thoughtCloudSVG(600, 300)}</g><text x="-60" y="22" font-family="Inter" font-weight="900" font-size="64" fill="${C.red}">???</text></g></g>` +
    `<g transform="translate(810,430)"><g data-t="c15" data-k="drop" data-out="c19">${notifSVG('Meena Rental Boutique', 'New booking 🎉', 480)}</g></g>` +
    `</g>` + confettiSVG('cf', 46),
  html: `<div class="title" style="top:330px;font-size:84px" data-t="0.1" data-out="c5-0.1">SOCHA <span class="g">vs</span> KIYA</div>` +
    darkPill('🤫 Secret: <span class="hl" style="color:#2b0001">last mein</span>', 'c5', 'c6-0.05') +
    darkPill('DIN 1', 'c6', 'c11-0.05') + darkPill('HAFTA 2', 'c11', 'c16-0.05') + darkPill('MAHINA 3', 'c16', 'c21-0.05') + darkPill('SAAL 1', 'c21') +
    `<div class="title" style="top:430px;font-size:60px" data-t="c24-0.6">Secret <span class="g">kya</span> tha? 🤔</div>`,
  upd(t) {
    const c = n => T('c' + n);
    // Ramesh: thinks, plans, reads, then the papers fall
    const fall = E.io(clamp((t - c(22)) / 1.1));
    const cnt = t < c(11) ? 4 : t < c(16) ? lerp(4, 18, clamp((t - c(12)) / 2)) : t < c(21) ? lerp(18, 34, clamp((t - c(17)) / 2)) : lerp(34, NP, clamp((t - c(21)) / .6));
    paperTowerUpd('pt', NP, Math.round(cnt), fall);
    const reading = t > c(16) && t < c(22), planning = t > c(11) && t < c(16), panic = t > c(22) + .3;
    const r = life('ra', t, { pivot: 0, look: panic ? [0, -0.6] : reading ? [0.2, 0.6] : planning ? [0.1, 0.5] : [0.4, -0.6], mouth: panic ? 'o' : t > c(6) ? 'flat' : 'smile', brows: panic ? 'up' : 'worry', tilt: panic ? Math.sin(t * 9) * 4 : -4,
      R: panic ? [150, 100] : reading ? [60, -60] : t > c(6) ? THINK : [9, -14], L: panic ? [150, 100] : planning ? [40, -70] : [9, -14], hR: reading ? 'fist' : 'open', hL: 'open' });
    const [fx, fy] = toScene('ra', r.hl || [0, 0]);
    tf($('file'), planning ? fx : 360, planning ? fy - 10 : 1040, 1, planning ? Math.sin(t * 5) * 8 : 0); op($('file'), t > c(11) && t < c(22) ? 1 : 0);
    const [mx, my] = toScene('ra', r.hr || [0, 0]); tf($('mag'), mx, my - 20, 1, -20); op($('mag'), reading ? 1 : 0);
    op($('web'), clamp((t - c(16) - .4) / .6));
    const sh = t < c(21) ? .45 : lerp(.45, 1, E.io(clamp((t - c(23)) / .8)));
    tf($('st-shL'), 0, 0, 1, 0, 0, 0, sh);
    // Meena: taps something on her phone (we don't see what), first booking, a line outside, a new floor
    const tap = t > c(9) && t < c(11);
    const m = life('me', t, { pivot: 0, look: tap ? [-0.3, 0.4] : t > c(19) ? [0.6, 0.2] : [-0.2, 0], mouth: tap ? 'smile' : t > c(14) ? 'grin' : 'smile', brows: tap ? 'sure' : t > c(14) ? 'up' : 'sure', tilt: tap ? 8 : 4,
      R: tap ? [70, -40] : t > c(23) ? WAVE(t, c(23)) : [9, -14], hR: 'fist', L: t > c(14) && t < c(19) ? CLASP : [9, -14] });
    const [px, py] = toScene('me', m.hr || [0, 0]); tf($('mph'), px, py - 30, 1, Math.sin(t * 6) * 4); op($('mph'), tap ? 1 : 0);
    op($('st-tag'), 0);
    const g = glide(t, c(15), 1.4, 1160, 980); tf($('cu0'), g[0], 1200 - 126 + g[1], 1); op($('cu0'), t > c(15) ? 1 : 0);
    life('c0', t, { look: [-0.8, 0], mouth: 'smile', brows: 'up', tilt: 2, seed: 2 });
    for (let i = 1; i < 5; i++) life('c' + i, t, { look: [-0.6, -0.2], mouth: i % 2 ? 'smile' : 'grin', brows: 'up', seed: i + 3, tilt: Math.sin(t * 2 + i) * 3 });
    op($('st-scaf'), clamp((t - c(20)) / .4) * (1 - clamp((t - c(23) - .6) / .4)));
    const fl = E.out(clamp((t - c(23)) / .8)); tf($('st-fl2'), 0, 500 * (1 - fl), 1, 0, 0, 0, fl); op($('st-fl2'), fl > 0 ? 1 : 0);
    confettiFall('cf', t, c(23) + .5, 46);
  },
  cam: [1.06, 1.04], fx: 540, fy: 700, capY: 1420
});

// ================= S2: THE SECRET — back to Din 1, into Meena's phone: her boutique listed on Anokhi Reet =================
const APP = arHeader(-430) + `<text x="-240" y="-330" font-family="Inter" font-weight="800" font-size="30" fill="#141110">Meena Rental Boutique</text>` +
  `<text x="-240" y="-290" font-family="Inter" font-weight="600" font-size="22" fill="#655C57">Lehenga · Chaniya Choli · Gown</text>` +
  [[C.red, C.redDark], [C.pink, C.pinkDark], [C.teal, C.tealDark], [C.marigold, '#C9821E']].map(([c, d], i) => `<g transform="translate(${-125 + (i % 2) * 250},${-140 + Math.floor(i / 2) * 250})"><rect x="-110" y="-100" width="220" height="220" rx="18" fill="#F6E3CF" stroke="${OL}" stroke-width="3"/>${at(0, -60, lehengaHangerSVG('', { c, d }), .5)}</g>`).join('') +
  `<g transform="translate(0,340)"><g data-t="c27"><rect x="-230" y="-44" width="460" height="88" rx="44" fill="#E3F3EA" stroke="#1F7A4D" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="34" fill="#1F7A4D">✓ Boutique listed</text></g></g>`;
addScene('c24', 'c28', {
  svg: `<rect width="${W}" height="${H}" fill="#F3E3C0"/><circle cx="540" cy="860" r="520" fill="url(#glow)"/>` + rosettes('rv-r', 540, 860, .08, C.goldTan) +
    bust('me2', MS, 250, 1290, .8) +
    `<g id="rv-ph">${phoneSVG('rv-p', 0, 0, 560, 1000, APP)}</g>` +
    `<g transform="translate(830,1060)"><g data-t="c26+0.2" data-k="stamp">${at(0, 0, rubberStampSVG('SECRET', '#D9363E', 64), 1, -12)}</g></g>`,
  html: darkPill('⏪ Din 1', 'c24', '', 330) + pillH(540, 1310, 'c27', '<span class="hl">Anokhi Reet</span> pe listed ✓', 'gold big'),
  capY: 1420,
  upd(t) {
    tf($('rv-r'), 540, 860, 1, t * 5);
    const k = E.out(clamp((t - T('c24')) / .7));
    tf($('rv-ph'), lerp(760, 640, k), lerp(1300, 880, k), lerp(.4, .78, k), lerp(-10, 4, k));
    life('me2', t, { pivot: 0, look: [0.8, -0.3], mouth: t > T('c26') ? 'grin' : 'smile', brows: 'up', tilt: 6, R: [80, 10], hR: 'open', L: [9, -14] });
  }
});

// ================= S3: the end card — list your rental boutique on Anokhi Reet, follow =================
addScene('c28', 9999, {
  svg: shopFrontBG('e2', { sign: 'MEENA', since: 'Rental Boutique · on Anokhi Reet ✓' }) + bust('me3', MS, 540, FLOOR + 30, .85) + counterSVG(FLOOR + 10, '#9C928A') + confettiSVG('cf2', 30),
  html: pillH(540, 360, 'c28', 'Apna <span class="hl">rental boutique</span> list karein', 'gold big') +
    `<div class="pill big" style="left:540px;top:460px;background:#2b0001;color:#F8D36A;border-color:#F8D36A" data-t="c29">on <span class="hl" style="color:#2b0001">Anokhi Reet</span> 🚀</div>` +
    `<div class="follow" style="left:540px;top:570px" data-t="c30"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="e2-b"><span id="e2-f">Follow</span></span></div>`,
  noWm: true,
  upd(t) {
    const w = clamp((t - T('c28')) / .4);
    life('me3', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 4, R: [lerp(9, WAVE(t, T('c28'))[0], E.io(w)), lerp(-14, WAVE(t, T('c28'))[1], E.io(w))], hR: 'open', L: [9, -14] });
    confettiFall('cf2', t, T('c30') + .3, 30);
    const tp = VOICE_END + 1.0, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('e2-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('e2-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});
