# Socha vs Kiya (2026-12-12)

- **Status:** round 2: new script (secret at the end) waiting for approval
- **Voice take 1:** `output/female-socha-vs-kiya-take1.mp3` (35.9 s) — approved: yes (2026-12-12)
- **Voice:** female (narrator) — proposed
- **Length:** about 30 s (short reel)
- **Reference:** a WhatsApp video (2026-12-12, 27 s, music only): two shops side by side, "planning" vs "execution",
  time jumps Day 1 → Week 2 → Month 3 → Year 1. It carries another creator's watermark: we keep only the general idea
  (planning vs doing as a time-lapse) and use our own story, characters, drawings and words.

## Brief

- **About:** two rental shops in one market. Rameshbhai keeps "thinking about going online"; Meena ben lists her
  outfits on Anokhi Reet the same day. Time jumps show the gap growing.
- **For:** small rental / boutique shop owners.
- **One message:** don't wait, list your shop on Anokhi Reet today.

## Teammate changes

- (round 2) Keep the secret for the end: say "Secret aakhir mein bataungi" in the hook; hide Anokhi Reet
  (no "Listed" toast, no chip, phone screen hidden) until the reveal; the last beat shows her phone: listed on Anokhi Reet.

## Script + storyboard

| # | Voice line (caption) | On screen | Label |
|---|---|---|---|
| 1 | Do dukaanein... ek hi bazaar. | One street, two shops side by side; left sign "RAMESH DRESSES", right "MEENA RENTALS". Big title. | **SOCHA vs KIYA** |
| 2 | Din ek... Ramesh bhai soch rahe hain, online jaaun ya nahi? | Left: shutter half down, Ramesh at a desk, chin on hand, thought cloud with a phone and "?". | DIN 1 |
| 3 | Meena ben ne usi din outfits Anokhi Reet pe list kar diye. | Right: shutter up, Meena takes photos of a lehenga on her phone; "Listed ✓" card pops. | |
| 4 | Hafta do... Ramesh bhai ki planning ki file moti ho gayi. | Left: a stack of papers grows on his desk; he flips a fat file. | HAFTA 2 |
| 5 | Meena ben ki pehli booking aa gayi. | Right: notification "New booking 🎉"; first customer at her counter. | |
| 6 | Mahina teen... Ramesh bhai abhi bhi soch rahe hain. | Left: paper tower taller, cobweb on his shutter, he reads with a magnifying glass. | MAHINA 3 |
| 7 | Meena ben ki dukaan ke bahar line lag gayi. | Right: a queue of customers; a builder adds scaffolding on her roof. | |
| 8 | Saal ek... ek ke paas planning ke kaagaz... | Left: paper tower topples, papers fly, Ramesh holds his head. | SAAL 1 |
| 9 | doosri ke paas nayi manzil. | Right: her shop now has a second floor and a bright new sign; confetti. | |
| 10 | Planning achhi hai... par dukaan, shuru karne se chalti hai. | Pull back: both shops; title. | **Shuru karo.** |
| 11 | Aaj hi apni shop Anokhi Reet pe list karein... aur follow karein Anokhi Reet. | Meena waves; "List your shop" pill; follow card pressed. | |

## Added to the library

- `twoShopStreetBG(id, o)`: two shopfronts side by side (faded left, bright right) with a shutter, an "Anokhi Reet ✓"
  chip, scaffolding and a second floor that grows.
- `paperTowerSVG` + `paperTowerUpd`: a stack of papers that grows sheet by sheet and topples.
- Reused `RAMESH_SHOP` (rental-shop Rameshbhai) and `MEENA.shop`; no new character needed.

## Feedback rounds

1. Video 1: 2 scenes (one street for all the time jumps + end card), `--hq` → `output/2026-12-12-socha-vs-kiya-HQ.mp4` (about 40 s).

2. Feedback: "booking aa gayi, secret last mein batana hai" → new script with a curiosity hook and the reveal at the end.

## Lessons

- The reference had no voice; a short voice-over made the app message clear.
- Whisper heard the words but matched only 31 of 102; all starts were set from the words it heard.
- One set for a time-lapse: put it in a `<g transform="translate(0,80)">` and zoom a little (cam 1.06) so it fills
  the frame and leaves room for captions under the sidewalk.
