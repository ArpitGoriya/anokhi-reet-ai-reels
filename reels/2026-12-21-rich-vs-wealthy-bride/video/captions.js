// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Do mahine mein meri *shaadi* hai.', 6],
  ['c2', 'Meri *bhi.*', 2],
  ['c3', 'Main toh saare payments *cash* aur *UPI* se kar rahi hoon. No hassle vibes.', 14],
  ['c4', 'But main saare payments *credit card* se kar rahi hoon.', 10],
  ['c5', '*Reward points* se honeymoon ki *flights* aur *stay*… 100% *free* mil sakta hai.', 14],
  ['c6', 'Maine *5 heavy gold sets* banwaye hain. Poora main character energy, you know.', 13],
  ['c7', 'Main sirf *2 sets* lungi. Baaki *gold bars* mein invest karungi.', 11],
  ['c8', '*25% making charges* bachenge.', 5],
  ['c9', 'Maine saare vendors ko *advance payment* kar diya.', 8],
  ['c10', 'Same. Par *insurance* leke. Sirf *0.5%* mein.', 10],
  ['c11', 'Last mein koi *cancellation* ya *theft* hua, toh *company bharegi.*', 10],
  ['c12', 'Maine banquet *alag* book kiya, catering *alag* book kiya. Custom aesthetic, you know.', 13],
  ['c13', 'Wow. Aur faltu ka *18% GST* bhi diya.', 9],
  ['c14', 'Same venue se *package* leti na, toh *5% GST* lagta.', 11],
  ['c15', 'Aur maine toh har function ke liye *naye designer outfits* khareed liye.', 12],
  ['c15b', '*Ek baar* pehenne ke liye.', 5],
  ['c16', 'Main toh *Anokhi Reet* se apni shaadi ke outfits *rent* karungi.', 11],
  ['c17', 'Tune itna sab *kaise bacha* liya?', 6],
  ['c18', '*Mindset, darling.*', 2],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 100 of 172 words matched), voice female-rw-take1-tight.mp3.
const STARTS = [0.00, 2.37, 3.35, 7.04, 9.54, 13.40, 17.23, 20.26, 22.28, 24.59, 28.07, 31.04, 34.66, 38.36, 41.41, 44.40, 45.52, 48.77, 50.59];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.05, 0.66, 0.95, 1.32, 1.68],
  [1.98, 2.69],
  [2.98, 3.3, 3.76, 3.88, 5.76, 7.04, 7.87, 8.76, 8.86, 8.98, 9.04, 9.11, 9.16, 9.54],
  [9.59, 9.64, 9.69, 9.88, 10.0, 10.11, 10.18, 10.3, 10.35, 10.4],
  [10.45, 10.5, 10.55, 10.6, 10.68, 10.8, 11.18, 11.34, 11.59, 11.75, 12.13, 12.38, 12.59, 12.84],
  [13.04, 13.4, 13.88, 14.36, 14.66, 14.86, 14.98, 15.16, 15.28, 15.54, 16.03, 16.39, 16.6],
  [16.86, 17.23, 17.58, 17.76, 18.04, 18.36, 18.86, 19.14, 19.3, 19.42, 19.7],
  [20.26, 20.65, 20.97, 21.26, 21.58],
  [21.9, 22.28, 22.92, 23.3, 23.36, 23.68, 23.96, 24.06],
  [24.58, 25.04, 25.18, 25.3, 25.64, 26.03, 26.37, 26.71, 26.99, 27.43],
  [27.72, 28.3, 28.46, 28.58, 28.96, 29.28, 29.58, 29.8, 30.02, 30.14],
  [30.55, 31.05, 31.62, 31.94, 32.08, 32.34, 32.8, 33.02, 33.2, 33.46, 33.96, 34.34, 34.56],
  [34.68, 35.46, 36.06, 36.48, 36.6, 36.86, 37.2, 37.64, 37.82],
  [38.02, 38.62, 38.86, 39.0, 39.12, 39.39, 39.56, 39.73, 40.0, 40.42, 40.54],
  [40.89, 41.08, 41.76, 41.95, 42.14, 42.42, 42.6, 42.66, 43.02, 43.34, 43.7, 43.88],
  [44.4, 44.45, 44.7, 44.88, 45.02],
  [45.52, 45.57, 45.9, 46.44, 46.68, 46.78, 46.98, 47.3, 47.4, 47.7, 48.0],
  [48.46, 48.77, 49.1, 49.34, 49.5, 49.76],
  [50.2, 50.98]];
const VOICE_END = 51.7, DURATION = 56.0;
