// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Dialogue reel: who says each chunk is in scenes.js (SPK). STARTS were set by hand from the joined dialogue track.
const CHUNKS = [
  ['c1', 'Ruko ruko ruko!', 3],
  ['c2', 'Ye lehenga pehen ke *jaogi?*', 5],
  ['c3', 'Ye tumne *Pinky ki shaadi* mein bhi pehna tha!', 9],
  ['c4', '*Mausi* ne photo bhi daali thi...', 6],
  ['c5', 'sab *pehchaan* lenge.', 3],
  ['c6', 'Kuch *naya* pehen ke aao!', 5],
  ['c7', '*Naya?* Pakka?', 2],
  ['c8', 'Baad mein *mat bolna...*', 4],
  ['c9', 'Haan haan, *jaao na!*', 4],
  ['c10', 'Arre... maine ye kya bol diya...', 6],
  ['c11', 'is mahine ki *EMI gayi!*', 5],
  ['c12', '*B... b... bill* kitna aaya?', 5],
  ['c13', 'Rent pe liya hai... *Anokhi Reet* se!', 7],
  ['c14', 'Ghar ke paas ki shop se, *try karke.*', 8],
  ['c15', '*Bhagwan ka shukar hai!*', 4],
  ['c16', 'Aur ye *purana* wala?', 4],
  ['c17', 'Wo maine Anokhi Reet pe *list* kar diya.', 8],
  ['c18', 'Ab koi aur pehnegi...', 4],
  ['c19', 'aur uska *kiraya mujhe* milega!', 5],
  ['c20', 'Matlab... shaadi mein jaake bhi *paise kamaogi?!*', 7],
  ['c21', 'Ruko... meri *sherwani* bhi list karo!', 6],
  ['c22', 'Har shaadi *naya look...*', 4],
  ['c23', '*Rent. Earn. Repeat.*', 3],
  ['c24', '*Anokhi Reet!*', 2],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper; chunks [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24] set by hand from the voice's pauses), voice dialog-pichli-shaadi-take1.mp3.
const STARTS = [
  0.35, 1.50, 3.17, 5.12, 6.77, 7.97, 10.29, 11.42, 13.52, 15.52, 17.82, 20.97, 22.87, 25.02, 27.73, 29.72,
  31.27, 33.52, 34.82, 37.21, 39.44, 41.92, 43.91, 45.88];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.43, 0.73, 1.03],
  [1.58, 1.76, 2.2, 2.43, 2.61],
  [3.25, 3.4, 3.67, 3.95, 4.1, 4.33, 4.52, 4.67, 4.9],
  [5.2, 5.77, 5.91, 6.18, 6.33, 6.55],
  [6.85, 7.06, 7.45],
  [8.05, 8.63, 8.83, 9.04, 9.2],
  [10.37, 10.63],
  [11.5, 11.81, 12.13, 12.38],
  [13.6, 13.78, 13.97, 14.15],
  [15.6, 15.79, 16.06, 16.21, 16.86, 17.05],
  [17.9, 18.08, 18.4, 18.58, 18.8],
  [21.05, 21.18, 21.31, 21.59, 21.92],
  [22.95, 23.23, 23.4, 23.68, 23.86, 24.5, 24.77],
  [25.1, 25.31, 25.51, 25.78, 25.98, 26.31, 26.51, 26.78],
  [27.81, 28.13, 28.31, 28.63],
  [29.8, 29.95, 30.11, 30.44],
  [31.35, 31.53, 31.85, 32.23, 32.5, 32.68, 32.95, 33.12],
  [33.6, 34.06, 34.26, 34.41],
  [34.9, 35.08, 35.36, 35.75, 36.03],
  [37.29, 37.53, 37.77, 37.96, 38.2, 38.35, 38.59],
  [39.52, 39.77, 40.03, 40.42, 40.58, 40.83],
  [42.0, 42.29, 42.73, 43.1],
  [43.99, 44.29, 44.93],
  [45.96, 46.26]];
const VOICE_END = 46.63, DURATION = 51.0; // DURATION held ~4 s after the voice for the end card (re-set after re-timing)
