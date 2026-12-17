// ===== 50 Saal Baad Dulhan: an emotional story, two voices (Dada = male, the boutique owner = female) =====
// "50 Years Of Love ❤️" stays on top the whole video (reference style). Mouths move only for whoever is talking (SPK).
// New in the library: DS_DADA (+.young), DS_DADI (+.bride, .young), DS_OWNER, bridalBoutiqueBG, glassCounterSVG,
// potliSVG/potliOpen, BW_DEFS + filmGrainSVG (black-and-white flashback), tears(). Reused: mandapBG, thoughtCloudSVG,
// heartBurst, lehengaHangerSVG, weddingThemeBG, RELATIVES_G, phoneSVG/arHeader, fairyLightsSVG.
const DA = DS_DADA, DI = DS_DADI, OW_ = DS_OWNER;
const DIb = Object.assign({}, DI, { drape: null }); // Dadi for waist-up shots (no floor-length pallu)
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const SPK = 'MFF' + 'M'.repeat(10) + 'F'.repeat(8);
function spkAt(t) { let i = 0; for (let k = 1; k <= SPK.length; k++) if (t >= T('c' + k)) i = k; return i ? SPK[i - 1] : ''; }
const talk = (t, who, rest = 'smile') => (t < VOICE_END && spkAt(t) === who) ? talkMouth(t, true) : rest;
const TOP = `<div class="pill" style="left:540px;top:322px;font-size:38px">50 Years Of Love ❤️</div>`;
const SHOP = 'Shringaar Bridals';
const BB = id => bridalBoutiqueBG(id, { sign: SHOP });
const NAMASTE = CLASP;

// ================= S1: a quiet walk into the bridal boutique =================
addScene(0, 'c2', {
  svg: BB('s1') + stand('o1', OW_, 880, 860, .7) +
    `<g id="s1-g"><g id="s1-di">${stand('di1', DI, 0, 0, .72)}</g>${stand('da1', DA, 0, 0, .74)}<g id="s1-pot">${at(0, 0, potliSVG('s1p'), .42)}</g></g>`,
  html: TOP + `<div class="title" style="top:430px;font-size:60px" data-t="0.2" data-out="c1+0.6">A story by<br><span class="g">Anokhi Reet</span></div>`,
  cam: [1.04, 1],
  upd(t) {
    bridalBoutiqueUpd('s1', t);
    const g = glide(t, 0, 2.4, -260, 420); tf($('s1-g'), g[0], 860 + g[1], 1); tf($('s1-di'), -190, 0, 1);
    const h = life('da1', t, { look: [0.8, -0.1], mouth: talk(t, 'M', 'shy'), brows: 'worry', tilt: 5, R: [40, -40], hR: 'fist', L: [20, -10], hL: 'open', sway: 1 });
    if (h) tf($('s1-pot'), h.hr[0], h.hr[1] + 30, 1);
    life('di1', t, { look: [0.8, 0.2], mouth: 'shy', brows: 'up', tilt: 8, L: [20, -10], R: [20, -10], hL: 'open', hR: 'open', seed: 3 });
    life('o1', t, { look: [-0.8, -0.1], mouth: t > T('c1') ? 'smile' : 'flat', brows: 'up', tilt: -5, L: NAMASTE, R: NAMASTE, seed: 5 });
  }
});

// ================= S2: "Ji dada, kiske liye? Pote-poti ki shaadi hai?" =================
addScene('c2', 'c4', {
  svg: BB('s2') + bust('o2', OW_, 540, 1340, 1.15) + glassCounterSVG(1250),
  html: TOP,
  cam: [1, 1.05], fx: 540, fy: 900,
  upd(t) { bridalBoutiqueUpd('s2', t); life('o2', t, { pivot: 0, look: [-0.4, -0.1], mouth: talk(t, 'F', 'smile'), brows: 'up', tilt: -6 + Math.sin(t * 2) * 2, L: CLASP, R: CLASP }); }
});

// ================= S3: "Nahi beta… inke liye." — Dadi hides behind her pallu =================
addScene('c4', 'c5', {
  svg: BB('s3') + bust('da3', DA, 320, 1360, 1.0) + bust('di3', DIb, 760, 1360, 1.0) + at(760, 760, heartBurstSVG('s3h', 8)),
  html: TOP,
  upd(t) {
    bridalBoutiqueUpd('s3', t); heartBurst('s3h', 8, t, T('c4') + .6);
    life('da3', t, { pivot: 0, look: [0.9, -0.1], mouth: talk(t, 'M', 'smile'), brows: 'up', tilt: 6, R: [80, 10], hR: 'open' });
    const hide = t > T('c4') + .5;
    life('di3', t, { pivot: 0, look: hide ? [0, 0.9] : [-0.6, 0], mouth: 'shy', brows: 'up', tilt: hide ? -12 : -4, L: hide ? [150, 135] : [20, -10], hL: 'open', R: hide ? [150, 135] : [20, -10], hR: 'open' });
  }
});

