// ===== Pin Pe Lehenga Dikha: a paper-texture explainer (reference look), female narrator =====
// One beat per caption chunk; each beat has a FIG number and a headline (small black + big red that fills in).
// New in the library: paperBG, paperHeadHTML/paperHeadUpd, paperTagHTML, glossyHeartSVG, bookmarkSVG/bookmarkFill,
// weddingCardSVG, measureTapeSVG; cast PR_RIYA (+.glam, .loose), PR_DIDI.
const HEADS = [
  ['SOCHO…', 'PIN PE LEHENGA DIKHA'], ['DIL NE KAHA, BAS…', 'YEHI CHAHIYE!'], ['BEST FRIEND KI SHAADI…', 'AUR LEHENGA HI NAHI HAI'],
  ['MARKET GAYI…', 'WAISA KAHIN NAHI MILA'], ['JO MILA…', 'SIZE GALAT THA'], ['AUR DAAM…', '₹35,000!'], ['EK DIN KE LIYE…', 'ITNA KHARCHA?'],
  ['KHAALI HAATH…', 'GHAR WAPAS'], ['TENSION MAT LO…', 'ANOKHI REET HAI NA!'], ['APP KHOLO…', 'AAS-PAAS KE OUTFITS DEKHO'],
  ['APNA SIZE, APNA BUDGET…', 'FILTER LAGAO'], ['PASAND AAYA?', 'OWNER SE SEEDHA BAAT KARO'], ['ONLINE BOOK KARO…', 'HAR STEP TRACK KARO'],
  ['SHOP PE TRY KARO…', 'YA GHAR PE MANGWAO'], ['AUR PHIR…', 'SHAADI WALA LOOK!'], ['BILKUL WAISA…', 'JAISA PIN PE DEKHA THA'],
  ['PERFECT FIT, PERFECT BUDGET…', 'PEHNO AUR LAUTA DO'], ['AAPKI ALMIRAH MEIN BHI LEHENGA PADA HAI?', 'LIST KARO, KAMAO!'],
  ['IS VIDEO KO…', 'SAVE KAR LO'], ['AGLI SHAADI SE PEHLE…', 'ANOKHI REET DOWNLOAD KARO'],
];
const RY = PR_RIYA;
const at = (x, y, inner, sc = 1, r = 0) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${inner}</g>`;
const PH = (id, inner, sc = .82, x = 540, y = 1060) => at(x, y, phoneSVG(id, 0, 0, 560, 1000, inner), sc);
const bigTxt = (x, y, t0, txt, col = '#C8102E', fs = 110, r = -4) => `<g transform="translate(${x},${y}) rotate(${r})"><g data-t="${t0}" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" letter-spacing="-3" fill="${col}">${txt}</text></g></g>`;
const stampTxt = (x, y, t0, txt, col, r = -8, fs = 60) => `<g transform="translate(${x},${y}) rotate(${r})"><g data-t="${t0}" data-k="stamp"><rect x="${-txt.length * fs * .34 - 24}" y="${-fs * .85}" width="${txt.length * fs * .68 + 48}" height="${fs * 1.25}" rx="10" fill="none" stroke="${col}" stroke-width="8"/><text y="${fs * .2}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="${fs}" fill="${col}">${txt}</text></g></g>`;
const spark = (x, y, t0, s = 1, col = C.gold) => `<g transform="translate(${x},${y}) scale(${s})"><g data-t="${t0}" data-k="pop"><path d="M0,-40 Q6,-6 40,0 Q6,6 0,40 Q-6,6 -40,0 Q-6,-6 0,-40 Z" fill="${col}"/></g></g>`;
const hanger = id => `<g id="${id}"><path d="M0,-80 Q0,-100 14,-98 Q26,-94 20,-82" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M-110,-20 L0,-80 L110,-20 Z" fill="none" stroke="${C.woodDark}" stroke-width="12" stroke-linejoin="round"/></g>`;
const PINK = { c: '#F06AA4', d: '#D24E88', b: C.gold, dupatta: '#F9C2DA' };
let N = 0;
// every beat: paper (light or dark), its FIG headline, no caption bar
function beat(o) {
  const n = ++N, a = 'c' + n, b = n < HEADS.length ? 'c' + (n + 1) : 9999, u = o.upd;
  o.svg = paperBG('pp' + n, o.dark) + (o.svg || '');
  o.html = paperHeadHTML(n, HEADS[n - 1][0], HEADS[n - 1][1], o.dark) + (o.html || '');
  o.noCap = true;
  o.upd = (t, lt, s) => { paperHeadUpd($('ph' + n), t, T(a)); if (u) u(t, lt, s); };
  o.html = `<div id="ph${n}">` + o.html + `</div>`;
  addScene(a, b, o);
}

