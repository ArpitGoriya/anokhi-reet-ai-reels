// ===== Socha vs Kiya: one street, two shops, time jumps (Din 1 → Hafta 2 → Mahina 3 → Saal 1), then the end card =====
// Rameshbhai (RAMESH_SHOP) keeps planning; Meena ben (MEENA.shop) lists on Anokhi Reet the same day.
// New in the library: twoShopStreetBG, paperTowerSVG/paperTowerUpd.
const MS = MEENA.shop;
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const CUST = [dress(CUSTOMER_W, {}), dress(COLLEGE_GIRL, {}), dress(CUSTOMER_W, { top: '#7A4FA0', topD: '#5E3A7E' }), dress(COLLEGE_GIRL, { top: C.marigold, topD: '#C9821E' }), dress(CUSTOMER_W, { top: C.teal, topD: C.tealDark })];
const NP = 44;
const phoneMini = `<rect x="-34" y="-58" width="68" height="116" rx="12" fill="#1E1715" stroke="${OL}" stroke-width="4"/><rect x="-26" y="-48" width="52" height="92" rx="6" fill="#F6E3CF"/>`;
const timePill = (txt, a, b) => `<div class="pill big" style="left:540px;top:330px;background:#2b0001;color:#F8D36A;border-color:#F8D36A" data-t="${a}"${b ? ` data-out="${b}"` : ''}>${txt}</div>`;

// ================= S1: the street — every beat happens on this one set =================
addScene(0, 'c25', {
  svg: `<rect width="${W}" height="${H}" fill="#BFE3F2"/><g transform="translate(0,80)">` + twoShopStreetBG('st') +
    `<g transform="translate(110,1180)">${paperTowerSVG('pt', NP)}</g>` +
    bust('ra', RAMESH_SHOP, 300, 1075, .55) + deskSVG(300, 1040, 300) +
    `<g id="file"><rect x="-50" y="-12" width="100" height="16" rx="3" fill="#E7C46A" stroke="${OL}" stroke-width="3"/><rect x="-46" y="-30" width="92" height="20" rx="3" fill="#fff" stroke="${OL}" stroke-width="2.5"/></g>` +
    `<g id="mag">${magnifierSVG(26)}</g>` +
    `<g transform="translate(60,715)"><g id="web" opacity="0">${cobwebSVG(.8)}</g></g>` +
    bust('me', MS, 810, 1075, .55) + `<rect x="600" y="1040" width="440" height="140" fill="${C.wood}" stroke="${OL}" stroke-width="${OW}"/><rect x="590" y="1030" width="460" height="22" rx="6" fill="${C.woodLight}" stroke="${OL}" stroke-width="4"/>` +
    `<g id="mph">${phoneMini}</g><circle id="flash" cx="0" cy="0" r="120" fill="#fff" opacity="0"/>` +
    `<g id="cu0">${stand('c0', CUST[0], 0, 0, .34)}</g>` +
    [1, 2, 3, 4].map(i => `<g transform="translate(${560 + i * 100},${1200 - 126})"><g data-t="c18+${(i * .15).toFixed(2)}" data-k="rise">${stand('c' + i, CUST[i], 0, 0, .34)}</g></g>`).join('') +
    `<g transform="translate(270,420)"><g data-t="c4" data-out="c6"><g transform="scale(.42)">${thoughtCloudSVG(600, 300)}</g>${at(-30, -6, phoneMini, .9)}<text x="50" y="22" font-family="Inter" font-weight="900" font-size="70" fill="${C.red}">?</text></g></g>` +
    `<g transform="translate(810,430)"><g data-t="c8" data-out="c9">${toastSVG('Listed on Anokhi Reet', 460)}</g></g>` +
    `<g transform="translate(810,430)"><g data-t="c13" data-k="drop" data-out="c17">${notifSVG('Anokhi Reet', 'New booking 🎉', 460)}</g></g>` +
    `</g>` + confettiSVG('cf', 46),
  html: `<div class="title" style="top:330px;font-size:84px" data-t="0.1" data-out="c3-0.1">SOCHA <span class="g">vs</span> KIYA</div>` +
    timePill('DIN 1', 'c3', 'c9-0.05') + timePill('HAFTA 2', 'c9', 'c14-0.05') + timePill('MAHINA 3', 'c14', 'c19-0.05') + timePill('SAAL 1', 'c19', 'c22-0.05') +
    `<div class="title" style="top:430px;font-size:52px" data-t="c22">Planning achhi hai…<br>dukaan <span class="g">SHURU</span> karne se chalti hai</div>`,
  upd(t) {
    const c = n => T('c' + n);
    // Ramesh: thinks, plans, reads, then the papers fall
    const fall = E.io(clamp((t - c(20)) / 1.1));
    const cnt = t < c(9) ? 4 : t < c(14) ? lerp(4, 18, clamp((t - c(10)) / 2)) : t < c(19) ? lerp(18, 34, clamp((t - c(15)) / 2)) : lerp(34, NP, clamp((t - c(19)) / .6));
    paperTowerUpd('pt', NP, Math.round(cnt), fall);
    const reading = t > c(14) && t < c(20), planning = t > c(9) && t < c(14), panic = t > c(20) + .3;
    const r = life('ra', t, { pivot: 0, look: panic ? [0, -0.6] : reading ? [0.2, 0.6] : planning ? [0.1, 0.5] : [0.4, -0.6], mouth: panic ? 'o' : t > c(3) ? 'flat' : 'smile', brows: panic ? 'up' : 'worry', tilt: panic ? Math.sin(t * 9) * 4 : -4,
      R: panic ? [150, 100] : reading ? [60, -60] : t > c(3) ? THINK : [9, -14], L: panic ? [150, 100] : planning ? [40, -70] : [9, -14], hR: reading ? 'fist' : 'open', hL: 'open' });
    const [fx, fy] = toScene('ra', r.hl || [0, 0]);
    tf($('file'), planning ? fx : 360, planning ? fy - 10 : 1040, 1, planning ? Math.sin(t * 5) * 8 : 0); op($('file'), t > c(9) && t < c(20) ? 1 : 0);
    const [mx, my] = toScene('ra', r.hr || [0, 0]); tf($('mag'), mx, my - 20, 1, -20); op($('mag'), reading ? 1 : 0);
    op($('web'), clamp((t - c(14) - .4) / .6));
    const sh = t < c(19) ? .45 : lerp(.45, 1, E.io(clamp((t - c(21)) / .8)));
    tf($('st-shL'), 0, 0, 1, 0, 0, 0, sh);
    // Meena: lists her outfits, first booking, a line outside, a new floor
    const shoot = t > c(6) && t < c(8) + .2;
    const m = life('me', t, { pivot: 0, look: shoot ? [-0.4, -0.5] : t > c(17) ? [0.6, 0.2] : [-0.2, 0], mouth: t > c(12) ? 'grin' : 'smile', brows: t > c(12) ? 'up' : 'sure', tilt: 4,
      R: shoot ? [110, 40] : t > c(21) ? WAVE(t, c(21)) : [9, -14], hR: shoot ? 'fist' : 'open', L: t > c(12) && t < c(17) ? CLASP : [9, -14] });
    const [px, py] = toScene('me', m.hr || [0, 0]); tf($('mph'), px, py - 30, 1, -10); op($('mph'), shoot ? 1 : 0);
    const fk = clamp((t - c(7) - .1) / .35); tf($('flash'), px, py - 30, 1); op($('flash'), fk > 0 && fk < 1 ? .8 * (1 - fk) : 0);
    op($('st-tag'), clamp((t - c(8)) / .3));
    const g = glide(t, c(13), 1.4, 1160, 980); tf($('cu0'), g[0], 1200 - 126 + g[1], 1); op($('cu0'), t > c(13) ? 1 : 0);
    life('c0', t, { look: [-0.8, 0], mouth: 'smile', brows: 'up', tilt: 2, seed: 2 });
    for (let i = 1; i < 5; i++) life('c' + i, t, { look: [-0.6, -0.2], mouth: i % 2 ? 'smile' : 'grin', brows: 'up', seed: i + 3, tilt: Math.sin(t * 2 + i) * 3 });
    op($('st-scaf'), clamp((t - c(18)) / .4) * (1 - clamp((t - c(21) - .6) / .4)));
    const fl = E.out(clamp((t - c(21)) / .8)); tf($('st-fl2'), 0, 500 * (1 - fl), 1, 0, 0, 0, fl); op($('st-fl2'), fl > 0 ? 1 : 0);
    confettiFall('cf', t, c(21) + .5, 46);
  },
  cam: [1.06, 1.04], fx: 540, fy: 700, capY: 1420
});