// ================= S4a: Dada's close-up, wet eyes =================
addScene('c5', 'c5+1.5', {
  svg: BB('s4a') + bust('da4', DA, 540, 1360, 1.3),
  html: TOP,
  cam: [1, 1.12], fx: 540, fy: 820,
  upd(t) { life('da4', t, { pivot: 0, look: [0.2, -0.6], mouth: talk(t, 'M', 'flat'), brows: 'worry', tilt: -4 }); tears('da4', t, true); }
});

// ================= S4b: black-and-white flashback — phere in an old saree, no lehenga =================
addScene('c5+1.5', 'c8', {
  svg: BW_DEFS + `<g filter="url(#bw)">${mandapBG('s4b', { fireX: 540 })}<g id="s4-di">${stand('di4', DI.young, 0, 0, .66)}</g><g id="s4-da">${stand('dy4', DA.young, 0, 0, .68)}</g>${flashbackFrameSVG('#E8E2D8')}</g>` + filmGrainSVG('s4f'),
  html: TOP + pillH(540, 420, 'c5+1.7', '50 saal pehle… 🕰️', 'big') + pillH(540, 1240, 'c7+0.3', '<span class="hl">Purani saree</span> · koi lehenga nahi', 'maroon'),
  upd(t) {
    filmGrainUpd('s4f', t); const f = $('s4b-fire'); if (f) tf(f, 0, 0, 1 + Math.sin(t * 13) * .06);
    const a = (t - T('c5')) * .55; // walking slowly round the fire
    [['s4-da', a], ['s4-di', a - .7]].forEach(([id, b]) => { const x = 540 + Math.cos(b) * 300, d = Math.sin(b); tf($(id), x, 900 + d * 50, .9 + d * .1); });
    life('dy4', t, { look: [-Math.sin(a), 0], mouth: 'smile', brows: 'norm', tilt: 3, L: [20, -10], R: [20, -10], hL: 'open', hR: 'open' });
    life('di4', t, { look: [-Math.sin(a - .7), 0.4], mouth: 'shy', brows: 'up', tilt: 6, L: CLASP, R: CLASP, seed: 4 });
  }
});

