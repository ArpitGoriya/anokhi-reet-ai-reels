// ===== Aunty ki beti ne mera lehenga pehna (Riya, Pushpa aunty, her daughter Krupa, Riya's Mummy; female voice; app named only at the end) =====
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;padding:16px 24px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const room = (id, o = {}) => homeBG(id, Object.assign({ noClock: true, noShelf: true, noWindow: true }, o));
const doors = (id, open) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1); };
const tick = (x, y, at, r = 24) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><circle r="${r}" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><path d="M${-r * .45},0 L${-r * .1},${r * .35} L${r * .5},${-r * .35}" fill="none" stroke="#fff" stroke-width="${r * .24}" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const chip = (x, y, at, txt) => `<g transform="translate(${x},${y})"><g data-t="${at}" data-k="pop"><rect x="-120" y="-32" width="240" height="64" rx="32" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">${txt}</text></g></g>`;
const hall = id => archStageBG(id, { x: 330, w: 300 });
// hand on cheek, the aunty's classic pose
const CHEEK = [150, -175];

// ================= S1 hook: the engagement — the aunty's daughter in MY lehenga =================
addScene(0, 'c5', {
  svg: hall('s1') + stand('s1u', PUSHPA, 100, feet(.62), .62) + stand('s1k', KRUPA_P, 340, feet(.72), .72) + stand('s1r', RIYA_P.home, 830, feet(.7), .7) +
    chip(340, 860, 'c4', 'Wahi rang ✓') + chip(340, 1000, 'c4+0.6', 'Wahi kaam ✓'),
  html: `<div class="title" style="top:330px;font-size:54px" data-t="-1" data-out="c3-0.1">Taunt wali aunty ki beti…<br><span class="g">MERA</span> lehenga?! 😳</div>` +
    pillH(540, 300, 'c3', 'Har <span class="hl">mohalle</span> mein ek aunty hoti hai 😂', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1380,
  upd(t) {
    life('s1u', t, { mouth: 'grin', brows: 'up', look: [.6, 0], L: [9, -14], R: [120, -60], hR: 'open', tilt: -3, seed: 6 });
    life('s1k', t, { mouth: 'smile', brows: 'up', blush: .4, L: CLASP, R: CLASP, seed: 8 });
    life('s1r', t, { mouth: t > T('c2') ? 'o' : 'flat', brows: 'up', look: [-.8, 0], L: [120, -150], hL: 'open', R: [9, -14], y: hop(t, T('c2'), 16), seed: 2 });
  }
});

// ================= S2 flashback (full colour): last year, twirling in the new red lehenga =================
addScene('c5', 'c6', {
  svg: room('s2', { noWindow: false, winX: 860 }) + `<g id="s2tw">${stand('s2r', RIYA_P.lehenga, 0, -372 * .8, .8)}</g>` + sparks([[260, 600], [820, 560], [240, 1000]], 'c5+0.2'),
  html: pillH(540, 300, 'c5', '⏪ <span class="hl">Pichle saal…</span>', 'maroon'),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1380, tin: .3, trans: 'fade',
  upd(t) { tf($('s2tw'), 540, FLOOR + 40, 1, Math.sin(t * 4) * 5); life('s2r', t, { mouth: 'grin', brows: 'up', L: [150, -60], hL: 'open', R: [150, -60], hR: 'open', tilt: Math.sin(t * 4) * 5, seed: 2 }); }
});

// ================= S3 the corridor: Pushpa aunty peeks out — "Paisa BARBAAD!" =================
addScene('c6', 'c9', {
  svg: societyCorridorBG('s3').replace(`<g id="s3-d0"`, stand('s3u', PUSHPA, 230, feet(.7), .7) + `<g id="s3-d0"`) + stand('s3r', RIYA_P.home, 800, feet(.72), .72) +
    `<g id="s3bag"><g transform="scale(.5)">${bagSVG ? bagSVG(0, 0, C.red) : ''}</g></g>`,
  html: bub(560, 360, 820, 'c7', '', '"Itna <span class="hl">mehenga</span>? Ek din ke liye? Paisa <b>BARBAAD</b>!" 🙄', 36),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    doorPeek('s3', P(t, T('c6') + .1, .5, E.out));
    life('s3u', t, { speak: t > T('c7'), mouth: t > T('c7') ? 'talk' : 'o', brows: 'up', look: [.8, 0], L: [9, -14], R: CHEEK, hR: 'open', tilt: 6, seed: 6 });
    const B = life('s3r', t, { mouth: t > T('c8') ? 'sad' : 'smile', brows: t > T('c8') ? 'worry' : 'up', look: [-.8, 0], L: [9, -14], R: [40, -20], hR: 'fist', seed: 2 });
    atHand('s3bag', 's3r', B.hr, 0, 40, 0);
  }
});

