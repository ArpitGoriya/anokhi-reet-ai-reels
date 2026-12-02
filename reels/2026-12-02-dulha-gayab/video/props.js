// Reel-only drawings for "Dulha gayab"
// sherScreen(title, sub, chips, btn, o): an app card for one sherwani (no price: brand rule). o.hide: a plain header
// without the app name (before the reveal); o.chipAt: when each chip gets picked (it turns green with a tick)
function sherScreen(title, sub, chips, btn, o = {}) {
  const head = o.hide ? `<rect x="-264" y="-468" width="528" height="84" fill="#E9DFD0"/><text x="0" y="-414" text-anchor="middle" font-family="Inter" font-weight="900" font-size="32" fill="${C.text}">🔎 Sherwani on rent</text>` : arHeader();
  const chip = (c, i) => `<rect x="-80" y="-30" width="160" height="60" rx="30" fill="#F2EEE9" stroke="#E6E0D9" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#141110">${c}</text>` +
    (o.chipAt && o.chipAt[i] ? `<g data-t="${o.chipAt[i]}" data-k="pop"><rect x="-80" y="-30" width="160" height="60" rx="30" fill="#1F7A4D" stroke="${OL}" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#fff">${c} ✓</text></g>` : '');
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="${C.cream}"/>` + head +
    chips.map((c, i) => `<g transform="translate(${-170 + i * 170},-330)">${chip(c, i)}</g>`).join('') +
    `<rect x="-230" y="-270" width="460" height="560" rx="22" fill="#fff" stroke="#E6E0D9" stroke-width="3"/><rect x="-210" y="-250" width="420" height="360" rx="16" fill="${C.cream}"/>` +
    `<g transform="translate(0,-110)">${sherwaniHangerSVG('', '#7A1420', '#5A0E18', .78)}</g>` +
    `<text x="-200" y="160" font-family="Inter" font-weight="800" font-size="36" fill="#141110">${title}</text>` +
    `<text x="-200" y="206" font-family="Inter" font-weight="600" font-size="28" fill="#655C57">${sub}</text>` +
    `<g transform="translate(0,362)"><rect x="-230" y="-42" width="460" height="84" rx="42" fill="url(#mar)"/><text y="12" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="${C.cream}">${btn}</text></g>`;
}
// callScreen(name, status): a phone call screen that did not connect
function callScreen(name, status) {
  return `<rect x="-264" y="-484" width="528" height="968" rx="42" fill="#2F2A33"/>` +
    `<circle cx="0" cy="-200" r="90" fill="#5A5560" stroke="#8F8A94" stroke-width="5"/><circle cx="0" cy="-226" r="34" fill="#8F8A94"/><path d="M-56,-150 Q0,-210 56,-150" fill="#8F8A94"/>` +
    `<text x="0" y="-50" text-anchor="middle" font-family="Inter" font-weight="900" font-size="54" fill="#fff">${name}</text>` +
    `<text x="0" y="10" text-anchor="middle" font-family="Inter" font-weight="700" font-size="34" fill="#FF8A8A">${status}</text>` +
    `<g transform="translate(0,300)"><circle r="62" fill="#D9363E" stroke="${OL}" stroke-width="4"/><path d="M-34,6 Q0,-26 34,6 L26,18 L12,8 L12,0 Q0,-6 -12,0 L-12,8 L-26,18 Z" fill="#fff"/></g>`;
}
// dholSVG(): a band drum held across the body
function dholSVG() {
  return `<rect x="-90" y="-50" width="180" height="100" rx="20" fill="#C0262D" stroke="${OL}" stroke-width="${OW}"/>` +
    `<ellipse cx="-90" cy="0" rx="22" ry="50" fill="#F3E3C0" stroke="${OL}" stroke-width="4"/><ellipse cx="90" cy="0" rx="22" ry="50" fill="#F3E3C0" stroke="${OL}" stroke-width="4"/>` +
    `<path d="M-60,-50 L-30,50 L0,-50 L30,50 L60,-50" fill="none" stroke="${C.gold}" stroke-width="6"/>`;
}
