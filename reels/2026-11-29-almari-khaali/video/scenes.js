// ===== Almari itni khaali kyun lag rahi hai? (cream home; Ira and her Mummy; female voice) =====
// Open loops: "aaj raat almari khologe" and "asli baat abhi baaki hai". The app name is said mid-reel (teammate's script).
function atHand(pid, who, h, dx = 0, dy = 0, r = 0, sc = 1) { const p = toScene(who, h); tf($(pid), p[0] + dx, p[1] + dy, sc, r); }
const feet = sc => FLOOR + 40 - 372 * sc;
const burst = (x, y, at, txt, fill, r = 110, fs = 44, rot = -8, out = '') => `<g transform="translate(${x},${y}) rotate(${rot})"><g data-t="${at}" data-k="pop"${out ? ` data-out="${out}"` : ''}>${burstSVG(txt, fill, r, fs)}</g></g>`;
const bub = (x, y, w, at, out, html, fs = 36) => `<div class="bubble" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px" data-t="${at}"${out ? ` data-out="${out}"` : ''}>${html}</div>`;
const sparks = (pts, at) => pts.map(([x, y], i) => `<g transform="translate(${x},${y})"><g data-t="${at}+${(i * .12).toFixed(2)}" data-k="pop" data-bob="6" data-ph="${i}">${sparkleSVG(26, C.gold)}</g></g>`).join('');
const UDA = (x = 540, y = 450, at = '-1', out = '') => pillH(x, y, at, 'Udaharan 📝', 'gold', out);
const room = id => homeBG(id, { noClock: true, noShelf: true, winX: 790 });
const doors = (id, open) => { tf($(id + '-dL'), 0, 0, lerp(1, .13, open), 0, -150, 0, 1); tf($(id + '-dR'), 0, 0, lerp(1, .13, open), 0, 150, 0, 1); };
const fill = id => { $(id + '-inside').innerHTML = almirahOutfitsInside(id); };

// ================= S1 hook: Ira with a notepad by her closed almari — "₹ ??? 😱" — "aaj raat almari khologe" =================
addScene(0, 'c6', {
  svg: room('s1') + almirahSVG('s1a', 300, FLOOR + 20, 1.15) + stand('s1i', IRA, 760, feet(.8), .8) + `<g id="s1pad"><g transform="scale(.7)">${notepadSVG('s1n')}</g></g>`,
  html: `<div class="title" style="top:380px;font-size:70px" data-t="-1" data-out="c4">📒 Almari ka <span class="g">hisaab…</span></div>` +
    `<div class="pill maroon big" style="left:540px;top:470px" data-t="c2+0.3" data-out="c4">₹ ??? 😱</div>` + pillH(540, 380, 'c4', '<span class="hl">Aaj raat</span> almari khologe 👀', 'gold'),
  noWm: true, cam: [1, 1.04], fy: 800,
  init(s) { fill('s1a'); },
  upd(t) {
    const shock = t > T('c3'), us = t > T('c4');
    const B = life('s1i', t, { mouth: shock && !us ? 'shock' : (us ? talkMouth(t, true) : 'flat'), brows: shock ? 'up' : 'worry', look: us ? [0, 0] : [-.3, .5], sweat: shock && !us ? .7 : 0,
      L: [80, -80], hL: 'fist', R: us ? [150, -40] : [60, -100], hR: us ? 'point' : 'fist', seed: 1 });
    atHand('s1pad', 's1i', B.hl, 20, -40, -8);
    for (let i = 0; i < 5; i++) op($(`s1n-l${i}`), t > .3 + i * .45 ? 1 : 0);
    doors('s1a', 0);
  }
});

