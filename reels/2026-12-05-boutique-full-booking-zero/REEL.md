# Reel: Boutique full, booking zero! (Kavya)

- **Date started:** 2026-12-05
- **Made by:** teammate (script, from `Anokhireet Reel Script - Boutique Full Booking Zero.pdf`) + Claude
- **Status:** video 1 (high quality) rendered (2026-12-05); sent to the teammate

## Brief

- **About:** Kavya's rental boutique has the most beautiful lehengas; brides try them, smile in the mirror, then
  vanish from the counter (2 of 10 book). Lowering the rent cut her margin but not the problem. Every bride asked:
  "matching dupatta, blouse, jewellery kahan milegi?" (decision fatigue). Fix: a complete look with every lehenga,
  listed on Anokhi Reet with clear rent (lehenga ₹3,000 + rest ₹1,500, full look ₹4,000), separate items still
  available; brides find nearby boutiques, filter by budget, book online. Next month 7 of 10 booked, 4 took the full look.
- **For:** Rental boutiques and outfit owners.
- **One message:** Customers don't just want an outfit, they want an easy decision.
- **Voice:** female
- **Characters:** **Kavya** = the cast's existing `KAVYA` look (lavender kurta), reused as the boutique owner; brides (`BRIDE`, `CUSTOMER_W` looks).
- **Length:** about 60 s (189 words; the PDF planned ~45 s)
- **Music:** none
- **Special wishes (PDF):** captions all through, text in the middle of the screen, hook on screen in 2 s, scene change
  every 3-6 s, maroon + gold, end on the logo + "Rent. Earn. Repeat." + app link.

## Teammate changes (override the brand defaults for this reel only)

Everything here is applied in every round and never silently reverted.

- **Kavya's prices kept** (₹3,000 + ₹1,500, full look ₹4,000, "₹500 bachat") as her boutique's own offer on her board
  and listing: story numbers, not Anokhi Reet prices or discounts. PDF note: replace with real prices from the app
  before the final edit if known. (round 0)
- **Brand name** "Anokhi Reet". (round 0)

## Script and storyboard (approved: yes)

Voice script: [`script.txt`](script.txt) (Devanagari, female voice).

| # | Voice line (caption) | On screen | Text |
|---|---|---|---|
| 1 | Shaadi ka season, rental boutique full... phir bhi *booking zero!* | Kavya's boutique full of lehengas and brides; the booking register shows 0 | Title: "Boutique *full*, booking *zero!*" |
| 2 | Kavya ke paas sabse sundar lehenge the. | Kavya (new) proudly beside her racks | — |
| 3 | Dulhanein try kartin, mirror mein muskuraatin... aur counter se *gaayab.* | A bride at the mirror smiling, then she walks out past the counter | — |
| 4 | Das mein se sirf *do* booking kartin. | 10 bride icons, only 2 turn green | "10 mein se sirf 2 booking" ✗ |
| 5 | Kavya ne kiraya kam kar diya. Margin ghat gaya, booking *wahin ki wahin.* | A rent tag gets slashed; the register still shows 2 | "Booking wahin ki wahin" |
| 6 | Phir usne notice kiya, har dulhan ek hi sawaal poochhti thi... "Iske saath matching *dupatta, blouse aur jewellery* kahan milegi?" | Bride bubble with the question; dupatta, blouse and jewellery icons with "?" | Bubble |
| 7 | Ise kehte hain *decision fatigue.* Jab aage teen dukaanein aur ghoomni hon, toh dimaag kehta hai... "abhi rehne do." | Maroon card "DECISION FATIGUE 🧠"; three shop fronts in a row, a tired bride turns back | "Problem kiraya nahi, bhaagdaud thi" |
| 8 | Toh Kavya ne teen kaam kiye. Ek: har lehenge ke saath *poora look* taiyaar rakha. | A mannequin wearing lehenga + dupatta + blouse + jewellery | Step 1 "Poora look" |
| 9 | Do: Anokhi Reet pe complete look list kiya, saaf kiraye ke saath... lehenga ₹3,000, baaki look ₹1,500, poora look sirf *₹4,000* mein. | Phone listing: "Complete look ₹4,000" with the breakdown and Kavya's "₹500 bachat" tag | Step 2 |
| 10 | Teen: alag-alag kiraye ka *option* bhi khula rakha. | Three buttons: Poora look · Sirf lehenga · Alag se | Step 3 |
| 11 | Ab dulhanein ghar baithe paas ki boutique dhoondhtin, *budget filter* lagaatin aur online book kartin. | A bride at home with her phone: map pin, budget slider, "Booked ✓" | — |
| 12 | Agle mahine das mein se *saat* ne booking ki... aur unmein se chaar ne poora look liya. | Counter 2/10 → 7/10 ✓; 4 brides in full looks | "2/10 → 7/10 ✓" |
| 13 | Customer ko sirf outfit nahi, *aasaan decision* chahiye. | Title card | Title |
| 14 | Aapki boutique bhi Anokhi Reet pe list karein. Rent. Earn. Repeat. Link bio mein. | Kavya waves; "Rent. Earn. Repeat.", "Link in bio", follow card | End card |

## Voice-over

- Take 1: `output/female-boutique-full-booking-zero-take1.mp3` (67.0 s) — approved: yes (2026-12-05)
- Captions timed with `tools/caption_timing.py` (redo after every new take)

## Feedback rounds

1. (round 0) PDF converted; female voice; Kavya's prices kept as her own offer.
2. Video 1: 14 scenes, `--hq` → `output/2026-12-05-boutique-full-booking-zero-HQ.mp4` (70 s; end card held ~4 s).

## Caption

```
Boutique full… phir bhi booking zero? 👰
Kavya ne kiraya kam kiya, kuch nahi badla. Phir samjha: dulhan ko lehenga nahi, aasaan decision chahiye.
Poora look ek saath, saaf kiraya, aur 10 mein se 7 booking. ✨
Aapki boutique bhi Anokhi Reet pe list karein. Link bio mein.
#AnokhiReet #RentalBoutique #LehengaOnRent #DecisionFatigue #RentEarnRepeat
```

## Added to the library (at least two per reel)

- Props: `mannequinSVG(c, d, dup, sc)` (a dress form in a complete look), `miniShopSVG(col, label)` (small shop front).
- Reused: `KAVYA` (cast), `rangeSlider`, `cityMapSVG`, `toastSVG`, `dupattaIcon`, `blouseIcon`, `jewelBoxSVG`.

## Suggested default (for the owner)

-

## Lessons

- Whisper matched well (151 of 188 words).
- `KAVYA` already existed in the cast (another teammate's reel): a second `const KAVYA` would have stopped every reel.
  Grep cast.js and the engine for a name before adding one.
- Found two names defined twice by other teammates (`caseFileSVG`, `streetBG`): the later one silently replaces the
  earlier, which can change an older reel. Flagged to the teammate; not changed here.