// ================= S4 worn once, locked in the almari =================
addScene('c9', 'c11', {
  svg: room('s4') + almirahSVG('s4a', 540, FLOOR + 20, 1.45),
  html: pillH(540, 300, 'c9', '<span class="hl">1 baar</span> ✓ · Almari mein band 🔒', 'maroon'),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1380, tin: .2, trans: 'fade',
  init(s) { $('s4a-inside').innerHTML = `<path d="M-145,-470 H145" stroke="${C.goldTan}" stroke-width="8"/><g transform="translate(0,-390)">${lehengaHangerSVG('', RED_LEHENGA, .5)}</g>`; },
  upd(t) { doors('s4a', 1 - P(t, T('c10'), .6, E.io)); }
});

// ================= S5 she lists it (app name hidden) =================
function listRow(y, txt, at) {
  return `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-220" y="-40" width="440" height="80" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
    `<text x="-190" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text></g></g>` + tick(180, y, at);
}
const listing = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() +
  `<g transform="translate(0,-170)"><rect x="-150" y="-160" width="300" height="300" rx="20" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>${lehengaHangerSVG('', RED_LEHENGA, .6)}</g>` +
  listRow(80, 'Red Lehenga', 'c11+0.3') + listRow(180, 'Rent par', 'c11+0.9');
addScene('c11', 'c12', {
  svg: room('s5', { noWindow: false, winX: 90 }) + stand('s5r', RIYA_P.home, 270, feet(.74), .74) +
    `<g transform="translate(760,800) scale(.66)"><g data-t="c11" data-k="pop">${phoneSVG('s5p', 0, 0, 560, 1000, listing)}</g></g>`,
  html: pillH(540, 300, 'c11+0.9', 'Red Lehenga · <span class="hl">Rent par</span> ✓', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 820, capY: 1380, tin: .2, trans: 'fade',
  upd(t) { life('s5r', t, { mouth: 'smile', brows: 'up', look: [.8, 0], L: [9, -14], R: [150, -80], hR: 'point', seed: 2 }); }
});

// ================= S6 Asli TWIST card =================
addScene('c12', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#5A0F1C"/><circle cx="540" cy="860" r="520" fill="#7A1426"/>` + rosettes('s6r', 540, 860, .14, '#A8323F') +
    `<g transform="translate(540,800)"><g data-t="c12+0.1" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="150" fill="#fff">Asli</text><text y="170" text-anchor="middle" font-family="Inter" font-weight="900" font-size="190" fill="${C.gold}">TWIST!</text><text y="330" text-anchor="middle" font-size="120">🔥</text></g></g>` +
    sparks([[200, 560], [880, 600], [180, 1200], [900, 1240]], 'c12+0.3'),
  noWm: true, capY: 1380, tin: .15, trans: 'fade',
  upd(t) { tf($('s6r'), 540, 860, 1, t * 20); }
});

// ================= S7 Krupa's engagement: ring ceremony, the aunty showing her off =================
addScene('c13', 'c15', {
  svg: hall('s7') + stand('s7k', KRUPA_P, 270, feet(.72), .72) + stand('s7m', MANGETAR_K, 470, feet(.76), .76) + stand('s7u', PUSHPA, 780, feet(.68), .68) +
    `<g transform="translate(370,930)"><g data-t="c13+0.5" data-k="pop" data-bob="5">${ringSVG(1.1)}</g></g>` + sparks([[300, 560], [450, 600]], 'c13+0.7'),
  html: pillH(540, 300, 'c13', 'Krupa ki <span class="hl">engagement</span> 💍', 'gold', 'c14-0.05') + pillH(540, 300, 'c14', '…aur Krupa ne <span class="hl">wahi lehenga</span> pehna 😳', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    life('s7k', t, { mouth: 'grin', brows: 'up', blush: .5, look: [.8, 0], L: [9, -14], R: [60, -20], hR: 'open', seed: 8 });
    life('s7m', t, { mouth: 'grin', brows: 'up', look: [-.8, 0], L: [50, -20], hL: 'fist', R: [9, -14], seed: 4 });
    life('s7u', t, { mouth: 'big', brows: 'up', look: [-.4, 0], L: [150, -150], hL: 'open', R: [150, -60], hR: 'point', y: hop(t, T('c13') + .8, 14), seed: 6 });
  }
});

