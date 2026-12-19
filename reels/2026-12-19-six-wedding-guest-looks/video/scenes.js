// ===== 6 Wedding Guest Looks: the teammate's lookbook redrawn in the reference style =====
// Cream page with lotus corners, one illustrated girl per look (slides in, poses, sways), the look's name pops in
// above her with ✦ sparkles, "Available on Rent" below; then all six in a grid and a "Follow & Comment LOOK" sticker.
const NAMES = [['Sunset Bandhani', 'Lehenga'], ['Lemon Chikankari', 'Lehenga'], ['Blush Peplum', 'Lehenga Set'], ['Mehendi Green', 'Lehenga'], ['Royal Blue', 'Anarkali Set'], ['Ivory Jacket', 'Anarkali']];
// poses: [L arm, R arm, hand L, hand R, tilt]
const POSES = [
  [[30, 100], [12, -18], 'fist', 'open', -3],      // hand on hip, the other holds the dupatta
  [[14, -14], [130, 40], 'open', 'open', 5],      // hand at the hair
  [[22, -30], [22, -30], 'open', 'open', 0],       // holds the skirt out
  [[130, 40], [12, -18], 'open', 'open', -4],
  [CLASP[0], CLASP[1], 'open', 'open', 3],
  [[22, -30], [130, 40], 'open', 'open', -5],
];
const GS = 1.2, GY = 1590 - 372 * GS;
const foot = '<div style="position:absolute;left:0;width:1080px;top:1800px;text-align:center;font:600 24px Inter;color:#9C7A5A;letter-spacing:1px">anokhireet.in</div>';
const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="22" fill="#7A0E1E" opacity=".08"/>`;
function page(a, e, o) { const u = o.upd, id = 'lb' + a; o.svg = lookBookBG(id) + (o.svg || ''); o.html = (o.html || '') + foot; o.noCap = true; o.noWm = true;
  o.upd = (t, lt, s) => { lookBookUpd(id, t); if (u) u(t, lt, s); }; addScene(a, e, o); }

// title: "6 Wedding Guest Looks, sab RENT par!" with two little arch cards fanning in
page('c1', 'c2', {
  svg: [1, 2, 0].map((k, i) => `<g id="t-a${i}"><g>${archFrameSVG(280, 400, '#FFF8F1')}</g><g transform="translate(0,${170 - 372 * .38}) translate(0,-30)">${stand('t' + i, WG_LOOKS[k], 0, 0, .38)}</g></g>`).join(''),
  html: `<div style="position:absolute;left:540px;top:420px;width:900px;text-align:center" data-t="0.15" data-k="drop"><div style="font:800 130px Inter;color:#7A0E1E;line-height:1">6<span style="color:#D6A23A;font-size:50px;vertical-align:top"> ✦</span></div>` +
    `<div style="font:italic 700 74px Inter;color:#7A0E1E">Wedding Guest Looks</div></div>` +
    `<div style="position:absolute;left:540px;top:690px" data-t="0.55" data-k="pop"><span style="font:800 66px Inter;color:#7A0E1E;white-space:nowrap">sab <span style="background:#890304;color:#FFF2DF;padding:2px 22px;border-radius:14px">RENT</span> par!</span></div>`,
  upd(t) { [[-290, -8], [290, 8], [0, 0]].forEach(([x, r], i) => { const k = E.back(clamp((t - .3 - i * .25) / .6)); tf($('t-a' + i), 540 + x * k, lerp(1900, 1230 - (i == 2 ? 40 : 0), k), i == 2 ? 1.45 : 1.3, r * k); });
    [0, 1, 2].forEach(i => life('t' + i, t, { mouth: 'smile', seed: i, sway: 1 })); }
});
// the six looks
NAMES.forEach(([l1, l2], i) => {
  const a = 'c' + (i + 2), e = 'c' + (i + 3), id = 'g' + i, p = POSES[i];
  page(a, e, {
    svg: shadow(540, 1600, 260) + stand(id, WG_LOOKS[i], 540, GY, GS) + `<g id="sp${i}">${[[-330, 520], [320, 640], [-300, 1180], [330, 1080]].map(([x, y], j) => `<g transform="translate(${540 + x},${y})"><g id="sp${i}-${j}">${sparkleSVG(18 + (j % 2) * 8, '#E2B65A')}</g></g>`).join('')}</g>`,
    html: lookTitleHTML(i + 1, l1, l2, T(a) + .7) + rentPillHTML(T(a) + 1.0),
    upd(t) { const k = E.out(clamp((t - T(a)) / .55)), x = lerp(1250, 540, k);
      toScene(id, { x: x, y: GY + Math.sin(t * 2.2) * 4, sc: GS });
      life(id, t, { mouth: 'smile', brows: 'norm', look: [Math.sin(t * .9) * .25, 0], L: p[0], R: p[1], hL: p[2], hR: p[3], tilt: p[4] + Math.sin(t * 1.6) * 2.5, sway: 1, seed: i });
      for (let j = 0; j < 4; j++) { const q = (Math.sin(t * 3 + j * 1.7) + 1) / 2; op($('sp' + i + '-' + j), t > T(a) + .6 ? q : 0); tf($('sp' + i + '-' + j), 0, 0, .6 + q * .5, t * 40); } }
  });
});
// grid: all six with numbers
const GRID = [[230, 640], [540, 640], [850, 640], [230, 1230], [540, 1230], [850, 1230]];
page('c8', 'c9', {
  svg: GRID.map(([x, y], i) => `<g id="gr${i}" transform="translate(${x},${y})"><g>${archFrameSVG(270, 520, '#FFF8F1')}</g>${stand('m' + i, WG_LOOKS[i], 0, 225 - 372 * .44, .44)}` +
    `<circle cx="100" cy="225" r="30" fill="#890304" stroke="#FFF2DF" stroke-width="4"/><text x="100" y="236" text-anchor="middle" font-family="Inter" font-weight="800" font-size="32" fill="#FFF2DF">${i + 1}</text></g>`).join(''),
  html: `<div style="position:absolute;left:540px;top:240px;width:1000px;text-align:center" data-t="${T('c8').toFixed(2)}" data-k="drop"><div style="font:800 60px Inter;color:#7A0E1E">તમે કયો look rent કરશો?</div>` +
    `<div style="display:inline-block;margin-top:10px;background:#890304;color:#FFF2DF;font:800 44px Inter;padding:8px 30px;border-radius:30px">1–6 comment કરો 👇</div></div>`,
  upd(t) { GRID.forEach(([x, y], i) => { const k = E.back(clamp((t - T('c8') - .1 - i * .1) / .45)); tf($('gr' + i), x, y, k); life('m' + i, t, { mouth: 'smile', seed: i, sway: 1 }); }); }
});
// end: logo + "Follow & Comment LOOK" sticker
page('c9', 9999, {
  svg: `<g id="e-bag"><rect x="-50" y="-40" width="100" height="96" rx="12" fill="#890304" stroke="#5E0203" stroke-width="4"/><path d="M-24,-40 Q-24,-80 0,-80 Q24,-80 24,-40" fill="none" stroke="#5E0203" stroke-width="8"/><g transform="translate(0,10)">${sparkleSVG(22, '#F8D36A')}</g></g>`,
  html: `<div style="position:absolute;left:540px;top:430px;text-align:center" data-t="${T('c9').toFixed(2)}" data-k="pop"><img src="${SEAL()}" style="width:190px;height:190px;border-radius:40px;box-shadow:0 10px 24px #89030440"><div style="font:800 40px Inter;color:#7A0E1E;letter-spacing:2px;margin-top:14px">ANOKHI REET</div></div>` +
    `<div style="position:absolute;left:540px;top:820px" data-t="${(T('c9') + .45).toFixed(2)}" data-k="pop"><div id="e-st" style="width:760px;background:#fff;border:5px solid #890304;border-radius:36px;padding:40px 20px 30px;text-align:center;box-shadow:12px 14px 0 #F2C4B8">` +
    `<div style="font:italic 800 64px Inter;color:#7A0E1E">✦ Follow &amp; Comment</div><div style="font:900 120px Inter;color:#890304;letter-spacing:4px;line-height:1.1">“LOOK”</div>` +
    `<div style="font:600 30px Inter;color:#9C7A5A;margin-top:10px">App link in bio · anokhireet.in</div></div></div>` +
    `<div style="position:absolute;left:200px;top:770px;font-size:70px" data-t="${(T('c9') + .8).toFixed(2)}" data-k="pop">🎀</div><div style="position:absolute;left:880px;top:770px;font-size:70px" data-t="${(T('c9') + .9).toFixed(2)}" data-k="pop">🎀</div>`,
  upd(t) { const k = E.back(clamp((t - T('c9') - 1.1) / .5)); tf($('e-bag'), 540, 1340 - Math.abs(Math.sin(t * 3)) * 20 * k, k, Math.sin(t * 3) * 6);
    const st = $('e-st'); if (st) st.style.transform = `rotate(${-2 + Math.sin(t * 2) * 1.2}deg)`; }
});
