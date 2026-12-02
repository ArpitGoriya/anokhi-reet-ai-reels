# Reel: Chori ho gayi! Almari khaali!

- **Date started:** 2026-12-02
- **Made by:** Dhruvi
- **Status:** video sent

## Brief

- **About:** A comedy story. Mummy opens the almari, finds every lehenga, saree and sharara gone and shouts
  "chori ho gayi". The aunties come, Papa calls the police, Inspector Patel arrives. Twist: Ishita has put them all
  on rent, and the inspector's own wife booked the pink lehenga.
- **For:** Families with wedding outfits sitting in the almari; people who could rent theirs out.
- **One message:** Your outfits can earn when they go to other people's weddings. Comment RENT.
- **Voice:** male (the inspector's "meri wife" line needs it)
- **Characters:** `MUMMY`, Papa (`dress(PAPA.shop, …)` white kurta-pajama), `ISHITA_P` (new, purple suit),
  `GUEST_W1` / `GUEST_W2` (aunties), `INSPECTOR` (new, Inspector Patel)
- **Length:** about 54 s
- **Music:** none
- **Special wishes:** police-comic feel; CTA "RENT".

## Teammate changes (override the brand defaults for this reel only)

- Pink end card (instead of the default) with the Anokhi Reet seal, "Apne outfits rent par do, aur kamao ✨" and a
  comment box typing "RENT".
- No background music.

## Script and storyboard (approved: yes, 2026-12-02)

| # | Voice line (caption) | On screen (scene, characters and what they do) | Label / title |
|---|---|---|---|
| 1 | Ek din Mummy ne almari kholi… "Chori ho gayi!" | Mummy at the open, empty almari, hands on her head, jaw drop | **CHORI HO GAYI?! 😱** |
| 2 | Aur aage jo hua… lot-pot ho jaoge. | Close on Mummy's shocked face | End mein twist hai 👀 |
| 3 | Saare lehenge gayab. Sarees gayab. Sharara bhi gayab. | Empty hangers swinging | Lehenge ❌ · Sarees ❌ · Sharara ❌ |
| 4 | Padosan aunties aa gayi, "Haaye, kisne kiya?" | Two aunties at the door | Haaye! Kisne kiya? 😨 |
| 5 | Papa ne seedha police ko phone laga diya. | Papa on the phone, sweating | 📞 100 |
| 6 | Inspector sahab aaye… "Bataiye, kya-kya gaya?" | Inspector Patel with a notebook | Bataiye, kya-kya gaya? 🧐 |
| 7 | Aapke ghar mein bhi koi aise hi drama karta hai? Tag karo! | Red banner over the family | Drama queen kaun hai? 👀 · @mummy 😂 · @papa 🙈 |
| 8 | Lekin asli twist toh ab aaya. | Dark red card | Asli TWIST! 🔥 |
| 9 | Tabhi Ishita aayi… "Mummy, chori nahi hui… rent par." | Ishita walks in sipping chai, calm | Bubble with her line |
| 10 | Usne phone dikhaya… ek ke baad ek bookings. | Phone: three booking notifications | Is mahine: ₹9,000 💰 (Udaharan) |
| 11 | Inspector ne screen dekhi… aur chup ho gaye. | Inspector peers at the screen, freezes | |
| 12 | "Ye pink wala lehenga… meri wife ne book kiya hai." | Inspector blushes and sweats | Ye pink wala… meri WIFE ne book kiya hai 😳 |
| 13 | Chor toh nahi pakda… par inspector ki wife customer nikli. | Everyone laughs | Chor nahi pakda… INSPECTOR ki wife customer nikli 😂 |
| 14 | Agar aap bhi… comment karo "RENT"! | Listing card (no price, brand rule), then pink end card, comment box typing RENT | Apne outfits rent par do, aur kamao ✨ |

## Voice-over

- File: `output/male-chori-ho-gayi-take1-fixed.mp3` (take 1 with the end trimmed) (on the maker's computer) — approved: no
- Captions timed with `tools/caption_timing.py` (redo after every new take)

## Feedback rounds

1. Aunties at the door had no lower half → gave them saree skirts (`dress(GUEST_W1, {skirt})`). A cracking,
   strange sound at the very end → the voice file had a loud burst after "RENT" (47.25-47.44 s); trimmed it
   (`male-chori-ho-gayi-take1-fixed.mp3`, ends 47.02 s with a short fade).

## Caption

```
Chori ho gayi! Almari khaali! 😱
Saare lehenge gayab… police aa gayi… aur twist? Inspector ki wife hi customer nikli 😂
Aapke outfits bhi almari mein band hain? Unhe kisi aur ki shaadi mein bhejo 💌
Comment RENT 👇
*Kamaai udaharan hai.
#LehengaOnRent #RentYourOutfit #WeddingSeason #AnokhiReet
```

## Added to the library (at least two per reel)

- engine: `police: true` look option (cap, shoulder straps, belt, name badge)
- props: `emptyAlmirahInside` + `swingHangers`
- cast: `INSPECTOR`, `ISHITA_P`, `PAPA_W`

## Suggested default (for the owner)

- —

## Lessons

- Check the last second of every voice take: Gemini TTS can add a loud burst after the last word (`astats` on
  the end); trim it.
- `GUEST_W1` / `GUEST_W2` have no skirt: add one with `dress()` before using `stand()`.
- Close-up busts need a `counterSVG` in front or their rounded bottom floats in the frame.
- In GNU `sed`, `\'` means "end of file", not a quote; use Python for quote replacements.