// ---------- PART 1: THE DREAM ----------
const GRID = (() => { const cols = [['#2E9E6A', '#1F7A4D'], ['#C9405F', '#A82E4A'], ['#E5A82E', '#C9821E'], ['#3E64A8', '#2E4E88'], ['#F06AA4', '#D24E88'], ['#7A4FA0', '#5D3A7E'], ['#1FA3A0', '#16807D'], ['#D9363E', '#A82028'], ['#E5A82E', '#C9821E'], ['#2E9E6A', '#1F7A4D']];
  let s = `<g id="s1-grid">`; cols.forEach(([c, d], i) => { const x = i % 2 ? 128 : -128, y = -330 + Math.floor(i / 2) * 260;
    s += `<g transform="translate(${x},${y})"><rect x="-118" y="-118" width="236" height="236" rx="22" fill="${['#DCEBF5', '#F7E3C4', '#E8DDF5', '#DDF2E4', '#F9DDE8'][i % 5]}"/>${at(0, 10, lehengaHangerSVG('', { c, d, b: C.gold }, .5))}${i === 4 ? `<rect x="-118" y="-118" width="236" height="236" rx="22" fill="none" stroke="#C8102E" stroke-width="7" data-t="c1+1.6" data-k="pop"/>` : ''}</g>`; });
  return s + `</g>`; })();
beat({ dark: true,
  svg: PH('s1p', `<g clip-path="url(#s1-clip)">${GRID}</g><defs><clipPath id="s1-clip"><rect x="-264" y="-484" width="528" height="968" rx="42"/></clipPath></defs>`, .86, 540, 1080) +
    `<g transform="translate(${540 - 128 * .86},${1080 + 190 * .86})"><g data-t="c1+1.7" data-k="pop">${at(0, 0, glossyHeartSVG('s1h', .32))}</g></g>`,
  upd(t) { const k = E.io(clamp((t - T('c1') - .1) / 1.5)); tf($('s1-grid'), 0, lerp(0, -260, k) + 260 * 0, 1); }
});
beat({
  svg: `<g id="s2-h">${glossyHeartSVG('s2hh', 1.6)}</g>` + spark(260, 820, 'c2+0.5', 1.1) + spark(830, 900, 'c2+0.7', .9, '#C8102E') + spark(300, 1240, 'c2+0.9', .7) +
    bigTxt(540, 1480, 'c2+1.4', 'BAS!', '#C8102E', 130, -4),
  upd(t) { const k = clamp((t - T('c2') - .2) / .5), b = 1 + .06 * Math.sin(Math.max(0, t - T('c2') - .7) * 6); tf($('s2-h'), 540, 1020, E.back(k) * b, Math.sin(t * 2) * 3); }
});
beat({
  svg: `<rect x="0" y="1300" width="${W}" height="${H - 1300}" fill="#8A5A34"/><path d="M0,1300 H${W}" stroke="${OL}" stroke-width="6"/><rect y="1300" width="${W}" height="22" fill="#A8703F"/>` +
    `<g id="s3-card"><g transform="scale(1.35)">${weddingCardSVG("Best Friend's Wedding", '20 Dec')}</g></g>` + `<g id="s3-hg">${hanger('s3hh')}</g>`,
  html: paperTagHTML(800, 900, 'c3+2.4', 'KHAALI HANGER', 4),
  upd(t) { const k = E.out(clamp((t - T('c3') - .2) / .6)); tf($('s3-card'), lerp(-300, 400, k), lerp(700, 1150, k), 1, lerp(-30, -6, k));
    tf($('s3-hg'), 800, 760, 1.3, Math.sin(t * 2.2) * 9); }
});

