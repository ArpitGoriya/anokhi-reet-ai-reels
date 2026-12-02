# Reel: Quiz time! Is sawaal ka sahi jawab do

- **Date started:** 2026-12-02
- **Made by:** Dhruvi
- **Status:** video sent

## Brief

- **About:** A TV quiz-show parody (generic set, not any real show). Contestant Meera gets a shaadi-outfit question
  with four options; viewers answer in comments; her "phone a friend" lifeline is Prakashbhai, a rental shop owner now
  on Anokhi Reet. She finds all three function outfits in his shop: answer D (rent). Meera gets 3 looks, Prakashbhai
  gets 3 bookings.
- **For:** Rental shop owners (SHOP) and people who need an outfit (OUTFIT).
- **One message:** Three functions, small budget, no repeats: rent. And shops on Anokhi Reet get found.
- **Voice:** male
- **Characters:** `RAVI` (new, host), `MEERA_Q` (new, 4 looks), `PRAKASH_S` (the cast's Prakashbhai, standing)
- **Length:** about 65 s
- **Music:** none; no sound effects (brand)
- **Special wishes:** quiz set with blue-purple lights, hot seat, A/B/C/D options, timer; two CTAs.

## Teammate changes (override the brand defaults for this reel only)

- No music.

## Script and storyboard (approved: yes, 2026-12-02)

Changes agreed before approval: "90% log galat jawab dete hain" → "ज़्यादातर लोग" (no number claims in our words);
speaker tags rephrased so the voice doesn't read "Host:" aloud; no dramatic sound effect.

| # | Voice line | On screen | Label / title |
|---|---|---|---|
| 1 | Quiz time! … ज़्यादातर लोग गलत जवाब देते हैं। | Quiz set, beams, empty spotlit hot seat | QUIZ TIME! Zyaadatar log GALAT jawab dete hain 😳 |
| 2 | आप भी जवाब सोचिए... सही जवाब end में। | Spotlight finds Meera on the hot seat | Sahi jawab END mein 👀 |
| 3 | Host ने पूछा… आप क्या करेंगी? | Host and Meera; question panel builds | Cousin ki shaadi · 3 function · Budget KAM · Repeat NAHI 🤔 |
| 4 | Option A … Option D | Four answer boxes light up one by one | A 💸 · B 🔁 · C 🙈 · D 👗 |
| 5 | आपका जवाब क्या है? … Comment करो! | Timer, red banner | Aapka jawab? A, B, C ya D? Comment karo 👇 |
| 6 | मीरा confuse... phone a friend! | Meera sweating, hand up | Lifeline: PHONE A FRIEND! 📞 |
| 7 | Phone उठाया प्रकाशभाई ने… वहाँ देखो! | Split: Prakashbhai in his shop / Meera on the phone | Rental dukaan maalik 🏪 · bubble |
| 8 | मीरा ने तुरंत app खोला… मिल गए। | Phone: City ✓ → Occasion ✓ → 3 outfits | Mehendi 💚 · Sangeet ✨ · Shaadi ❤️ · Prakashbhai Rentals |
| 9 | "Final answer: D!" | D locks orange | Final answer: D! 🔒 |
| 10 | Host बोले… आप जीत गईं! | D turns green, confetti | SAHI JAWAB! 🎉 |
| 11 | मीरा को तीन नए look… तीन bookings. | Split: Meera's 3 looks / Prakashbhai "🔔 Booking ×3" | Meera ko 3 LOOK · Prakashbhai ko 3 BOOKING 😎 |
| 12 | Rental दुकान है?… Comment करो OUTFIT. | End card | 🏪 SHOP · 👗 OUTFIT |

## Voice-over

- File: `output/male-quiz-time-take1.mp3` (on the maker's computer; no burst at the end) — approved: no
- Captions timed by hand from pauses + whisper words (whisper missed 26-44 s)

## Feedback rounds

1. "QUIZ TIME!" ran outside the screen box in the first frame → title 84 px, 640 px wide, and the "Zyaadatar log
   GALAT…" pill 28 px, both inside the box.

## Caption

```
Quiz time! 🧠 Is sawaal ka sahi jawab do 👇
Cousin ki shaadi, 3 function, budget kam, repeat nahi… A, B, C ya D?
Sahi jawab reel ke end mein 😉
🏪 Rental dukaan hai? Comment SHOP
👗 Outfit rent pe chahiye? Comment OUTFIT
#QuizTime #LehengaOnRent #ShaadiSeason #RentalShop #AnokhiReet
```

## Added to the library (at least two per reel)

- sets: `quizStageBG` + `quizBeams`
- props: `quizOptionSVG` + `quizOptionState`, `hotSeatSVG`, `confettiSVG` + `confettiFall`
- cast: `RAVI`, `MEERA_Q` (home / mehendi / sangeet / shaadi), `PRAKASH_S`

## Suggested default (for the owner)

- —

## Lessons

- Quiz layouts are crowded: show the four options only when they are the subject; when characters are on screen,
  show just the one option that matters (D) at the top.
- Keep big titles above or below faces; check every title moment with `--at`.
