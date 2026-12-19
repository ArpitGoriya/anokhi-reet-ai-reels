// Caption chunks: [id, Roman Hinglish (what's said), number of script.txt words it covers]. One chunk per beat; the
// reel shows the Devanagari line (DEV in scenes.js) in a dark box at the bottom, not these words (noCap).
const CHUNKS = [
  ['c1', 'Ruko! Aaj unnees December hai!', 5],
  ['c2', 'Shaadi ka season hai... aaj koi bhi bina outfit ke shaadi mein nahi jayega!', 14],
  ['c3', 'Agar aapko shaadi ke liye outfit chahiye, toh comment mein likho... "lehenga"!', 12],
  ['c4', 'Aur agar aapki almirah mein lehenga pada hai, toh likho... "EARN"!', 11],
  ['c5', 'Hum dhoondhenge aapke size, budget aur shehar ka outfit!', 9],
  ['c6', 'Outfit wala aur pehenne wala... perfect match!', 7],
  ['c7', 'Aapka match hum apni app par lagayenge!', 7],
  ['c8', 'Ek ko milega dream lehenga, doosre ko kamaai!', 8],
  ['c9', 'Bas yaad rakhna... follow karke hi comment karna hai!', 9],
  ['c10', 'Isliye pehle follow kar lena!', 5],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 71 of 87 words matched), voice female-aaj-koi-bina-outfit-nahi-take1.mp3.
const STARTS = [
  0.00, 2.39, 6.24, 10.12, 13.32, 16.68, 19.18, 21.18, 24.16, 27.04];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.94, 1.18, 1.62, 2.06],
  [2.47, 2.82, 2.96, 3.26, 3.62, 3.84, 4.24, 4.4, 4.68, 4.94, 5.08, 5.32, 5.44, 5.84],
  [6.32, 6.62, 6.82, 7.14, 7.24, 7.34, 7.68, 8.24, 8.42, 8.76, 8.92, 9.16],
  [10.2, 10.34, 10.54, 10.76, 11.12, 11.24, 11.56, 11.9, 12.3, 12.36, 12.94],
  [13.4, 13.86, 14.36, 14.64, 15.28, 15.64, 15.76, 16.05, 16.27],
  [16.76, 17.24, 17.46, 17.74, 18.06, 18.54, 19.0],
  [19.26, 19.9, 20.18, 20.34, 20.46, 20.68, 20.85],
  [21.26, 21.38, 21.63, 22.17, 22.63, 23.24, 23.7, 23.82],
  [24.24, 24.68, 25.0, 25.12, 25.7, 26.12, 26.22, 26.52, 26.78],
  [27.12, 27.52, 27.92, 28.34, 28.46]];
const VOICE_END = 28.67, DURATION = 32; // ~3.4 s end card after the voice