// ---------- PART 2: THE PROBLEM ----------
const RAIL = `<path d="M100,600 H980" stroke="${C.woodDark}" stroke-width="14" stroke-linecap="round"/>` +
  [['#3E64A8', '#2E4E88'], ['#C9405F', '#A82E4A'], ['#E5A82E', '#C9821E'], ['#1FA3A0', '#16807D'], ['#F06AA4', '#D24E88']].map(([c, d], i) =>
    at(180 + i * 180, 690, lehengaHangerSVG('', { c, d, b: C.gold }, .55)) + `<g transform="translate(${180 + i * 180},700)"><g data-t="c4+${(.5 + i * .25).toFixed(2)}" data-out="c4+2.1" data-k="pop"><text text-anchor="middle" font-family="Inter" font-weight="900" font-size="120" fill="#C8102E" stroke="#141110" stroke-width="3">?</text></g></g>`).join('');
beat({
  svg: RAIL + stand('r4', RY, 540, 1150, .78) +
    `<g transform="translate(830,1180)"><g data-t="c4+2.0" data-k="stamp"><path d="M-120,-120 L120,120 M120,-120 L-120,120" stroke="#C8102E" stroke-width="22" stroke-linecap="round"/></g></g>`,
  html: paperTagHTML(720, 1360, 'c4+2.2', 'KAHIN NAHI MILA', 3),
  upd(t) { const lk = Math.floor((t - T('c4')) / .7) % 3; life('r4', t, { look: [[-.8, -.6], [0, -.7], [.8, -.6]][Math.max(0, lk)], mouth: t > T('c4') + 2 ? 'sad' : 'worry', brows: 'worry', tilt: 4, L: [20, -10], hL: 'open', R: [100, 150], hR: 'open' }); }
});
beat({
  svg: stand('r5', RY.loose, 540, 1060, .9) +
    `<g data-t="c5+0.8" data-k="pop"><ellipse cx="460" cy="1070" rx="70" ry="40" fill="none" stroke="#C8102E" stroke-width="7" transform="rotate(-12 460 1070)"/><ellipse cx="625" cy="1070" rx="70" ry="40" fill="none" stroke="#C8102E" stroke-width="7" transform="rotate(12 625 1070)"/></g>` +
    `<g id="s5-tape">${measureTapeSVG(1)}</g>`,
  html: paperTagHTML(700, 1180, 'c5+1.3', 'SIZE GALAT ×', 4),
  upd(t) { const k = E.out(clamp((t - T('c5') - .3) / .8)); tf($('s5-tape'), lerp(-120, 230, k), 1520, 1, lerp(-400, 0, k));
    life('r5', t, { look: [0.1, 0.5], mouth: 'worry', brows: 'worry', tilt: -5, L: [30, 60], hL: 'fist', R: [30, 60], hR: 'fist' }); }
});
const tagPrice = v => `₹${v.toLocaleString('en-IN')}`;
beat({
  svg: `<g id="s6-c1">${coinSVG(0, 0, 60)}</g><g id="s6-c2">${coinSVG(0, 0, 46)}</g>`,
  html: `<div style="position:absolute;left:540px;top:820px" data-t="c6" data-k="drop"><div style="transform:rotate(-3deg);background:#FBF7EE;border:3px dashed #C8102E;box-shadow:6px 8px 0 #0002;padding:26px 60px;text-align:center;font-family:Inter">` +
    `<div style="font:800 26px Inter;letter-spacing:5px;color:#C8102E">PRICE</div><div id="s6-p" style="font:900 140px Inter;letter-spacing:-4px;color:#8E0A18">₹20,000</div></div></div>`,
  upd(t) { const k = clamp((t - T('c6') - .4) / 1.4), v = k < .5 ? 20000 : k < .85 ? 30000 : 35000; $('s6-p').textContent = tagPrice(v);
    $('s6-p').style.transform = `scale(${1 + (k >= .85 && k < 1 ? .08 : 0)})`;
    const r1 = E.out(clamp((t - T('c6') - .6) / .8)), r2 = E.out(clamp((t - T('c6') - .9) / .8));
    tf($('s6-c1'), lerp(-100, 300, r1), 1330, 1, r1 * 360); tf($('s6-c2'), lerp(1180, 780, r2), 1350, 1, -r2 * 360); }
});
beat({
  svg: stand('r7', RY, 150, 1160, .6) + at(640, 860, thoughtCloudSVG(820, 600), .78) +
    `<circle cx="380" cy="1110" r="16" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="420" cy="1050" r="24" fill="#fff" stroke="${OL}" stroke-width="4"/>` +
    at(450, 790, lehengaHangerSVG('', PINK, .7)) + bigTxt(450, 1020, 'c7+0.3', '1 DIN', '#141110', 56, 0) +
    `<g data-t="c7+1.4" data-k="pop"><path d="M560,820 H660 M640,800 L665,820 L640,840" stroke="#C8102E" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` +
    `<g data-t="c7+1.8" data-k="pop">${almirahSVG('s7a', 800, 960, .5)}${at(720, 690, cobwebSVG(.5))}${at(880, 700, cobwebSVG(.45))}</g>` + bigTxt(800, 1020, 'c7+2.2', 'SAALON', '#C8102E', 56, 0),
  upd(t) { life('r7', t, { look: [0.7, -0.6], mouth: 'worry', brows: 'worry', tilt: 6, L: THINK, hL: 'fist', R: [20, -10], hR: 'open' }); }
});
beat({ dark: true,
  svg: `<ellipse id="s8-sh" cx="540" cy="1520" rx="200" ry="22" fill="#000" opacity=".4"/><g id="s8-g">${stand('r8', RY, 0, 0, .86)}</g>`,
  html: paperTagHTML(640, 1600, 'c8+1.6', 'KAISA LAGTA HAI NA?', -3),
  upd(t) { const g = glide(t, T('c8'), 3.2, 250, 640); tf($('s8-g'), g[0], 1200 + g[1], 1); tf($('s8-sh'), g[0] - 540, 0, 1);
    life('r8', t, { look: [0.3, 0.6], mouth: 'sad', brows: 'worry', tilt: 8, sway: 2, L: [10, -5], hL: 'open', R: [10, -5], hR: 'open' }); tears('r8', t, t > T('c8') + .8); }
});

