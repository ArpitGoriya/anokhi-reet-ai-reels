// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Bete ka *pehla birthday…* sab *baby* ko dekhenge.', 8],
  ['c2', 'Par photos mein *Mummy* bhi toh hai na?', 8],
  ['c3', 'Delivery ke baad *purane kapde* fit nahi aate.', 8],
  ['c4', '*Shopping* ka time? Baby *ek minute* nahi chhodta.', 8],
  ['c5', 'Aur ek function ke liye *naya outfit?* *Budget* bhi nahi.', 10],
  ['c6', '*Amit* bola, "Ek *app* pe dekh,', 6],
  ['c7', 'aaram se ek outfit *rent* pe le le."', 8],
  ['c8', 'Baby *so raha* tha…', 4],
  ['c9', 'maine phone pe ek *comfortable anarkali* dhoondha.', 7],
  ['c10', '*Ek ghante* ke liye trial… Amit ne *baby sambhala.*', 9],
  ['c11', 'Aap bhi *new mom* ho? Pehle function mein *kya pehna* tha?', 11],
  ['c12', '*Comment* mein batao!', 3],
  ['c13', 'Party mein sab *rishtedaar* bole,', 5],
  ['c14', '"Mummy toh baby se *zyada glow* kar rahi hai!"', 9],
  ['c15', 'Aur photos? Har ek mein *main bhi* muskura rahi thi.', 10],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Aapko bhi function ke liye *outfit* chahiye? Comment karo *OUTFIT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 99 of 129 words matched), voice female-bb-take1-tight.mp3.
const STARTS = [0.00, 3.05, 5.11, 7.66, 10.71, 14.29, 16.09, 18.11, 19.21, 21.53, 24.02, 26.87, 27.79, 29.81, 32.34, 35.44, 37.54];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.46, 0.64, 1.02, 1.4, 1.71, 2.24, 2.38],
  [3.09, 3.14, 3.62, 3.78, 4.08, 4.2, 4.32, 4.44],
  [4.62, 5.56, 5.74, 5.94, 6.34, 6.46, 6.69, 6.96],
  [7.24, 8.05, 8.23, 8.76, 9.12, 9.48, 9.82, 9.94],
  [10.38, 11.06, 11.46, 11.82, 11.96, 12.12, 12.3, 13.03, 13.38, 13.54],
  [14.02, 14.56, 14.82, 15.22, 15.52, 15.66],
  [15.9, 16.46, 16.62, 16.7, 17.0, 17.28, 17.4, 17.52],
  [17.94, 18.36, 18.54, 18.78],
  [19.24, 19.29, 20.53, 21.26, 21.57, 21.62, 21.67],
  [21.88, 21.93, 21.98, 22.08, 22.2, 22.56, 23.02, 23.12, 23.34],
  [23.74, 24.06, 24.38, 24.52, 24.74, 24.94, 25.26, 25.8, 25.92, 26.12, 26.4],
  [26.52, 27.27, 27.48],
  [27.79, 28.34, 28.58, 28.8, 29.26],
  [29.79, 30.24, 30.42, 30.72, 30.88, 31.26, 31.44, 31.62, 31.76],
  [32.17, 32.52, 33.04, 33.48, 33.74, 33.86, 34.05, 34.19, 34.58, 34.76],
  [35.25, 35.58, 35.7, 36.0, 36.7],
  [37.33, 37.84, 37.96, 38.26, 38.4, 38.52, 38.76, 39.42, 39.47, 39.9]];
const VOICE_END = 40.5, DURATION = 42.0;