// ================= S2 the almari opens: 6 lehenge · 4 sarees · 3 chaniya choli — SIRF 1 BAAR — TOTAL ₹1.8 LAKH — 🔒 =================
const card = (y, txt, at) => `<g transform="translate(790,${y})"><g data-t="${at}" data-k="pop"><rect x="-210" y="-46" width="420" height="92" rx="20" fill="#fff" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${C.text}">${txt}</text></g></g>`;
addScene('c6', 'c13', {
  svg: room('s2') + almirahSVG('s2a', 300, FLOOR + 20, 1.2) + card(470, '👗 6 lehenge', 'c6') + card(580, '🥻 4 sarees', 'c7') + card(690, '💃 3 chaniya choli', 'c8') +
    `<g id="s2lock" transform="translate(300,760)">${lockSVG()}</g>` + bust('s2i', IRA, 800, 1960, .95),
  html: `<div class="pill maroon" style="left:790px;top:810px" data-t="c9">SIRF 1 BAAR 👗</div>` +
    pillH(540, 340, 'c10', '<span class="hl">TOTAL?</span> 🤔', 'gold', 'c11-0.05') + `<div class="pill maroon big" style="left:540px;top:340px;font-size:64px" data-t="c11">₹1.8 LAKH 😱</div>` +
    UDA(300, 440, 'c11+0.3') + pillH(300, 900, 'c12', '🔒 Almari mein <span class="hl">band</span>', 'gold'),
  noWm: true, cam: [1, 1.03], fy: 760, capY: 1280,
  init(s) { fill('s2a'); },
  upd(t) {
    doors('s2a', P(t, T('c6') - .2, .6, E.io) * (1 - P(t, T('c12'), .4, E.io)));
    const lk = P(t, T('c12') + .3, .35, E.out); op($('s2lock'), lk); tf($('s2lock'), 300, 760, lerp(.6, 1, lk), Math.sin(t * 6) * 8 * lk);
    life('s2i', t, { pivot: 0, mouth: t > T('c11') ? 'shock' : talkMouth(t, true), brows: t > T('c11') ? 'worry' : 'up', look: [-.6, -.4], sweat: t > T('c11') ? .8 : 0, R: [9, -14], L: t > T('c6') && t < T('c9') ? [100, -120] : [9, -14], hL: 'two', seed: 1 });
  }
});

// ================= S3 ask: "Aapki almari mein kitne 'ek baar pehne' outfits?" — number bubbles =================
const NUMS = [['7 😳', 210, 700, 'c15'], ['3 😅', 870, 660, 'c15+0.3'], ['12 😭', 180, 960, 'c15+0.6'], ['5', 900, 930, 'c15+0.9'], ['2', 260, 1180, 'c15+1.1'], ['20 🙈', 850, 1180, 'c15+1.3']];
addScene('c13', 'c16', {
  svg: room('s3') + almirahSVG('s3a', 540, FLOOR + 20, 1.05) + `<g transform="translate(540,780)">${lockSVG()}</g>`,
  html: bub(540, 420, 900, 'c13', '', 'Aapki almari mein kitne <span class="hl">"ek baar pehne"</span> outfits? 👀', 42) +
    NUMS.map(([n, x, y, at]) => `<div class="bubble" style="left:${x}px;top:${y}px;font-size:48px;padding:16px 30px;white-space:nowrap" data-t="${at}">💬 ${n}</div>`).join(''),
  noWm: true, cam: [1, 1.04], fy: 820, capY: 1400,
  init(s) { fill('s3a'); },
  upd(t) { doors('s3a', 0); }
});

// ================= S4 "Lekin asli baat abhi baaki hai… 🔥" =================
addScene('c16', 'c18', {
  svg: `<rect width="${W}" height="${H}" fill="url(#mar)"/>` + rosettes('s4r', 540, 860, .18, C.gold) + `<circle cx="540" cy="860" r="420" fill="url(#glow)" opacity=".45"/>` +
    sparks([[200, 640], [880, 620], [260, 1120], [840, 1100], [540, 520]], 'c16+0.2'),
  html: `<div class="title" style="top:860px;font-size:110px" data-t="c16">Lekin <span class="g">asli baat</span><br>abhi baaki hai… 🔥</div>`,
  noWm: true, cam: [1.08, 1], fy: 860, capY: 1300,
  upd(t) { tf($('s4r'), 540, 860, 1, t * 8); }
});

// ================= S5 the idea: almari open, 💡 — "Kyun na ye kisi ki shaadi mein kaam aaye?" =================
addScene('c18', 'c21', {
  svg: room('s5') + almirahSVG('s5a', 300, FLOOR + 20, 1.15) + stand('s5i', IRA, 770, feet(.8), .8) +
    `<g transform="translate(770,430)"><g data-t="c20" data-k="pop" data-bob="6">${bulbSVG(60)}</g></g>`,
  html: bub(560, 330, 760, 'c20+0.2', '', 'Kyun na ye <span class="hl">kisi ki shaadi</span> mein kaam aaye? 💡', 40),
  noWm: true, cam: [1, 1.04], fy: 800,
  init(s) { fill('s5a'); },
  upd(t) {
    doors('s5a', P(t, T('c18'), .6, E.io));
    const idea = t > T('c20');
    life('s5i', t, { speak: true, brows: idea ? 'up' : 'worry', look: idea ? [0, -.3] : [-.7, 0], R: idea ? [150, 40] : THINK, L: idea ? [150, 40] : [9, -14], hR: idea ? 'open' : 'point', hL: 'open', y: hop(t, T('c20') + .2, 24), seed: 1 });
  }
});