// ================= S5: back to colour — "Kal hamari pachaasvi saalgirah hai… isko dulhan ke roop mein dekhna hai" =================
addScene('c8', 'c11', {
  svg: BB('s5') + bust('da5', DA, 320, 1360, 1.0) + bust('di5', DIb, 760, 1360, 1.0) +
    `<g data-t="c9+0.3" data-k="pop">${[[690, 860, 16], [650, 800, 24]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${OL}" stroke-width="4"/>`).join('')}${at(540, 560, thoughtCloudSVG(640, 420))}</g>` +
    `<g transform="translate(540,470)"><g data-t="c10" data-k="pop">${stand('db5', DI.bride, 0, 0, .34)}</g></g>` + at(540, 460, heartBurstSVG('s5h', 8)),
  html: TOP + pillH(540, 420, 'c8+0.2', '<span class="hl">50vi</span> saalgirah 💕', 'gold big', 'c9+0.3'),
  upd(t) {
    bridalBoutiqueUpd('s5', t); heartBurst('s5h', 8, t, T('c10') + .4);
    life('da5', t, { pivot: 0, look: [0.9, -0.1], mouth: talk(t, 'M', 'smile'), brows: 'worry', tilt: 6, L: CLASP, R: CLASP }); tears('da5', t, t > T('c9'));
    life('di5', t, { pivot: 0, look: [-0.7, 0.3], mouth: 'shy', brows: 'up', tilt: -6 });
    life('db5', t, { look: [0, -0.2], mouth: 'grin', brows: 'up', tilt: 4, L: CLASP, R: CLASP });
  }
});

// ================= S6: the potli — "Pota bola ki Anokhi Reet pe kiraye pe mil jaata hai. Isme ho jaayega na, beta?" =================
const POTA = arHeader(-430) + `<text x="-240" y="-320" font-family="Inter" font-weight="800" font-size="34" fill="#141110">Pota 👦</text>` +
  `<rect x="-240" y="-280" width="480" height="210" rx="24" fill="#F2EEE9"/><text x="-212" y="-200" font-family="Inter" font-weight="700" font-size="32" fill="#141110">Dadu, Anokhi Reet pe</text><text x="-212" y="-150" font-family="Inter" font-weight="700" font-size="32" fill="#141110">paas ki shop se</text><text x="-212" y="-100" font-family="Inter" font-weight="700" font-size="32" fill="#141110">rent pe milta hai 👍</text>` +
  `<g transform="translate(0,60)">${outfitTile('#B5121B', '#8C0C14', 200)}</g>`;
addScene('c11', 'c14', {
  svg: BB('s6') + bust('da6', DA, 230, 1080, .85) + bust('o6', OW_, 860, 1080, .85) + glassCounterSVG(1080) +
    `<g transform="translate(540,1040)">${potliSVG('s6p')}</g>` +
    `<g transform="translate(540,640)"><g data-t="c11+0.2" data-k="pop" data-out="c12+1">${at(0, 0, phoneSVG('s6ph', 0, 0, 560, 1000, POTA), .42)}</g></g>`,
  html: TOP,
  upd(t) {
    bridalBoutiqueUpd('s6', t); potliOpen('s6p', clamp((t - T('c12') - .8) / .6));
    life('da6', t, { pivot: 0, look: [0.6, 0.4], mouth: talk(t, 'M', 'shy'), brows: 'worry', tilt: 6, R: [90, 60], hR: 'open' });
    life('o6', t, { pivot: 0, look: [-0.6, 0.5], mouth: t > T('c13') ? 'sad' : 'smile', brows: t > T('c13') ? 'worry' : 'up', tilt: -6 });
    tears('o6', t, t > T('c13') + .6);
  }
});

// ================= S7a: "Dada… pachaas saal ke pyaar ka kiraya nahi hota." — she pushes the potli back =================
addScene('c14', 'c16', {
  svg: BB('s7a') + bust('o7', OW_, 540, 1300, 1.12) + glassCounterSVG(1220) + `<g id="s7-pot">${potliSVG('s7p')}</g>`,
  html: TOP,
  cam: [1, 1.05], fx: 540, fy: 900,
  upd(t) {
    bridalBoutiqueUpd('s7a', t); potliOpen('s7p', 1 - clamp((t - T('c15')) / .5));
    const k = E.io(clamp((t - T('c15') - .3) / 1.0)); tf($('s7-pot'), lerp(540, -180, k), 1190, 1);
    life('o7', t, { pivot: 0, look: [-0.3, 0], mouth: talk(t, 'F', 'smile'), brows: 'worry', tilt: -6, L: k > 0 && k < 1 ? [100, 40] : CLASP, hL: 'open', R: CLASP });
    tears('o7', t, true);
  }
});

// ================= S7b: "Ye mera tohfa hai… kal Dadi ko dulhan bana ke laana." — the red bridal lehenga =================
addScene('c16', 'c18', {
  svg: BB('s7b') + stand('da7', DA, 210, 880, .72) + stand('di7', DI, 520, 880, .72) + stand('o7b', OW_, 860, 880, .72) +
    `<g id="s7-l">${lehengaHangerSVG('s7lh', { c: '#B5121B', b: C.gold }, 1.5)}</g>` + at(520, 640, heartBurstSVG('s7h', 10)),
  html: TOP + pillH(540, 420, 'c16+0.3', 'Mera <span class="hl">tohfa</span> 🎁', 'gold big'),
  upd(t) {
    bridalBoutiqueUpd('s7b', t); heartBurst('s7h', 10, t, T('c17') + .3);
    const k = E.io(clamp((t - T('c16') - .2) / 1.2)); tf($('s7-l'), lerp(760, 540, k), lerp(880, 900, k), 1, Math.sin(t * 2) * 3);
    life('o7b', t, { look: [-0.8, 0], mouth: talk(t, 'F', 'smile'), brows: 'up', tilt: -6, L: [100, 30], hL: 'open', R: [100, 30], hR: 'open' }); tears('o7b', t, true);
    const hug = t > T('c17');
    life('di7', t, { look: hug ? [0, 0.6] : [0.6, 0], mouth: hug ? 'sad' : 'o', brows: 'worry', tilt: hug ? -8 : 4, L: hug ? CLASP : [90, 40], R: hug ? CLASP : [90, 40], hL: 'open', hR: 'open' }); tears('di7', t, hug);
    life('da7', t, { look: [0.7, 0], mouth: 'smile', brows: 'worry', tilt: 5, L: NAMASTE, R: NAMASTE }); tears('da7', t, hug);
  }
});

// ================= S8: the anniversary — Dadi the bride, the family claps, freeze frame =================
const FAM = (typeof RELATIVES_G !== 'undefined' ? RELATIVES_G : [DI, DI, DI]).slice(0, 3);
const FREEZE = () => T('c19') + .5;
const famSet = p => weddingThemeBG(p + 'bg', 'white') +
  FAM.map((o, i) => stand(p + 'f' + i, o, [110, 970, 880][i], [880, 880, 940][i], .6)).join('') +
  stand(p + 'da', DA, 400, 900, .74) + stand(p + 'di', DI.bride, 680, 900, .74);
addScene('c18', 'c20', {
  svg: famSet('s8') + confettiSVG('s8c', 40) + `<rect id="s8-flash" width="${W}" height="${H}" fill="#fff" opacity="0"/>` +
    `<g id="s8-frame" opacity="0"><path d="M0,0 H${W} V${H} H0 Z M70,360 V1100 H1010 V360 Z" fill="#FFFDF8" fill-rule="evenodd"/><rect x="70" y="360" width="940" height="740" fill="none" stroke="#E3D3BC" stroke-width="6"/>` +
    `<text x="540" y="1160" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="40" fill="${C.redDark}">Kuch lehenge pehne nahi jaate…</text><text x="540" y="1220" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="40" fill="${C.redDark}">jee liye jaate hain ❤</text></g>`,
  html: TOP,
  upd(t) {
    const tt = Math.min(t, FREEZE()), fz = t > FREEZE();
    confettiFall('s8c', tt, T('c18'));
    op($('s8-flash'), fz ? Math.max(0, 1 - (t - FREEZE()) / .35) : 0); op($('s8-frame'), fz ? 1 : 0);
    life('s8da', tt, { look: [0.8, -0.1], mouth: 'grin', brows: 'up', tilt: 6, R: [40, -40], hR: 'open' });
    life('s8di', tt, { look: [-0.6, 0.2], mouth: 'shy', brows: 'up', tilt: -6, L: CLASP, R: CLASP });
    FAM.forEach((_, i) => { const c = Math.sin(tt * 16 + i) > 0; life('s8f' + i, tt, { look: [i ? -0.6 : 0.6, -0.1], mouth: 'grin', brows: 'up', L: c ? CLASP : [100, 60], R: c ? CLASP : [100, 60], hL: 'open', hR: 'open', seed: i + 2 }); });
  }
});

// ================= S9: end card — Anokhi Reet, har khushi ke liye ek lehenga =================
addScene('c20', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1E2"/><circle cx="540" cy="800" r="560" fill="url(#glow)"/>` + fairyLightsSVG(200) +
    `<g transform="translate(540,720) rotate(-4)"><rect x="-300" y="-250" width="600" height="560" rx="6" fill="#FFFDF8" stroke="#E3D3BC" stroke-width="5"/>` +
    `<clipPath id="s9c"><rect x="-270" y="-220" width="540" height="430"/></clipPath><g clip-path="url(#s9c)"><g transform="translate(-270,-430) scale(.5)">${famSet('s9')}</g></g>` +
    `<text y="270" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="34" fill="${C.redDark}">50 saal baad dulhan ❤</text></g>`,
  html: TOP + `<div class="title" style="top:1080px;font-size:64px" data-t="c20"><span class="g">Anokhi Reet</span></div>` +
    pillH(540, 1180, 'c21', 'Har khushi ke liye ek lehenga ✨', 'gold') +
    pillH(540, 430, 'c21+0.6', 'Apne paas ki shops se lehenga rent karo<br><span class="hl">anokhireet.in</span>') +
    `<div class="follow" style="left:540px;top:1320px" data-t="${(VOICE_END + .5).toFixed(2)}"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="s9-b"><span id="s9-f">Follow</span></span></div>`,
  noWm: true,
  upd(t) {
    const tp = VOICE_END + 1.6, press = t > tp && t < tp + .25 ? .92 : 1;
    const b = $('s9-b'); b.style.transform = `scale(${press})`; b.style.display = 'inline-block';
    const done = t > tp + .12; $('s9-f').textContent = done ? 'Following ✓' : 'Follow'; b.style.background = done ? '#E3F3EA' : '#890304'; b.style.color = done ? '#1F7A4D' : '#FFF2DF';
  }
});