// ================= S2: the end card — list your shop on Anokhi Reet, follow =================
addScene('c25', 9999, {
  svg: shopFrontBG('e2', { sign: 'MEENA RENTALS', since: 'on Anokhi Reet ✓' }) + bust('me2', MS, 540, FLOOR + 30, .85) + counterSVG(FLOOR + 10, '#9C928A') + confettiSVG('cf2', 30),
  html: pillH(540, 360, 'c25', 'Apni shop <span class="hl">Anokhi Reet</span> pe list karein', 'gold big') +
    `<div class="pill big" style="left:540px;top:460px;background:#2b0001;color:#F8D36A;border-color:#F8D36A" data-t="c26+0.4">Aaj hi <span class="hl" style="color:#2b0001">SHURU</span> karo 🚀</div>` +
    `<div class="follow" style="left:540px;top:570px" data-t="c27"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="e2-b"><span id="e2-f">Follow</span></span></div>`,
  noWm: true,
  upd(t) {
    const w = clamp((t - T('c25')) / .4);
    life('me2', t, { pivot: 0, mouth: 'grin', brows: 'up', tilt: 4, R: [lerp(9, WAVE(t, T('c25'))[0], E.io(w)), lerp(-14, WAVE(t, T('c25'))[1], E.io(w))], hR: 'open', L: [9, -14] });
    confettiFall('cf2', t, T('c27') + .3, 30);
    const tp = VOICE_END + 1.0, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('e2-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('e2-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});