// ================= S6 the listing: Size: M ✓ · ₹ Rent ✓ · Photos: 5 ✓ — "List karo…" → "Listed on Anokhi Reet ✓" =================
const row = (y, txt, at) => `<g transform="translate(0,${y})"><g data-t="${at}" data-k="pop"><rect x="-220" y="-40" width="440" height="80" rx="16" fill="#fff" stroke="#E6E0D9" stroke-width="3"/>` +
  `<text x="-190" y="12" font-family="Inter" font-weight="900" font-size="34" fill="${C.text}">${txt}</text><circle cx="180" cy="0" r="24" fill="${C.emerald}" stroke="${OL}" stroke-width="3"/><path d="M168,0 L177,9 L192,-9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></g>`;
const listScr = `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + arHeader() +
  `<g transform="translate(0,-200)">${lehengaHangerSVG('', { c: C.lehenga, d: C.lehengaDark, dupatta: '#F2A08F' }, .55)}</g>` + row(40, '📏 Size: M', 'c21') + row(140, '₹ Rent', 'c22') + row(240, '📸 Photos: 5', 'c22+0.6') +
  `<g transform="translate(0,370)"><g id="s6b1"><rect x="-230" y="-52" width="460" height="104" rx="52" fill="${C.red}" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${C.cream}">List karo…</text></g>` +
  `<g id="s6b2" opacity="0"><rect x="-240" y="-52" width="480" height="104" rx="52" fill="${C.emerald}" stroke="${OL}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="#fff">Listed on Anokhi Reet ✓</text></g></g>`;
addScene('c21', 'c24', {
  svg: room('s6') + stand('s6i', IRA, 250, feet(.76), .76) + `<g id="s6ph">${phoneBackSVG(.55)}</g>` +
    `<g transform="translate(740,800) scale(.7)"><g data-t="c21-0.2" data-k="pop">${phoneSVG('s6p', 0, 0, 560, 1000, listScr)}</g></g>` + sparks([[560, 420], [980, 460]], 'c23+0.4'),
  html: pillH(540, 330, 'c23+0.4', '<span class="hl">Listed</span> ✓', 'green'),
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1300,
  upd(t) {
    const B = life('s6i', t, { mouth: t > T('c23') + .4 ? 'big' : 'smile', brows: 'up', look: [.8, 0], R: [120, -60], hR: 'fist', L: [9, -14], seed: 1 });
    atHand('s6ph', 's6i', B.hr, 0, -50, 0);
    const k = P(t, T('c23') + .3, .25); op($('s6b1'), 1 - k); op($('s6b2'), k);
  }
});

// ================= S7 bookings: coins drop, notifications stack, the almari empties =================
const NOTE = [['🔔 Pehli booking!', 'c24'], ['🔔 Doosri booking!', 'c25'], ['🔔 Teesri booking!', 'c26']];
const coinsSVG = [...Array(8)].map((_, i) => `<g id="s7c${i}">${coinSVG(0, 0, 30)}</g>`).join('');
addScene('c24', 'c27', {
  svg: room('s7') + almirahSVG('s7a', 300, FLOOR + 20, 1.15) + bust('s7i', IRA, 300, 1960, .9) +
    NOTE.map(([txt, at], i) => `<g transform="translate(790,${480 + i * 150})"><g data-t="${at}" data-k="pop">${notifSVG('Anokhi Reet', txt, 520)}</g></g>`).join('') + coinsSVG,
  html: '',
  noWm: true, cam: [1, 1.03], fy: 800, capY: 1290,
  init(s) { fill('s7a'); },
  upd(t) {
    doors('s7a', 1);
    const gone = [[0, 6, 10], [1, 7, 11], [2, 3, 8, 12], [4, 9]];
    const at = [T('c24') + .4, T('c25') + .3, T('c26') + .3, T('c26') + .9];
    gone.forEach((ks, j) => ks.forEach(k => op($(`s7a-o${k}`), 1 - P(t, at[j], .4))));
    for (let i = 0; i < 8; i++) { const t0 = T('c24') + i * .35, k = clamp((t - t0) / .9); tf($(`s7c${i}`), 620 + (i % 4) * 110, lerp(200, 1180, E.in(k)), 1, k * 200); op($(`s7c${i}`), k > 0 && k < 1 ? 1 : 0); }
    life('s7i', t, { pivot: 0, mouth: 'grin', brows: 'up', look: [.7, -.5], R: [9, -14], L: [9, -14], seed: 1 });
  }
});

