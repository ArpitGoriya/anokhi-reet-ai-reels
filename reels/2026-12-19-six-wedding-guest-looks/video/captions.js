// Caption chunks: one per beat (the voice names each look as it appears). Captions are off on screen (noCap): the
// look names already show as titles, like the reference.
const CHUNKS = [
  ['c1', 'Chhah wedding guest looks... aur sab rent par!', 8],
  ['c2', 'Pehla... Sunset Bandhani lehenga.', 4],
  ['c3', 'Aur ise kehte hain... Lemon Chikankari lehenga.', 7],
  ['c4', 'Ye hai... Blush Peplum lehenga set.', 6],
  ['c5', 'Aur ye... Mehendi Green lehenga.', 5],
  ['c6', 'Ise kehte hain... Royal Blue Anarkali set.', 7],
  ['c7', 'Aur ye hai... Ivory Jacket Anarkali.', 6],
  ['c8', 'Aapko kaun sa look pasand aaya? Ek se chhah... comment karo!', 11],
  ['c9', 'Aur link chahiye, toh follow karke comment karo... "LOOK"!', 9],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 48 of 63 words matched), voice female-six-wedding-guest-looks-take1.mp3.
const STARTS = [
  0.00, 3.42, 6.05, 8.60, 11.18, 13.46, 16.06, 18.62, 21.54];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.05, 0.79, 1.21, 1.64, 1.94, 2.5, 2.94],
  [3.5, 4.14, 4.94, 5.44],
  [6.13, 6.18, 6.64, 6.76, 7.03, 7.42, 8.1],
  [8.68, 9.04, 9.6, 10.18, 10.7, 11.02],
  [11.26, 11.6, 12.02, 12.74, 12.94],
  [13.54, 14.0, 14.28, 14.44, 15.02, 15.28, 15.9],
  [16.14, 16.68, 16.92, 17.04, 17.68, 18.09],
  [18.7, 19.02, 19.46, 19.58, 19.7, 20.02, 20.45, 20.5, 20.55, 20.94, 21.42],
  [21.62, 22.14, 22.44, 22.84, 22.96, 23.36, 23.66, 24.12, 24.34]];
const VOICE_END = 24.79, DURATION = 28; // ~3 s on the end card after the voice