// ================= S8 Riya checks her phone: the booking — that same lehenga =================
addScene('c15', 'c18', {
  svg: hall('s8') + stand('s8k', KRUPA_P, 230, feet(.6), .6) + stand('s8r', RIYA_P.home, 720, feet(.78), .78) + `<g id="s8ph">${phoneBackSVG(.48)}</g>` +
    `<g transform="translate(540,440)"><g data-t="c16" data-k="slideR">${notifSVG('Booking ✓', 'Red Lehenga 👗 · booking aayi', 680)}</g></g>` +
    `<g transform="translate(960,600)"><g data-t="c17+0.2" data-k="pop" data-bob="6"><text text-anchor="middle" font-size="110">💡</text></g></g>`,
  html: pillH(540, 300, 'c17', '<span class="hl">Wahi</span> lehenga! 😳', 'maroon'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    life('s8k', t, { mouth: 'smile', brows: 'up', L: CLASP, R: CLASP, seed: 8 });
    const B = life('s8r', t, { mouth: t > T('c17') ? 'big' : 'o', brows: 'up', look: t > T('c17') ? [-.8, 0] : [.3, .4], L: [9, -14], R: [120, -110], hR: 'fist', y: hop(t, T('c17'), 14), seed: 2 });
    atHand('s8ph', 's8r', B.hr, 10, -40, -6);
  }
});

// ================= S9 the aunty spots Riya, freezes, walks over: "Beta… paisa wasool ho gaya tera" =================
addScene('c18', 'c21', {
  svg: hall('s9') + `<g id="s9uw">${stand('s9u', PUSHPA, 0, -372 * .7, .7)}</g>` + stand('s9r', RIYA_P.home, 800, feet(.74), .74),
  html: pillH(540, 300, 'c18', 'Aunty ne mujhe <span class="hl">dekha</span>… 😶', 'gold', 'c20-0.05') +
    bub(520, 380, 760, 'c20', '', '"Beta… <span class="hl">paisa wasool</span> ho gaya tera" 😅', 40),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    const walk = P(t, T('c19'), 1.1, E.io);
    tf($('s9uw'), lerp(220, 520, walk), FLOOR + 40 + Math.abs(Math.sin(walk * Math.PI * 4)) * -8, 1, 0);
    const frozen = t < T('c19');
    life('s9u', t, { speak: t > T('c20'), mouth: t > T('c20') ? 'shy' : frozen ? 'o' : 'flat', brows: frozen ? 'up' : 'worry', look: [.8, 0], blush: t > T('c20') ? .5 : 0, sweat: t > T('c20') ? 1 : 0, L: frozen ? [9, -14] : CLASP, R: frozen ? [9, -14] : CLASP, seed: 6 });
    life('s9r', t, { mouth: t > T('c20') + .6 ? 'grin' : 'smile', brows: 'up', look: [-.8, 0], L: CLASP, R: CLASP, seed: 2 });
  }
});

// ================= S10 the light win: Mummy smug behind, Riya winks =================
addScene('c21', 'c23', {
  svg: room('s10', { noWindow: false, winX: 860 }) + stand('s10m', MUMMY_RP, 780, feet(.72), .72) + stand('s10r', RIYA_P.home, 360, feet(.76), .76),
  html: `<div class="title" style="top:330px;font-size:56px" data-t="c21">Taunt ka jawab…<br><span class="g">lehenga</span> ne diya 😎</div>` +
    pillH(540, 490, 'c22', 'Taunt gaya ❌ · <span class="hl">Kamaai</span> aayi ✅', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    life('s10m', t, { mouth: 'smile', brows: 'sure', look: [-.4, 0], L: CLASP, R: CLASP, tilt: -5, seed: 5 });
    const wink = t > T('c21') + .5;
    life('s10r', t, { mouth: 'grin', brows: wink ? 'sure' : 'up', look: [0, 0], L: [9, -14], R: wink ? [150, -150] : [9, -14], hR: 'point', tilt: wink ? 6 : 0, seed: 2 });
  }
});

