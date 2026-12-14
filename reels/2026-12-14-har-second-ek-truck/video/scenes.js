// ===== Har second ek truck kapda kachre mein 🚛 (female voice) =====
// Anaya (ANAYA_T) narrates. Grey first half (landfill, truck, smoke, almari), a clear switch to bright colours at
// "Lekin agar…" (c9). The red lehenga has a face (laaliSVG): sad in the almari, smiling once it goes on rent.
// The UN fact card is word for word from the brief. No amounts. App = "ek app" / "? ? ?" until the reveal.
const AN = ANAYA_T, GIRLS = TRUCK_GIRLS;
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const flash = (id, col = '#fff') => `<rect id="${id}" width="${W}" height="${H}" fill="${col}" opacity="0"/>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(24, C.gold)}</g></g>`).join('');
const LBL = (at, html, out = '', top = 340, fs = 44) => `<div class="pill gold" style="left:540px;top:${top}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const EMO = (id, x, y, e, fs = 90) => `<g transform="translate(${x},${y})"><g id="${id}" opacity="0"><text font-size="${fs}" text-anchor="middle" y="${fs * .35}">${e}</text></g></g>`;
const popIn = (id, t, at, s0 = 1) => { const k = P(t, at, .35, E.back); op($(id), t > at ? 1 : 0); tf($(id), 0, 0, lerp(.3, s0, k)); };
const grey = (id, inner, sat = .3) => `<g id="${id}" style="filter:saturate(${sat})">${inner}</g>`;
const setSat = (id, v) => { $(id).style.filter = `saturate(${v.toFixed(2)})`; };
const HOME = id => homeBG(id, { noShelf: true, noClock: true });
// the stopwatch in the top-right corner, counting real seconds from 0
const WATCH = (id, x = 950, y = 540) => `<g transform="translate(${x},${y}) scale(.72)">${stopwatchSVG(id)}</g>`;
const watch = (id, t) => { $(id + '-n').textContent = `${Math.max(1, Math.floor(t) + 1)}s`; tf($(id + '-h'), 0, 0, 1, (t % 1) * 360); };
const LEH_IN = id => `<g transform="translate(0,-450)">${laaliSVG(id, .78, { look: LAALI_LOOK })}</g>`;
const doors = (id, k) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, k), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, k), 0, 150, 0, 1); }; // k 1 = open

// ================= S1 a reel opens on a phone → the grey landfill, a garbage truck tips clothes — "Har SECOND… 1 TRUCK" =================
addScene(0, 'c3', {
  svg: landfillBG('s1l', { pileX: 220, pileW: 460 }) + `<g id="s1tr" transform="translate(700,${FLOOR - 40})">${garbageTruckSVG('s1t')}</g>` +
    `<g id="s1ph"><rect width="${W}" height="${H}" fill="#1E1E24"/><g transform="translate(540,900) scale(.9)">${phoneSVG('s1p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#2E2E33"/><text y="20" text-anchor="middle" font-size="120">▶️</text>`)}</g></g>` + WATCH('s1w'),
  html: `<div class="title" style="top:330px;font-size:46px" data-t="1.2">Har <span class="g">SECOND</span>…<br>1 <span class="g">TRUCK</span> kapda kachre mein 🚛😳</div>`,
  noWm: true, cam: [1, 1.04], fy: 900, capY: 1300,
  upd(t) {
    watch('s1w', t); const z = P(t, .9, .4, E.in); op($('s1ph'), 1 - z); tf($('s1ph'), 540 * z, 900 * z, 1 - z * .9);
    tf($('s1tr'), lerp(1200, 700, P(t, 1.1, .8, E.out)), FLOOR - 40);
    const tip = P(t, 2.4, .8); tf($('s1t-bed'), 0, 0, 1, -38 * tip, -250, -70);
    op($('s1t-spill'), t > 2.4 ? 1 : 0); tf($('s1t-spill'), -tip * 140, tip * 180, 1, -tip * 20);
  }
});

