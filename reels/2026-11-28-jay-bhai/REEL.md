# Reel: Jay bhai, har shaadi mein nayi sherwani 🤵 (new version)

- **Date started:** 2026-11-28
- **Made by:** dhruvifewtone-wq
- **Status:** final (video 1 approved, 2026-11-29)

## Brief

- **About:** A new version of the finished reel "Har shaadi mein nayi sherwani" (`reels/2026-11-24-nayi-sherwani`,
  video 4 approved): the same story and the same approved voice, redrawn to the teammate's new scene list.
- **Voice:** male (Sadachbia), the approved take: `output/male-nayi-sherwani-take4.mp3` (45 s), unchanged.
- **Characters:** Jay (maroon sherwani → blue kurta at the tapri), his friends Harsh (orange) and Mitesh (green), from
  the cast.
- **Length:** about 46 s.

## Teammate changes (override the brand defaults for this reel only)

- **New version on request** (teammate, 2026-11-28): wedding stage with curtains and an arch; a night chai tapri; dark
  flashback panels; two friends (orange, green).
- **Phrase captions** (teammate, 2026-11-28): the whole line shows at once, no word-by-word highlight.
- Jay wears a **blue kurta** at the tapri.
- Everything else as in the first version: story numbers with "Udaharan", no sound effects, CTA RENT, caption,
  pinned comment and hashtags unchanged.

## Script and storyboard (the teammate's scene list, 2026-11-28)

| Time | On screen |
|---|---|
| 0-8 s | Stage with curtains and an arch: Jay (maroon sherwani) between Harsh and Mitesh; title "Har shaadi, NAYI sherwani"; "WOW!" burst; pill "Sab sochte the… ameer hai 🤑" → "Secret end mein 🤫"; 💲 floating |
| 8-13 s | Dark background, 4 comic panels: NOV maroon · DEC ivory · JAN black bandhgala · FEB blue jodhpuri |
| 13-20 s | Night chai tapri: "Bhai sach bata… teri salary kitni hai? Har shaadi naya!"; "Jay ne kitne kharche? ₹ ???"; "Aapka guess? 👇"; "₹2 lakh?" "₹3 lakh?!" "Loan liya hai kya? 💸" |
| 20-23 s | Jay's phone: NOV/DEC/JAN/FEB "Rent ₹1,500 ✓"; "4 sherwani = sirf ₹6,000 RENT PAR!"; Udaharan |
| 23-27 s | "Theek hai… kam hai. Par kharcha toh kharcha hai na?"; "Asli TWIST abhi baaki hai 👀"; Jay: "Kharcha? Ruk… ☝️" |
| 27-31 s | Flashback: locked almari, "Jay ki shaadi wali sherwani 🤵" → open, ivory sherwani "₹50,000"; "Almari mein band nahi… 🔓" |
| 31-35 s | "RENT PE 🤵" calendar filling; "KA-CHING!"; "Rent pe chalti hai 💰"; ledger Kharcha ₹6,000 · Kamaai ₹9,000 · PROFIT ₹3,000 ✅; Udaharan |
| 35-38 s | Stage: Jay winks, friends bow; "Shaadi attend karke bhi PROFIT 😎"; "DING!" |
| 38-46 s | Dark red end card: logo, anokhireet.in, phone with a sherwani, "Sherwani rent karo" / "Apni rent pe do", "Apni sherwani rent pe deni hai?", "Comment RENT 👇" |

Voice text: [`script.txt`](script.txt) (same as the first version).

## Video

- `output/2026-11-28-jay-bhai.mp4` (46 s), video 1 sent 2026-11-28.

## Feedback rounds

- (none yet)

## Caption

```
Hamara dost Jay har shaadi mein nayi sherwani mein aata hai 🤵
Sab sochte the ameer hai… 🤑

4 shaadi, 4 sherwani = sirf ₹6,000 (rent par)
Aur uski apni shaadi wali sherwani rent pe chal ke ₹9,000 kama chuki hai 😎 (udaharan)

Shaadi attend karke bhi profit mein hai bhai 😂
Apni sherwani rent pe deni hai? Comment RENT 👇 Us dost ko tag karo jo har shaadi mein same kurta pehenta hai

#SherwaniOnRent #GroomSquad #ShaadiSeason #MensWeddingLook #AnokhiReet
```

**Pinned comment:** Jay ne kitne kharche the? Pehle guess, phir reel dekho 😂👇

## Added to the library (at least two per reel)

- Engine: phrase captions (`const PHRASE = true;` in `captions.js`).
- `stageCurtainsSVG` in `engine/props.js`; `JAY.kurta` in the cast.

## Lessons

- A new version of a finished reel can reuse the approved voice and its caption times: copy `captions.js`, only
  the drawings change.
- When two people add to `props.js` at the same time, check the merged file loads (a closing brace went missing once).
