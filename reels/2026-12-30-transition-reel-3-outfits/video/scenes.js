// ===== Didi ki shaadi ki TRANSITION reel, 3 outfits nahi the 😩 (female: Krupa, one voice) =====
// Krupa (KRUPA_TR.home / .yellow / .pink / .blue), Didi the bride (DIDI_TR), Mummy (MUMMY_DN).
// No rupee amounts. App = "? ? ?" until the reveal (c13).
const KH = KRUPA_TR.home, DB = DIDI_TR, MU = MUMMY_DN;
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
const LH = (L, h) => { const s = h / 365; return `<g transform="translate(0,${98 * s})">${lehengaHangerSVG('', L, s)}</g>`; };
const THREE = h => [OUT_DI(0, h), LH(LEH_TR.pink, h), LH(LEH_TR.blue, h)];
const EARH = [122, 127], UP = [118, 42], DOWN = [9, -14], SNAP = [58, 118];
const BOARD = id => reelBoardSVG(id, THREE(230).map((g, i) => [g, 'Outfit ' + (i + 1)]));
const ROWS = h => THREE(h).map((g, i) => [g, ['Peela', 'Gulabi', 'Neela'][i], ['Sharara', 'Lehenga', 'Lehenga'][i]]);

// ================= S1 hook: phone on a tripod, storyboard on the wall, almari with ONE lehenga 😩 =================
addScene(0, 'c2', {
  svg: HOME('s1h') + `<g transform="translate(195,620) scale(.38)">${BOARD('s1b')}</g><g transform="translate(865,${FLOOR + 10}) scale(.62)">${openAlmariSVG('s1a', ['', LH(LEH_TR.old, 200)])}</g><g transform="translate(135,${FLOOR + 40}) scale(-1,1)">${tripodPhoneSVG(.95)}</g>` + stand('s1k', KH, 500, feet(.78), .78) + EMO('s1e', 645, 610, '😩', 84),
  html: `<div class="title" style="top:325px;font-size:56px" data-t="-1">Transition <span class="g">REEL</span> banani thi…<br>3 outfits <span class="g">NAHI</span> the 😩</div>`,
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { const s = t > 2.7; life('s1k', t, { mouth: talkMouth(t, t < T('c2') - .3), brows: s ? 'worry' : 'up', look: [s ? .8 : -.6, 0], tilt: Math.sin(t * 2.4) * 4, L: s ? DOWN : [80, -20], hL: 'open', R: s ? [80, -20] : DOWN, hR: 'open', seed: 7 }); popIn('s1e', t, -.4); }
});