// ================= S8 Mummy walks in: "Almari itni khaali kyun lag rahi hai?!" — "…kamaai mere paas aa rahi hai!" =================
addScene('c27', 'c33', {
  svg: room('s8') + almirahSVG('s8a', 260, FLOOR + 20, 1.15) + stand('s8i', IRA, 560, feet(.78), .78) + `<g id="s8mw">${stand('s8m', IRA_MUMMY, 0, 0, .8)}</g>` +
    floatHeartsSVG('s8h', 8, 700, 900),
  html: bub(760, 400, 520, 'c28', 'c30-0.05', '"<span class="hl">Almari itni khaali</span> kyun lag rahi hai?!" 😳', 36) +
    bub(500, 400, 620, 'c30', '', '"Outfits <span class="hl">shaadiyon mein gaye</span> hain… aur kamaai mere paas aa rahi hai!" 😎', 34),
  noWm: true, cam: [1, 1.04], fy: 800, capY: 1420,
  init(s) { fill('s8a'); for (let k = 0; k < 13; k++) if (k !== 5 && k !== 9) op($(`s8a-o${k}`), 0); },
  upd(t) {
    doors('s8a', 1);
    const g = glide(t, T('c27') - .2, 1.2, 1240, 860, 10), my = feet(.8);
    tf($('s8mw'), g[0], my + g[1], 1); PL['s8m'] = { x: g[0], y: my + g[1], sc: .8 };
    const proud = t > T('c32');
    life('s8m', t, { mouth: t > T('c28') && t < T('c30') ? talkMouth(t, true) : (proud ? 'big' : 'o'), brows: proud ? 'up' : 'worry', look: t < T('c30') ? [-.9, 0] : [-.8, 0], blush: proud ? .6 : 0,
      R: proud ? CLASP : [9, -14], L: t > T('c28') && t < T('c30') ? [150, -20] : (proud ? CLASP : [9, -14]), hL: 'point', hR: 'open', seed: 2 });
    const hers = t > T('c30');
    life('s8i', t, { mouth: hers ? talkMouth(t, true) : 'smile', brows: 'up', look: t < T('c28') ? [-.7, 0] : [.8, 0], R: hers ? [60, -70] : [9, -14], hR: 'open', L: [9, -14], seed: 1 });
    floatHearts('s8h', 8, t, T('c32'));
  }
});

// ================= S9 yellow end card: logo, "Apne outfits rent ke liye list karo, aur kamao ✨", comment box typing RENT; Ira waves =================
addScene('c33', 9999, {
  svg: `<defs><linearGradient id="s9y" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C4"/><stop offset="1" stop-color="#F8D36A"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s9y)"/>` +
    rosettes('s9r', 540, 760, .16, C.red) + `<g transform="translate(540,960)"><g data-t="c35" data-k="pop">${commentBoxSVG('s9cb', 760)}</g></g>` +
    sparks([[150, 600], [930, 600]], 'c33') + bust('s9i', IRA, 850, 1960, .95),
  html: `<img id="s9wm" style="position:absolute;left:290px;top:250px;width:500px" src="">` +
    `<div class="bubble" style="left:540px;top:690px;width:860px;font-size:46px" data-t="c33+0.2">Apne outfits <span class="hl">rent ke liye list</span> karo, aur kamao ✨</div>` +
    pillH(540, 1100, 'c36', 'Comment <span class="hl">LIST</span> 👇', 'big'),
  noWm: true, tin: .3, trans: 'rise', cam: [1, 1.03], fy: 760, capY: 1260,
  init() { $('s9wm').src = SEAL().replace('seal-on-maroon.svg', 'AnokhiReet_logo_maroon.svg'); },
  upd(t) {
    tf($('s9r'), 540, 760, 1, t * 5);
    commentType('s9cb', t, T('c36') + .4, 'LIST', 760, 5);
    life('s9i', t, { pivot: 0, speak: true, brows: 'up', look: [-.3, -.3], tilt: -5, L: WAVE(t, T('c33')), hL: 'open', seed: 1 });
  }
});