// ================= S11 Anokhi Reet reveal + CTA: Comment RENT =================
function listingCard() {
  return `<rect x="-300" y="-380" width="600" height="760" rx="30" fill="#fff" stroke="${OL}" stroke-width="${OW}"/>` + `<g transform="translate(0,-40) scale(1.07)">${arHeader(-310)}</g>` +
    `<rect x="-260" y="-260" width="520" height="400" rx="20" fill="${C.cream}"/><circle cx="0" cy="-70" r="170" fill="#FBE3D6"/>${stand('s11mini', RIYA_P.lehenga, 0, 128 - 372 * .4, .4)}` +
    `<text x="-250" y="200" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">Red lehenga 👗</text>` +
    `<text x="-250" y="250" font-family="Inter" font-weight="700" font-size="30" fill="#655C57">Engagement · Rent</text>` +
    `<g transform="translate(0,315)"><rect x="-160" y="-38" width="320" height="76" rx="38" fill="${C.emerald}" stroke="${OL}" stroke-width="4"/><text y="13" text-anchor="middle" font-family="Inter" font-weight="900" font-size="36" fill="#fff">Booked ✓</text></g>`;
}
addScene('c23', 'c25e+0.3', {
  svg: room('s11', { noWindow: false, winX: 90 }) + rosettes('s11r', 540, 760, .12, C.goldTan) +
    `<g transform="translate(540,800)"><g data-t="c23" data-k="pop" data-out="c25-0.35"><g transform="scale(.78)">${listingCard()}</g></g></g>` +
    `<g data-t="c25-0.35" data-k="fade">${stand('s11a', RIYA_P.home, 540, feet(.8), .8)}</g>` +
    `<g transform="translate(540,520)"><g data-t="c25-0.2" data-k="pop">${commentBoxSVG('s11c', 720)}</g></g>`,
  html: pillH(540, 300, 'c23', '<span class="hl">Anokhi Reet</span> ✨', 'maroon', 'c24-0.05') + pillH(540, 300, 'c24', 'Apne outfits <span class="hl">rent par do</span>, aur kamao ✨', 'gold', 'c25-0.35') +
    `<div class="title" style="top:350px;font-size:72px" data-t="c25">Comment <span class="g">RENT</span> 👇</div>`,
  cam: [1, 1.04], fy: 860, capY: 1380, tin: .2, trans: 'fade',
  upd(t) {
    tf($('s11r'), 540, 760, 1, t * 6);
    life('s11a', t, { speak: true, brows: 'up', look: [0, 0], L: t > T('c25') ? [150, -40] : [9, -14], hL: 'point', R: [9, -14], tilt: 4, seed: 2 });
    commentType('s11c', t, T('c25') + .1, 'RENT', 720, 10);
  }
});

// ================= follow card: everyone full-body, the aunty smiling too =================
addScene('c25e+0.3', 9999, {
  svg: room('s12') + rosettes('s12r', 540, 780, .1, C.goldTan) + stand('s12m', MUMMY_RP, 120, feet(.6), .6) + stand('s12u', PUSHPA, 950, feet(.6), .6) +
    stand('s12k', KRUPA_P, 720, feet(.66), .66) + stand('s12a', RIYA_P.home, 380, feet(.72), .72),
  html: `<div class="follow" style="left:540px;top:430px" data-t="c25e+0.4"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn">Follow</span></div>`,
  noWm: true, tin: .3, trans: 'rise',
  upd(t) {
    tf($('s12r'), 540, 780, 1, t * 5);
    life('s12a', t, { mouth: 'grin', brows: 'up', tilt: 3, L: CLASP, R: CLASP, seed: 2 });
    life('s12k', t, { mouth: 'grin', brows: 'up', tilt: -3, L: CLASP, R: CLASP, seed: 8 });
    life('s12m', t, { mouth: 'smile', brows: 'up', L: CLASP, R: CLASP, seed: 5 });
    life('s12u', t, { mouth: 'grin', brows: 'up', blush: .3, L: [9, -14], R: [150, -150], hR: 'open', tilt: -4, seed: 6 });
  }
});