// ================= S2 the storyboard: 3 outfits, 3 snaps, 1 VIRAL reel; plan READY ✅ =================
addScene('c2', 'c3', {
  svg: `<rect width="${W}" height="${H}" fill="#E1F1FA"/>` + rosettes('s2r', 540, 850, .15, '#BFDDEE') + `<g transform="translate(655,790) scale(.92)">${BOARD('s2b')}</g>` + stand('s2k', KH, 165, feet(.74), .74),
  html: LBL('c2', '3 outfits · 3 snaps · 1 <span class="hl">VIRAL</span> reel 🎬', 'c3-1.15', 340, 46) + LBL('c3-1.15', 'Plan <span class="hl">READY</span> ✅', '', 340, 60),
  noWm: true, cam: [1, 1.03], fy: 840, capY: 1300,
  upd(t) { tf($('s2r'), 540, 850, 1, t * 6); [0, 1, 2].forEach(i => popIn('s2b-c' + i, t, T('c2') + .05 + i * .4)); life('s2k', t, { mouth: talkMouth(t, t < T('c3') - .2), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: [20, 130], hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S3 the almari: only ONE old lehenga =================
addScene('c3', 'c4', {
  svg: HOME('s3h') + `<g transform="translate(700,${FLOOR + 10}) scale(.92)">${openAlmariSVG('s3a', ['', LH(LEH_TR.old, 240)])}</g>` + stand('s3k', KH, 200, feet(.8), .8) + EMO('s3e', 330, 510, '😭', 72),
  html: LBL('c3', 'Outfits? ❌ Sirf <span class="hl">EK!</span>', 'c3+2.8', 340, 60) + LBL('c3+2.8', 'Pichli shaadi <span class="hl">WALA!</span> 😭', '', 340, 56),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1300,
  upd(t) { popIn('s3e', t, T('c3') + 1.4); life('s3k', t, { mouth: talkMouth(t, t < T('c4') - .3), brows: 'worry', look: [.7, 0], tilt: Math.sin(t * 3) * 4, R: [80, -10], hR: 'open', L: DOWN, hL: 'open', seed: 7 }); }
});

// ================= S4 calculator: 3 naye outfits = 😱 "PAAGAL ho? 🙅" =================
addScene('c4', 'c5', {
  svg: `<rect width="${W}" height="${H}" fill="#FDE3E3"/>` + rosettes('s4r', 720, 860, .15, '#F3BDBD') + `<g transform="translate(745,870) scale(1.25)">${calculatorSVG('s4c', '3 × 👗')}</g>` + stand('s4k', KH, 255, feet(.84), .84),
  html: LBL('c4', '3 naye outfits = <span class="hl">😱</span>', 'c4+1.2', 340, 58) + BUB(540, 378, 'c4+1.2', 'Ek <b>REEL</b> ke liye?', 56, 'c4+2.7') + BUB(540, 378, 'c4+2.7', '<b>PAAGAL</b> ho? 🙅‍♀️', 62),
  noWm: true, cam: [1, 1.04], fy: 860, capY: 1300,
  upd(t) { tf($('s4r'), 720, 860, 1, t * 6); const k = t - T('c4'); $('s4c-scr').textContent = k < .6 ? '3 × 👗' : '😱😱'; tf($('s4c'), 0, 0, 1, k > .6 ? Math.sin(t * 26) * 2.5 : 0); const p = k > 2.7; life('s4k', t, { mouth: p ? 'shock' : talkMouth(t, true), brows: p ? 'up' : 'worry', look: [p ? 0 : .8, 0], tilt: Math.sin(t * (p ? 9 : 3)) * 5, L: p ? EARH : DOWN, hL: 'open', R: p ? EARH : [70, -30], hR: 'open', seed: 7 }); }
});

// ================= S5 comments: "Shaadi ki reel banayi hai? 👇" =================
addScene('c5', 'c6', {
  svg: `<rect width="${W}" height="${H}" fill="#FCE9C8"/>` + rosettes('s5r', 540, 900, .16, '#EFCB8B') + stand('s5k', KH, 220, feet(.76), .76) + `<g transform="translate(560,0)">${commentChipsSVG('s5c', ['Har shaadi 📸', 'Ek outfit mein 😅', 'Ab banaungi 💪'])}</g>`,
  html: LBL('c5', 'Shaadi ki <span class="hl">REEL</span> banayi hai? 👇', '', 340, 50),
  noWm: true, cam: [1, 1.03], fy: 880, capY: 1240,
  upd(t) { tf($('s5r'), 540, 900, 1, t * 6); commentChips('s5c', 3, t, T('c5') + .3, .8, -60, 1080); life('s5k', t, { mouth: talkMouth(t, t < T('c6') - .3), brows: 'up', look: [.3, 0], L: DOWN, R: [110, -100], hR: 'point', seed: 7 }); }
});

// ================= S6 the app "? ? ?": three outfits on rent ✓ ✓ ✓ =================
addScene('c6', 'c8', {
  svg: `<rect width="${W}" height="${H}" fill="#E8F4EA"/>` + rosettes('s6r', 680, 860, .15, '#B9DCC0') + `<g transform="translate(700,850) scale(.76)">${phoneSVG('s6p', 0, 0, 560, 1000, rentRowsScreen('s6a', ROWS(180), 'Rent pe 👗'))}</g>` + stand('s6k', KH, 210, feet(.8), .8),
  html: LBL('c6', 'Ek app… 3 outfits <span class="hl">RENT</span> pe! 😍', '', 325, 50),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { tf($('s6r'), 680, 860, 1, t * 5); [0, 1, 2].forEach(i => { popIn('s6a-r' + i, t, T('c6') + .7 + i * .35); popIn('s6a-b' + i, t, T('c7') + [.3, 1.15, 2.05][i]); }); life('s6k', t, { mouth: talkMouth(t, t < T('c8') - .2), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 4, R: [80, -30], hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S7 THE TRANSITION: snap → yellow, snap → pink, snap → blue, a new wedding set each time =================
const SN = ['c8+0.25', 'c8+1.35', 'c8+2.4'], S7L = [['h', KH, 'pink'], ['y', KRUPA_TR.yellow, 'pink'], ['p', KRUPA_TR.pink, 'blue'], ['b', KRUPA_TR.blue, 'marigold']];
addScene('c8', 'c9', {
  svg: S7L.map(([k, L, th], i) => `<g id="s7g${i}">${i === 1 ? '' : weddingThemeBG('s7t' + i, th)}</g>`).join('') + S7L.map(([k, L], i) => `<g id="s7w${i}">${stand('s7' + k, L, 540, feet(.9), .9)}</g>`).join('') + SN.map((a, i) => sparks([[190, 640], [890, 620], [170, 1010], [910, 1000]], a)).join('') + reelFrameSVG('s7f') + confettiSVG('s7c', 34) + SN.map((a, i) => flash('s7x' + i)).join(''),
  html: SN.map((a, i) => LBL(a, `<span class="hl">SNAP!</span> ${['💛', '💗', '💙'][i]}`, SN[i + 1] || '', 325, 66)).join(''),
  noWm: true, cam: [1, 1.05], fy: 860, capY: 1310,
  upd(t) {
    const at = SN.map(a => T('c8') + +a.slice(3)), n = at.filter(a => t >= a).length;
    [0, 1, 2, 3].forEach(i => { op($('s7g' + i), i === n || (i === 0 && n === 1) ? 1 : 0); op($('s7w' + i), i === n ? 1 : 0); });
    at.forEach((a, i) => { flashAt('s7x' + i, t, a, 1); $('s7f-p' + i).setAttribute('transform', `scale(${clamp((t - a) / 1.05, .001, 1)},1)`); }); op($('s7f-dot'), Math.sin(t * 9) > -.3 ? 1 : .15);
    const k = n ? t - at[n - 1] : 0, y = -Math.max(0, Math.sin(Math.min(1, k / .35) * Math.PI)) * 26, sw = Math.sin(t * 7) * 5;
    const next = at[n] && at[n] - t < .3;
    const pose = next || !n ? { R: SNAP, hR: 'point', L: DOWN } : [null, { R: UP, L: [80, -120] }, { R: [80, -120], L: UP }, { R: UP, L: UP }][n];
    life('s7' + S7L[n][0], t, Object.assign({ y, mouth: 'grin', brows: 'up', look: [0, 0], tilt: sw, hR: 'open', hL: 'open', seed: 7 }, pose)); confettiFall('s7c', t, at[2], 34, W, 1150);
  }
});

// ================= S8 the family group: everyone forwards it, even Didi ki Saasu Maa 💐 =================
addScene('c9', 'c10', {
  svg: `<rect width="${W}" height="${H}" fill="#FDE8EF"/>${rosettes('s8r', 700, 850, .14, '#F3C2D2')}${stand('s8k', KH, 205, feet(.78), .78)}<g transform="translate(700,850) scale(.74)">${phoneSVG('s8p', 0, 0, 560, 1000, groupChatScreen('Shaadi Squad 💍', 'Poora parivaar', [
    { me: true, lines: ['▶ Meri REEL 🎬', '💛 💗 💙'], fs: 38, at: 'c9+0.1' }, { who: 'Chachi', col: '#C9547D', lines: ['😍😍 Forward kar diya!'], fs: 32, at: 'c9+1.2' }, { who: 'Mama ji', col: '#1F7A4D', lines: ['Sabko bheja! 👏'], fs: 32, at: 'c9+1.9' }, { who: 'Didi ki Saasu Maa', col: '#6A3FA0', lines: ['Bahut sundar! 💐'], fs: 34, at: 'c9+3.1' }]))}</g>`,
  html: LBL('c9', 'Family group mein <span class="hl">VIRAL</span> 🔥', 'c9+3', 330, 52) + LBL('c9+3', 'Didi ke <span class="hl">SASURAL</span> mein bhi! 😍', '', 330, 50),
  noWm: true, cam: [1, 1.02], fy: 880, capY: 1300,
  upd(t) { tf($('s8r'), 700, 850, 1, t * 6); const h = t > T('c9') + 3; life('s8k', t, { mouth: h ? 'grin' : talkMouth(t, true), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 5) * 4, R: h ? EARH : [80, -30], hR: h ? 'open' : 'point', L: h ? EARH : DOWN, hL: 'open', seed: 7 }); }
});

// ================= S9 Didi the bride: "Meri shaadi se ZYADA teri reel viral! 😂" =================
addScene('c10', 'c11', {
  svg: weddingThemeBG('s9b', 'white') + stand('s9d', DB, 320, feet(.8), .8) + stand('s9k', KRUPA_TR.blue, 770, feet(.78), .78),
  html: BUB(540, 378, 'c10+0.9', 'Meri shaadi se <b>ZYADA</b>… 😒', 52, 'c10+2.2') + BUB(540, 378, 'c10+2.2', 'Apni reel <b>VIRAL</b> kar di! 😂', 52),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { const g = t > T('c10') + 2.4; life('s9d', t, { mouth: g ? 'grin' : talkMouth(t, t > T('c10') + .8), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 4) * 5, R: [80, -30], hR: 'point', L: CLASP, hL: 'open', seed: 31 }); life('s9k', t, { mouth: g ? 'grin' : 'shy', brows: 'up', look: [-.7, 0], tilt: 6 + Math.sin(t * 4) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); }
});

// ================= S10 at home: her one old lehenga goes on the app — "Listed ✓" =================
addScene('c11', 'c12', {
  svg: HOME('s10h') + `<g transform="translate(715,860) scale(.76)">${phoneSVG('s10p', 0, 0, 560, 1000, `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arMysteryHeader() + `<rect x="-236" y="-366" width="472" height="560" rx="28" fill="#F7E3D3" stroke="${OL}" stroke-width="5"/><g id="s10l"><g transform="translate(0,-340)">${LH(LEH_TR.old, 500)}</g></g><text y="262" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${C.text}">Mera lehenga</text><g transform="translate(0,360)"><g id="s10b" opacity="0"><rect x="-150" y="-50" width="300" height="100" rx="50" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="18" text-anchor="middle" font-family="Inter" font-weight="900" font-size="52" fill="#fff">Listed ✓</text></g></g>`)}</g>` + stand('s10k', KH, 215, feet(.82), .82),
  html: LBL('c11', 'Mera <span class="hl">EK</span> lehenga bhi… 👗', 'c11+3.4', 325, 54) + LBL('c11+3.4', 'Kisi aur ki <span class="hl">REEL</span> ke liye 🎬', '', 325, 50),
  noWm: true, cam: [1, 1.03], fy: 870, capY: 1300,
  upd(t) { popIn('s10l', t, T('c11') + .3); popIn('s10b', t, T('c11') + 2.4); life('s10k', t, { mouth: talkMouth(t, t < T('c12') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 3) * 4, R: [80, -30], hR: 'point', L: DOWN, seed: 7 }); }
});

// ================= S11 Mummy: "Ab tera lehenga bhi VIRAL hoga! 😄" =================
addScene('c12', 'c13', {
  svg: HOME('s11h') + stand('s11m', MU, 350, feet(.84), .84) + stand('s11k', KH, 750, feet(.82), .82) + EMO('s11e', 552, 580, '😄', 76),
  html: BUB(540, 375, 'c12+0.9', 'Ab tera <b>LEHENGA</b> bhi…', 54, 'c12+2.3') + BUB(540, 375, 'c12+2.3', '<b>VIRAL</b> hoga! 😄', 62),
  noWm: true, cam: [1, 1.04], fy: 880, capY: 1300,
  upd(t) { popIn('s11e', t, T('c12') + 2.3); life('s11m', t, { mouth: talkMouth(t, t < T('c13') - .3), brows: 'up', look: [.8, 0], tilt: Math.sin(t * 3) * 4, R: [70, -30], hR: 'open', L: DOWN, hL: 'open', seed: 41 }); life('s11k', t, { mouth: 'grin', brows: 'up', look: [-.7, 0], tilt: Math.sin(t * 5) * 5, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); }
});

// ================= S12 the reveal: "? ? ?" turns into Anokhi Reet =================
addScene('c13', 'c14', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s12r', 540, 900, .18, C.gold) + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".45"/><g transform="translate(540,920) scale(.8)">${phoneSVG('s12p', 0, 0, 560, 1000, rentRowsScreen('s12a', ROWS(180), 'Rent pe 👗'))}</g>` + sparks([[160, 560], [920, 560], [160, 1260], [920, 1260]], 'c13+1.1') + flash('s12fl'),
  html: LBL('c13', 'Woh <span class="hl">app</span>? 🤔', 'c13+1.1') + `<div class="title" style="top:340px;font-size:88px" data-t="c13+1.1">Anokhi <span class="g">Reet</span> ✨</div>`,
  noWm: true, cam: [1, 1.05], fy: 900, capY: 1380,
  init() { for (let i = 0; i < 3; i++) { op($('s12a-r' + i), 1); op($('s12a-b' + i), 1); } },
  upd(t) { tf($('s12r'), 540, 900, 1, t * 6); op($('s12a-real'), P(t, T('c13') + 1.1, .3)); flashAt('s12fl', t, T('c13') + 1.1, .6); }
});

// ================= S13 end card: Didi, Krupa, Mummy; comment box types RENT =================
addScene('c14', 9999, {
  svg: `<rect width="${W}" height="${H}" fill="#FBF1DC"/>` + rosettes('s13r', 540, 900, .16, '#F1E0BC') + `<circle cx="540" cy="900" r="460" fill="url(#glow)" opacity=".5"/>` + stand('s13d', DB, 215, feet(.7), .7) + stand('s13k', KRUPA_TR.blue, 540, feet(.7), .7) + stand('s13m', MU, 865, feet(.7), .7) + `<g transform="translate(540,470)"><g data-t="c14+0.3" data-k="pop">${commentBoxSVG('s13cb', 700)}</g></g>`,
  html: LBL('c14', 'Outfit chahiye ya <span class="hl">RENT</span> pe dena hai? 💃', 'c15', 320, 44) + LBL('c15', '<span class="hl">REEL</span> wali dost ko tag karo 📸', '', 320, 48) + `<img id="s13wm" style="position:absolute;left:440px;top:1700px;width:200px" src="">`,
  noWm: true, cam: [1, 1.03], fy: 860, capY: 1290,
  init() { $('s13wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) { tf($('s13r'), 540, 900, 1, t * 6); life('s13d', t, { mouth: 'grin', brows: 'up', look: [.4, 0], tilt: Math.sin(t * 2.4) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 31 }); life('s13k', t, { mouth: talkMouth(t, t < VOICE_END), brows: 'up', look: [0, 0], tilt: Math.sin(t * 2) * 3, L: CLASP, hL: 'open', R: CLASP, hR: 'open', seed: 7 }); life('s13m', t, { mouth: 'grin', brows: 'up', look: [-.4, 0], tilt: Math.sin(t * 2.2) * 3, L: CLASP, hL: 'open', R: DOWN, seed: 41 }); commentType('s13cb', t, T('c14') + 2.44, 'RENT', 700, 7); }
});
