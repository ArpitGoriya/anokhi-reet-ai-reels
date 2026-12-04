# Reel: Mere lehenge ne kya-kya dilaya

- **Date started:** 2026-12-04
- **Made by:** Dhruvi
- **Status:** video sent

## Brief

- **About:** Mitali rented out her red wedding lehenga, worn once and then locked in the almari. Its bookings paid for
  Mummy's new specs, a month of gym, a weekend trip with friends and her sister Riya's birthday gift, and the lehenga is
  still hers, waiting for the next booking.
- **For:** Women with wedding outfits sitting in the almari.
- **One message:** Your outfit can earn for you, and stays yours. Comment RENT.
- **Voice:** female
- **Characters:** `MITALI` (.home / .gym / .trip, new), `MUMMY_MT` (new), `RIYA_M` (new); trip friends `DIYA_B` and
  `HARESH_BETA`
- **Length:** about 40 s
- **Music:** none
- **Special wishes:** CTA RENT. App name only at the end (as in the Sasural reel).

## Teammate changes (override the brand defaults for this reel only)

- No music.

## Script and storyboard (approved: yes, 2026-12-04)

Changes agreed before approval: every rupee amount and the total were taken out (Never say); the items stay.

| # | Voice line | On screen | Label / title |
|---|---|---|---|
| 1 | मैंने सिर्फ एक लहंगा rent पे दिया था... ये सब दिला दिया। | Mitali and her red lehenga, four "?" items pop up | Ek lehenga… aur usne ye sab DILA diya 😳 |
| 2 | शादी का लहंगा, एक बार पहना, फिर अलमारी में। | Sepia flashback: lehenga under a cover, almari locks | 1 baar pehna · phir almari 🔒 |
| 3 | मैंने सोचा... bookings आने लगीं। | Photo flash, phone (name hidden "? ? ?"): Photo ✓ Rent ✓ Ready | Ek baar try karte hain 🤞 · Photo → Rent → Ready ✅ |
| 4 | पहली booking से: मम्मी का नया चश्मा... | "Booking 1" notification, coin, Mummy gets specs and beams | 👓 Mummy ka chashma ✓ |
| 5 | दूसरी booking से: एक महीने की gym fees. | "Booking 2", Mitali lifting a dumbbell | 💪 1 mahina gym ✓ |
| 6 | तीसरी और चौथी booking से: दोस्तों के साथ weekend trip. | "Booking 3", "Booking 4", hills, three friends | 🏔️ Weekend trip ✓ |
| 7 | पाँचवीं booking से: रिया का birthday gift. | "Booking 5", gift box opens, Riya hops | 🎁 Riya ka gift ✓ |
| 8 | आप अपने outfit की कमाई से क्या करोगे? Comment में बताओ! | Bubbles Trip ✈️ · Shopping 🛍️ · Savings 💰 · Mummy ke liye 💕 | Aap outfit ki kamaai se kya karoge? 👇 |
| 9 | और सबसे अच्छी बात? ... अगली booking के इंतज़ार में। | Almari opens, the lehenga still hangs there | Aur sabse achhi baat? 😏 · Aur lehenga? Abhi bhi MERA hai 😎 · Agli booking ka intezaar ⏳ |
| 10 | Anokhi Reet. अपने outfits rent पे देने हैं? Comment करो RENT. | Name reveal with the app on her phone, RENT typed, follow card with all three | Anokhi Reet ✨ · Apne outfits rent pe dene hain? 👗 · Comment RENT 👇 |

## Voice-over

- File: `output/female-lehenge-ne-kya-dilaya-take1.mp3` (clean ending, no trim): approved: no
- Captions timed by hand from pauses + whisper words

## Feedback rounds

1. "During CTA part the lower half body of the girl is not visible" → Mitali stands full-body in the CTA scene
   (smaller phone in her hand), and the follow card shows Riya, Mitali and Mummy full-body instead of behind a counter.

## Caption

```
Maine sirf ek lehenga rent pe diya tha… aur usne mujhe ye sab dila diya 😳

👓 Mummy ka naya chashma
💪 1 mahina gym
🏔️ Doston ke saath weekend trip
🎁 Chhoti behen ka birthday gift

Aur lehenga? Abhi bhi meri almari mein hai 😎
Apne outfits rent pe dene hain? Comment RENT 👇

#LehengaOnRent #RentYourOutfit #WeddingLehenga #SideIncome #AnokhiReet
```
Pin comment: "Aap apne lehenge ki kamaai se kya karoge? 👇"

## Added to the library (at least two per reel)

- props: `giftBoxSVG`, `hillsBG`, `dumbbellSVG`, `specsSVG`
- cast: `MITALI` (.home / .gym / .trip), `MUMMY_MT`, `RIYA_M`

## Suggested default (for the owner)

- —

## Lessons

- A flashback wrapped in `filter="url(#sepia)"` needs `SEPIA_DEF` in the same svg, or nothing inside it is drawn.
- In CTA and follow-card scenes, use full-body `stand()` characters, not busts (maker's wish).
- Keep a gift box beside the character, not in front of her: the lifting lid crossed her face.