// ---------- PART 3: THE SOLUTION ----------
beat({
  svg: `<g id="s9-glow" opacity="0"><circle cx="540" cy="1000" r="420" fill="#FFF3C9"/></g>` + spark(300, 760, 'c9+0.9', 1.1) + spark(800, 820, 'c9+1.1', .9, '#C8102E') + spark(760, 1250, 'c9+1.3', .8) + spark(300, 1220, 'c9+1.0', .7, '#C8102E'),
  html: `<div style="position:absolute;left:540px;top:760px" data-t="c9+0.7" data-k="pop"><img src="${SEAL()}" style="width:420px;height:420px;border-radius:50%;box-shadow:0 18px 40px #0003"></div>` +
    paperTagHTML(560, 1260, 'c9+1.4', 'HUM HAIN NA', -3),
  upd(t) { op($('s9-glow'), .7 * E.out(clamp((t - T('c9') - .5) / .6))); }
});
beat({
  svg: PH('s10p', arHeader(-430) + `<g transform="translate(0,40) scale(.5)">${cityMapSVG('s10m', [['Aas-paas', 0, 260]])}</g>` +
    `<g id="s10-pin">${mapPinSVG('#C8102E', 40)}</g>` +
    [[-160, -150], [150, -200], [180, 160], [-170, 220], [40, 300], [-60, -280]].map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="c10+${(1 + i * .2).toFixed(1)}" data-k="pop"><circle r="44" fill="#fff" stroke="#C8102E" stroke-width="5"/>${at(0, 6, lehengaHangerSVG('', [PINK, { c: '#2E9E6A', d: '#1F7A4D' }, { c: '#E5A82E', d: '#C9821E' }][i % 3], .18))}</g></g>`).join(''), .86, 540, 1090),
  upd(t) { const k = E.out(clamp((t - T('c10') - .5) / .5)); tf($('s10-pin'), 0, lerp(-500, 30, k), 1); }
});
beat({
  svg: PH('s11p', arHeader(-430) + `<text x="-230" y="-300" font-family="Inter" font-weight="900" font-size="34" fill="#141110">Size</text><g transform="translate(0,-220)">${sizeChips('s11z', ['S', 'M', 'L'])}</g>` +
    `<text x="-230" y="-80" font-family="Inter" font-weight="900" font-size="34" fill="#141110">Budget</text><g transform="translate(0,0)">${rangeSlider('s11r', 440)}</g>` +
    `<g transform="translate(0,200)"><g data-t="c11+2.2" data-k="pop"><rect x="-220" y="-60" width="440" height="120" rx="20" fill="#E3F3EA" stroke="#1F7A4D" stroke-width="4"/><text y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="#1F7A4D">✓ Size  ✓ Budget</text></g></g>`, .86, 540, 1090),
  upd(t) { chipOn('s11z', 'M', t > T('c11') + .8); const k = E.io(clamp((t - T('c11') - 1.2) / .9)); rangeSet('s11r', 440, lerp(0, .15, k), lerp(1, .55, k)); }
});
beat({
  svg: PH('s12p', groupChatScreen('Lehenga owner', 'Anokhi Reet', [
    { me: true, lines: ['20 Dec ko available hai?'], at: 'c12+0.6', fs: 32 }, { who: 'Owner', lines: ['Haan ji! ✅'], at: 'c12+1.5', fs: 34 }], -150) +
    `<g transform="translate(0,-260)"><rect x="-200" y="-70" width="400" height="140" rx="18" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>${at(-130, 0, lehengaHangerSVG('', PINK, .3))}<text x="-60" y="-10" font-family="Inter" font-weight="900" font-size="30" fill="#141110">Pink lehenga</text><text x="-60" y="30" font-family="Inter" font-weight="700" font-size="26" fill="#1F7A4D">Available ✓</text></g>`, .86, 540, 1090)
});
const TRACK = [['📦', 'Booked'], ['🧵', 'Ready'], ['🚚', 'On the way'], ['🏠', 'Delivered']];
beat({
  svg: PH('s13p', arHeader(-430) + `<g transform="translate(0,-280)"><rect id="s13-b" x="-200" y="-56" width="400" height="112" rx="56" fill="#890304"/><text id="s13-bt" y="16" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="#FFF2DF">BOOK</text></g>` +
    `<g transform="translate(0,120)">${appStepsSVG(TRACK, ['c13+1.2', 'c13+1.6', 'c13+2.0', 'c13+2.4'], 440)}</g>` +
    `<g id="s13-hand"><text font-size="90">👆</text></g>`, .86, 540, 1090),
  upd(t) { const tap = T('c13') + .6, done = t > tap + .15; tf($('s13-hand'), 60, lerp(-120, -200, E.out(clamp((t - T('c13')) / .5))) + (t > tap && t < tap + .2 ? 10 : 0), 1); op($('s13-hand'), t < tap + .7 ? 1 : 0);
    $('s13-b').setAttribute('fill', done ? '#1F9D55' : '#890304'); $('s13-bt').textContent = done ? 'BOOKED ✓' : 'BOOK'; }
});
beat({
  svg: `<path d="M540,560 V1600" stroke="#141110" stroke-width="5" stroke-dasharray="16 12"/>` +
    at(270, 1180, standMirrorSVG('s14m'), .7) + stand('r14', RY.glam, 300, 1010, .62) + at(810, 1100, doorstepSVG(), .95),
  html: paperTagHTML(270, 1480, 'c14+0.5', 'SHOP PE TRY', -3) + paperTagHTML(810, 1480, 'c14+2.0', 'GHAR PE PARCEL', 3),
  upd(t) { life('r14', t, { look: [-0.6, -0.1], mouth: 'grin', brows: 'up', tilt: -5, L: [30, 40], hL: 'open', R: [30, 40], hR: 'open', sway: 3 }); }
});

// ---------- PART 4: THE HAPPY ENDING ----------
beat({
  svg: `<rect x="0" y="0" width="${W}" height="${H}" fill="#3A2A44" opacity=".18"/>` + fairyLightsSVG(560) + fairyLightsSVG(700) + `<g id="s15-g">${stand('r15', RY.glam, 0, 0, .86)}</g>` +
    stampTxt(800, 1470, 'c15+1.4', 'FINAL LOOK', '#C8102E', -10, 56),
  upd(t) { tf($('s15-g'), 520 + Math.sin(t * 3) * 30, 1080 + Math.abs(Math.sin(t * 3)) * -14, 1);
    life('r15', t, { look: [0, -0.2], mouth: 'grin', brows: 'up', tilt: Math.sin(t * 3) * 8, L: [150 + Math.sin(t * 3) * 10, 30], hL: 'open', R: [150 - Math.sin(t * 3) * 10, 30], hR: 'open' }); }
});
beat({
  svg: `<g transform="translate(290,1000) rotate(-4)"><rect x="-200" y="-300" width="400" height="560" rx="26" fill="#F9DDE8" stroke="#141110" stroke-width="5"/>${at(0, -10, lehengaHangerSVG('', PINK, 1.1))}<circle cx="150" cy="-250" r="26" fill="#C8102E"/></g>` +
    bigTxt(540, 1020, 'c16+0.6', '=', '#141110', 140, 0) + `<g transform="translate(800,1000) rotate(3)"><rect x="-200" y="-300" width="400" height="560" rx="26" fill="#FBF7EE" stroke="#141110" stroke-width="5"/></g>` + bust('r16', RY.glam, 800, 1180, .8) +
    stampTxt(540, 1450, 'c16+1.2', 'MATCH ✓', '#1F9D55', -8, 70),
  upd(t) { life('r16', t, { pivot: 0, look: [-0.5, -0.1], mouth: 'grin', brows: 'up', tilt: 5, L: CLASP, R: CLASP }); }
});
beat({
  svg: `<g transform="translate(250,700)">${measureTapeSVG(.9)}</g>` + `<g transform="translate(250,700)"><g data-t="c17+0.4" data-k="stamp"><circle cx="70" cy="-60" r="34" fill="#1F9D55"/><path d="M52,-60 l12,13 l22,-26" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g></g>` +
    `<g transform="translate(800,700)">${coinSVG(0, 0, 70)}<g data-t="c17+1.0" data-k="stamp"><circle cx="60" cy="-60" r="34" fill="#1F9D55"/><path d="M42,-60 l12,13 l22,-26" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g></g>` +
    stand('r17', RY, 360, 1140, .74) + `<g id="s17-box"><rect x="-80" y="-60" width="160" height="120" rx="10" fill="#C9965A" stroke="${OL}" stroke-width="5"/><path d="M-80,-20 H80" stroke="${OL}" stroke-width="4"/><text y="38" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#5A3A22">Anokhi Reet</text></g>`,
  html: paperTagHTML(620, 1560, 'c17+3.4', 'ALMIRAH KHAALI · JEB KHUSH', 3),
  upd(t) { const k = E.io(clamp((t - T('c17') - 2.2) / 1.3)); tf($('s17-box'), lerp(560, 1250, k), lerp(1290, 1250, k) - Math.sin(k * Math.PI) * 120, 1, k * 30);
    life('r17', t, { look: [0.8, -0.1], mouth: 'grin', brows: 'up', tilt: 5, R: k > 0 && k < .5 ? [100, 20] : WAVE(t, T('c17') + 3), hR: 'open', L: [20, -10], hL: 'open' }); }
});

// ---------- PART 5: THE TWIST + CTA ----------
beat({
  svg: almirahSVG('s18a', 760, 1430, 1.15) + stand('d18', PR_DIDI, 300, 1060, .78) + `<g id="s18-ph">${phoneSVG('s18p', 0, 0, 560, 1000, arHeader(-430) + `<text y="20" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#890304">List ✓</text>`)}</g>` +
    [...Array(9)].map((_, i) => `<g id="s18c${i}">${coinSVG(0, 0, 26)}</g>`).join(''),
  html: paperTagHTML(560, 1600, 'c18+3.2', 'RENT. EARN. REPEAT.', -2),
  init() { $('s18a-inside').innerHTML = almirahOutfitsInside('s18a'); },
  upd(t) { const k = E.out(clamp((t - T('c18') - .2) / .6)); tf($('s18a-dL'), 0, 0, lerp(1, .12, k), 0, -150, 0, 1); tf($('s18a-dR'), 0, 0, lerp(1, .12, k), 0, 150, 0, 1);
    const h = life('d18', t, { look: [0.7, -0.2], mouth: t > T('c18') + 3 ? 'grin' : 'smile', brows: 'up', tilt: 4, R: [100, 40], hR: 'fist', L: [20, -10], hL: 'open' });
    if (h) { const p = toScene('d18', h.hr); tf($('s18-ph'), p[0], p[1] - 70, .2, 8); op($('s18-ph'), t > T('c18') + 2.2 ? 1 : 0); }
    [...Array(9)].forEach((_, i) => { const q = clamp((t - T('c18') - 3 - i * .14) / 1.3); tf($('s18c' + i), 140 + i * 100, lerp(560, 1560, q * q), 1, q * 300); op($('s18c' + i), q > 0 && q < 1 ? 1 : 0); }); }
});
beat({
  svg: `<g transform="translate(540,1060) scale(1.6)">${bookmarkSVG('s19b')}</g>`,
  upd(t) { bookmarkFill('s19b', E.io(clamp((t - T('c19') - .3) / 1))); }
});
beat({
  svg: confettiSVG('s20c', 40),
  html: `<div style="position:absolute;left:540px;top:800px" data-t="c20" data-k="rise"><div style="width:720px;background:#fff;border-radius:36px;box-shadow:0 16px 40px #0003;padding:36px;display:flex;gap:28px;align-items:center;font-family:Inter">` +
    `<img src="${SEAL()}" style="width:150px;height:150px;border-radius:32px"><div style="flex:1;text-align:left"><div style="font:900 46px Inter;color:#141110">Anokhi Reet</div><div style="font:700 28px Inter;color:#655C57;margin:4px 0 16px">Rent. Earn. Repeat.</div>` +
    `<div id="s20-b" style="display:inline-block;background:#890304;color:#FFF2DF;font:900 34px Inter;padding:14px 34px;border-radius:40px">DOWNLOAD</div></div></div></div>` +
    `<div id="s20-hand" style="position:absolute;left:640px;top:1150px;font-size:96px">👆</div>` +
    `<div style="position:absolute;left:540px;top:1290px" data-t="${(VOICE_END + .2).toFixed(2)}" data-k="pop"><div style="font:900 50px Inter;color:#141110;white-space:nowrap">anokhireet.in · <span style="color:#C8102E">Link in bio</span></div></div>` +
    `<div class="follow" style="left:540px;top:1420px" data-t="${(VOICE_END + .6).toFixed(2)}"><img class="seal" src="${SEAL()}"><span class="nm">Anokhi Reet</span><span class="btn" id="s20-fb"><span id="s20-ff">Follow</span></span></div>`,
  noWm: true,
  upd(t) { const tap = T('c20') + 1.6, done = t > tap + .15, hd = $('s20-hand');
    hd.style.transform = `translate(${lerp(120, 0, E.out(clamp((t - T('c20') - .6) / .8)))}px, ${lerp(200, -60, E.out(clamp((t - T('c20') - .6) / .8))) + (t > tap && t < tap + .2 ? 12 : 0)}px)`; hd.style.opacity = t > T('c20') + .5 && t < tap + .9 ? 1 : 0;
    const b = $('s20-b'); b.textContent = done ? 'INSTALLED ✓' : 'DOWNLOAD'; b.style.background = done ? '#1F9D55' : '#890304';
    confettiFall('s20c', t, tap + .1, 40);
    const fp = VOICE_END + 2, fb = $('s20-fb'), fd = t > fp + .12; fb.style.display = 'inline-block'; fb.style.transform = `scale(${t > fp && t < fp + .25 ? .92 : 1})`;
    $('s20-ff').textContent = fd ? 'Following ✓' : 'Follow'; fb.style.background = fd ? '#E3F3EA' : '#890304'; fb.style.color = fd ? '#1F7A4D' : '#FFF2DF'; }
});