// ================= S2 Anaya, serious; a truck rolls past every second; the UN fact card; the burning heap =================
addScene('c3', 'c7', {
  svg: landfillBG('s2l', { fire: true, pileX: 300, pileW: 520 }) + `<g id="s2tr" transform="translate(-400,${FLOOR - 40}) scale(.7)">${garbageTruckSVG('s2t')}</g>` +
    stand('s2a', AN, 150, feet(.56), .56) + WATCH('s2w', 970, 820) +
    `<g transform="translate(560,560) scale(.92)"><g id="s2c" opacity="0">${factCardSVG('s2fc', ['"Har second, 1 truck kapda', 'landfill ya jalaya jaata hai"'], '– UN, 2019', 900)}</g></g>`,
  html: `<div class="pill gold" style="left:540px;top:340px;font-size:42px" data-t="c3" data-out="c5-0.05">Ye main nahi keh rahi… 🙅‍♀️</div>` +
    `<div class="pill gold" style="left:540px;top:340px;font-size:42px" data-t="c5">Landfill 🗑️ ya <span class="hl">JALAYA</span> 🔥</div>`,
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1300,
  upd(t) {
    watch('s2w', t); smokeRise('s2l', t, 860, 1000);
    const k = ((t - T('c3')) % 1.4) / 1.4; tf($('s2tr'), lerp(-400, 1500, k), FLOOR - 40, .7);
    popIn('s2c', t, T('c4') + .2);
    life('s2a', t, { mouth: talkMouth(t, true), brows: 'worry', look: [.6, -.2], R: t > T('c3') && t < T('c4') ? [150, -150] : CLASP, hR: 'open', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S3 (grey) a bride twirls in the red lehenga, one photo flash — "1 baar pehna 📸" =================
addScene('c7', 'c8', {
  svg: grey('s3g', functionBG('shaadi', 's3f') + stand('s3b', GIRLS[0], 540, feet(.86), .86)) + flash('s3fl') +
    EMO('s3cam', 880, 560, '📸', 100),
  html: LBL('c7', '<span class="hl">1 baar</span> pehna 📸', '', 340, 48),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    const tw = Math.sin((t - T('c7')) * 4) * 10;
    life('s3b', t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: tw * .4, R: [150, -150], hR: 'open', L: [150, -40], hL: 'open', seed: 2 });
    tf($('s3b'), tw * 2, 0); const f = t - T('c7') - 1.6; op($('s3fl'), f > 0 && f < .25 ? (1 - f / .25) * .8 : 0); popIn('s3cam', t, T('c7') + 1.4);
  }
});

// ================= S4 (grey) into the almari, doors shut, cobwebs, years fly; the door creaks, the sad lehenga eyes the dustbin =================
addScene('c8', 'c9', {
  svg: grey('s4g', HOME('s4h') + almirahSVG('s4al', 420, FLOOR, 1.25) + `<g transform="translate(232,${FLOOR - 700})">${cobwebSVG(.9)}</g>` +
    `<g transform="translate(820,${FLOOR + 30})"><g id="s4bin" opacity="0">${dustbinSVG(1.1)}</g></g>`) +
    ['2024', '2025', '2026'].map((y, i) => `<g transform="translate(${740 + i * 60},${560 + i * 30})"><g id="s4y${i}" opacity="0"><rect x="-80" y="-50" width="160" height="100" rx="14" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.text}">${y}</text></g></g>`).join(''),
  html: `<div class="pill gold" style="left:540px;top:340px;font-size:40px" data-t="c8">Saalon <span class="hl">ALMARI</span> 🔒 → <span class="hl">Phir?</span> 🗑️</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  init() { $('s4al-inside').innerHTML = LEH_IN('s4L'); },
  upd(t) {
    const t0 = T('c8'), shut = P(t, t0, .3, E.in), open = P(t, t0 + 1.4, .4);
    doors('s4al', Math.max(1 - shut, open * .7));
    for (let i = 0; i < 3; i++) { const k = P(t, t0 + .35 + i * .3, .5); op($(`s4y${i}`), k > 0 && k < 1 ? 1 - k * .3 : 0); tf($(`s4y${i}`), k * 260, -k * 340, 1, k * 30); }
    op($('s4bin'), P(t, t0 + 1.5, .3)); laaliMood('s4L', t, 'sad', { look: [1, .5], tear: t > t0 + 1.8 });
  }
});

// ================= S5 THE TURN: colours come back, the lehenga steps out of the almari and smiles =================
addScene('c9', 'c10', {
  svg: grey('s5g', HOME('s5h') + almirahSVG('s5al', 300, FLOOR, 1.1) + `<g id="s5Lw" transform="translate(300,${FLOOR - 450})">${laaliSVG('s5L', .78, { look: LAALI_LOOK })}</g>` +
    `<g transform="translate(860,${FLOOR + 30})"><g id="s5bin">${dustbinSVG(1)}</g></g>`) + sparks([[600, 560], [880, 620], [520, 980]], 'c9+0.5'),
  html: `<div class="pill gold" style="left:540px;top:340px;font-size:46px" data-t="c9+0.3">Lekin… <span class="hl">RENT</span> pe? ✨</div>`,
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) {
    const k = P(t, T('c9') + .1, .7); setSat('s5g', lerp(.3, 1, k)); doors('s5al', 1);
    const out = P(t, T('c9') + .6, .8, E.out); tf($('s5Lw'), lerp(300, 640, out), FLOOR - 450 - Math.abs(Math.sin(t * 6)) * 20 * out);
    op($('s5bin'), 1 - P(t, T('c9') + .8, .4));
    laaliMood('s5L', t, out > .5 ? 'star' : 'worry', { look: [-.4, 0], sway: 6 });
  }
});

// ================= S6 one lehenga, four weddings, four girls — 🔄 — "RENT = 1 outfit, KAI shaadiyan" =================
const FUNCS = ['mehendi', 'sangeet', 'haldi', 'shaadi'];
addScene('c10', 'c11', {
  svg: FUNCS.map((f, i) => `<g id="s6l${i}" opacity="${i ? 0 : 1}">${functionBG(f, 's6f' + i)}${stand(`s6g${i}`, GIRLS[i], 540, feet(.84), .84)}</g>`).join('') +
    `<g transform="translate(920,520)"><g id="s6loop"><circle r="74" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="26" text-anchor="middle" font-size="76">🔄</text></g></g>` +
    `<g transform="translate(160,520)"><rect x="-70" y="-44" width="140" height="88" rx="44" fill="${C.red}" stroke="${OL}" stroke-width="4"/><text id="s6n" y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#fff">1/4</text></g>`,
  html: LBL('c10', '<span class="hl">RENT</span> = 1 outfit, <span class="hl">KAI</span> shaadiyan 🔄💃', '', 330, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  upd(t) {
    const d = (T('c11') - T('c10')) / 4, n = clamp(Math.floor((t - T('c10')) / d), 0, 3);
    for (let i = 0; i < 4; i++) { op($(`s6l${i}`), i === n ? 1 : 0); life(`s6g${i}`, t, { mouth: 'grin', brows: 'up', look: [0, 0], tilt: Math.sin(t * 3 + i) * 6, R: [150, -150], hR: 'open', L: i % 2 ? [150, -40] : CLASP, hL: 'open', seed: i }); }
    $('s6n').textContent = `${n + 1}/4`; tf($('s6loop'), 0, 0, 1, t * 200);
  }
});

// ================= S7 Anaya with a big phone ("? ? ?"): City → Occasion → outfits from different shops → Rent ✓ =================
addScene('c11', 'c13', {
  svg: `<rect width="${W}" height="${H}" fill="#E6F5EE"/>` + rosettes('s7r', 640, 900, .14, '#A9D9C4') + stand('s7a', AN, 170, feet(.62), .62) +
    `<g transform="translate(650,840) scale(.72)">${phoneSVG('s7ph', 0, 0, 560, 1000, arPickScreen('s7p', { mystery: true, chips: ['📍 City', '🎉 Occasion', 'Size'], pick: 0 }))}</g>` +
    ['Shop 1', 'Shop 2', 'Shop 3'].map((s, i) => `<g transform="translate(${470 + i * 180},1260)"><g id="s7s${i}" opacity="0"><rect x="-80" y="-30" width="160" height="60" rx="30" fill="#fff" stroke="${OL}" stroke-width="4"/><text y="11" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${C.text}">🏪 ${s}</text></g></g>`).join(''),
  html: LBL('c11', 'Ek <span class="hl">app</span> pe… sheher ki shops 📲', 'c12-0.05', 330, 42) + LBL('c12', 'Naya mat khareedo… <span class="hl">RENT</span> karo 👗', '', 330, 42),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1300,
  upd(t) {
    tf($('s7r'), 640, 900, 1, t * 6);
    chipOnAR('s7p', 0, P(t, T('c11') + .4, .15)); chipOnAR('s7p', 1, P(t, T('c11') + 1.2, .15));
    [0, 1, 2, 3].forEach(i => op($(`s7p-r${i}`), P(t, T('c11') + 1.8, .2))); [0, 1, 2].forEach(i => popIn(`s7s${i}`, t, T('c11') + 2 + i * .3));
    op($('s7p-sel'), P(t, T('c12') + .2, .2)); op($('s7p-bk'), P(t, T('c12') + .8, .25));
    life('s7a', t, { mouth: talkMouth(t, true), brows: 'up', look: [.7, 0], R: [150, -60], hR: 'point', L: CLASP, hL: 'open', seed: 3 });
  }
});

// ================= S8 Anaya opens her own almari, three once-worn outfits → the list screen: Photo → Rent → Ready ✓ =================
const MY3 = [{ c: '#F06A9A', d: '#D14E80', b: C.gold, dupatta: '#F8D36A' }, { c: C.emerald, d: C.emeraldDark, b: C.gold, dupatta: '#A6D3B0' }, { c: '#7C5CC4', d: '#5E43A0', b: C.gold, dupatta: '#C9BEF0' }];
addScene('c13', 'c15', {
  svg: HOME('s8h') + almirahSVG('s8al', 330, FLOOR, 1.05) + stand('s8a', AN, 720, feet(.66), .66) +
    `<g transform="translate(880,820) scale(.5)"><g id="s8ph" opacity="0">${phoneSVG('s8p', 0, 0, 560, 1000, listScreen('s8l', MY3[0], ['Pink', 'Lehenga']))}</g></g>`,
  html: LBL('c13', 'Almari wale outfits → <span class="hl">RENT</span> pe do 💰', '', 330, 42),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1300,
  init() { $('s8al-inside').innerHTML = MY3.map((lk, i) => `<g transform="translate(${-95 + i * 95},-450)">${lehengaHangerSVG('', lk, .42)}</g>`).join(''); },
  upd(t) {
    doors('s8al', P(t, T('c13') + .2, .5)); popIn('s8ph', t, T('c14') - .2);
    [0, 1, 2, 3].forEach(i => op($(`s8l-s${i}`), P(t, T('c14') + i * .2, .15))); op($('s8l-card'), P(t, T('c14') + .9, .2));
    life('s8a', t, { mouth: talkMouth(t, true), brows: 'up', look: [-.7, 0], R: [150, -60], hR: 'open', L: [150, -150], hL: 'open', seed: 3 });
  }
});

// ================= S9 the arrow flips from the dustbin to a mandap; coins drop into a jar — "Kachre mein NAHI, shaadi mein ✨" =================
addScene('c15', 'c17', {
  svg: `<rect width="${W}" height="${H}" fill="#FFF2DF"/>` + rosettes('s9r', 540, 900, .14, C.goldTan) +
    `<g transform="translate(220,1050)">${dustbinSVG(1)}<g id="s9x" opacity="0"><circle r="70" cy="-100" fill="${C.red}" opacity=".9"/><text y="-76" text-anchor="middle" font-size="70" fill="#fff">✕</text></g></g>` +
    `<g transform="translate(860,1050)"><path d="M-130,0 V-260 Q0,-360 130,-260 V0" fill="none" stroke="${C.marigold}" stroke-width="26"/><path d="M-130,0 V-260 Q0,-360 130,-260 V0" fill="none" stroke="${OL}" stroke-width="4"/><text y="-130" text-anchor="middle" font-size="110">💐</text></g>` +
    `<g transform="translate(540,720)"><g id="s9arr"><path d="M0,0 H150" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="M0,0 H150" stroke="${C.emerald}" stroke-width="20" stroke-linecap="round"/><path d="M130,-44 L196,0 L130,44 Z" fill="${C.emerald}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g></g>` +
    `<g transform="translate(540,1070) scale(.75)"><g id="s9jar" opacity="0">${coinJarSVG('s9j', 8)}</g></g>`,
  html: LBL('c15', 'Kachre mein <span class="hl">NAHI</span>… shaadi mein ✨', '', 330, 44) + LBL('c16', 'Aur aap <span class="hl">kamaoge</span> 💰', '', 410, 44),
  noWm: true, cam: [1, 1.03], fy: 900, capY: 1300,
  upd(t) {
    tf($('s9r'), 540, 900, 1, t * 6);
    const f = P(t, T('c15') + .5, .45, E.back); tf($('s9arr'), 0, 0, 1, lerp(160, 360, f)); op($('s9x'), P(t, T('c15') + .9, .2));
    op($('s9jar'), P(t, T('c16') - .1, .2)); jarFill('s9j', 8, t, T('c16'), 1);
  }
});

// ================= S10 the reveal: "Aur woh app?" — "? ? ?" turns into Anokhi Reet =================
addScene('c17', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s10r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/>` +
    `<g transform="translate(540,920) scale(.8)">${phoneSVG('s10p', 0, 0, 560, 1000, arPickScreen('s10a', { mystery: true, chips: ['📍 City', '🎉 Occasion', 'Size'], pick: 0 }))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c17+0.9') + flash('s10fl'),
  html: LBL('c17', 'Woh <span class="hl">app</span>? 🤔', 'c17+0.9') + `<div class="title" style="top:340px;font-size:88px" data-t="c17+0.9">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1300,
  init() { [0, 1, 2, 3].forEach(i => op($(`s10a-r${i}`), 1)); },
  upd(t) {
    tf($('s10r'), 540, 900, 1, t * 6); op($('s10a-real'), P(t, T('c17') + .9, .3));
    const f = t - T('c17') - .9; op($('s10fl'), f > 0 && f < .3 ? (1 - f / .3) * .6 : 0);
  }
});

// ================= S11 end card: Anaya waves, the happy lehenga waves beside her; comment box types RENT; share pulses; logo =================
addScene('c18', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#E6F5EE"/>` + rosettes('s11r', 540, 900, .16, '#A9D9C4') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` +
    stand('s11a', AN, 330, feet(.8), .8) + garmentStandSVG(780, FLOOR - 560) + `<g id="s11Lw" transform="translate(780,${FLOOR - 550})">${laaliSVG('s11L', .8, { look: LAALI_LOOK })}</g>` +
    `<g transform="translate(540,470)"><g data-t="c18+0.2" data-k="pop">${commentBoxSVG('s11cb', 700)}</g></g>` +
    `<g transform="translate(950,640)"><g id="s11sh">${shareIconSVG(58)}</g></g>`,
  html: LBL('c18', 'Share karo 🔁 · Comment <span class="hl">RENT</span> 👇', '', 320, 40) +
    `<img id="s11wm" style="position:absolute;left:440px;top:1660px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1300,
  init() { $('s11wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s11r'), 540, 900, 1, t * 6);
    life('s11a', t, { mouth: 'grin', brows: 'up', look: [.3, 0], R: WAVE(t, T('c18')), hR: 'open', L: [9, -14], seed: 3 });
    laaliMood('s11L', t, 'happy', { look: [-.4, 0], sway: 10 }); tf($('s11sh'), 0, 0, 1 + .12 * Math.abs(Math.sin(t * 4)));
    commentType('s11cb', t, T('c18') + .6, 'RENT', 700, 7);
  }
});
