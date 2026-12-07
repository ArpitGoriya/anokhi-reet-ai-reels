// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Sabne apna *Spotify Wrapped* dekh liya…', 6],
  ['c2', 'ab dekho mere *LEHENGE* ka Wrapped!', 6],
  ['c3', 'Ye lehenga maine *sirf ek baar* pehna tha.', 8],
  ['c4', 'Phir *rent* pe daal diya.', 5],
  ['c5', 'Toh is saal mere lehenge ne *kya kiya*?', 8],
  ['c6', '*Total bookings*: saat.', 3],
  ['c7', 'Sabse zyada kahan gaya?', 4],
  ['c8', '*Sangeet* mein.', 2],
  ['c9', 'Sabse lambi booking:', 3],
  ['c10', '*teen din*, poori shaadi ke liye.', 6],
  ['c11', '*Compliments*?', 1],
  ['c12', '*Ginna hi chhod* diya.', 4],
  ['c13', 'Aur *kamaai*?', 2],
  ['c14', 'Lehenge ka *paisa wasool*…', 4],
  ['c15', 'aur upar se *bonus*!', 4],
  ['c16', 'Aur maine kitni baar pehna?', 5],
  ['c17', 'Bas *ek baar*.', 3],
  ['c18', 'Aapki *almari* ka Wrapped kya kehta hai?', 7],
  ['c19', '*Comment* mein batao!', 3],
  ['c20', 'Agle saal mera lehenga *aur shaadiyan* dekhega.', 7],
  ['c21', 'Apne outfits bhi *rent* pe dene hain?', 7],
  ['c22', 'Comment karo *RENT*.', 3],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 81 of 101 words matched), voice female-wrapped-take1.mp3.
const STARTS = [0.27, 2.67, 4.78, 7.23, 8.60, 10.58, 12.23, 13.46, 14.38, 15.82, 17.93, 18.74, 20.10, 21.07, 22.76, 24.15, 25.58, 26.57, 28.45, 29.47, 32.46, 33.96];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.87, 1.17, 1.61, 1.93, 2.15],
  [2.67, 3.0, 3.45, 3.73, 4.35, 4.51],
  [4.78, 5.16, 5.56, 5.78, 5.94, 6.34, 6.54, 6.8],
  [7.23, 7.28, 7.6, 7.7, 7.88],
  [8.6, 8.65, 9.1, 9.3, 9.5, 9.86, 9.98, 10.14],
  [10.58, 11.18, 11.99],
  [12.23, 12.54, 13.06, 13.31],
  [13.46, 14.05],
  [14.38, 14.88, 15.24],
  [15.82, 16.12, 16.6, 16.72, 17.05, 17.26],
  [17.93],
  [18.74, 19.13, 19.33, 19.66],
  [20.1, 20.64],
  [21.07, 21.83, 21.95, 22.25],
  [22.76, 23.04, 23.4, 23.6],
  [24.15, 24.67, 25.05, 25.25, 25.41],
  [25.58, 26.0, 26.16],
  [26.57, 27.19, 27.53, 27.63, 27.91, 28.07, 28.29],
  [28.45, 28.73, 28.85],
  [29.47, 30.01, 30.31, 30.71, 31.01, 31.39, 31.73],
  [32.46, 32.88, 33.3, 33.35, 33.52, 33.62, 33.74],
  [33.96, 34.01, 34.54]];
const VOICE_END = 34.97, DURATION = 36.55;
