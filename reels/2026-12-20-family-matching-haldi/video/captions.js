// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Bhai ki *haldi* mein poori family ne *matching* pehna…', 9],
  ['c2', '*Aath log, aath peele* outfits. Photos mein *ekdam mast.*', 9],
  ['c3', 'Par ab? Aath matching kurte *almari* mein.', 7],
  ['c4', 'Ek ke saath ek pehno toh *ajeeb.*', 7],
  ['c5', 'Akele pehno toh "*haldi wala* kurta."', 6],
  ['c6', 'Papa bole, "Inka *karna kya* hai?"', 6],
  ['c7', 'Mummy boli, "Rakh do, *kabhi kaam* aayenge."', 7],
  ['c8', 'Maine socha… kabhi kaam aayenge? *Kab?*', 6],
  ['c9', 'Phir ek *idea* aaya…', 4],
  ['c10', 'Har family ko haldi ke liye *matching* chahiye hota hai.', 10],
  ['c11', 'Maine aathon ko ek *app* pe *rent* ke liye list kar diya… aur title mein likha, "*Family Haldi Set.*"', 19],
  ['c12', 'Aapke ghar mein bhi kabhi poori family ne *matching* pehna hai? *Comment* mein batao!', 14],
  ['c13', '*Pehli booking?* Ek poori family… *aath log…* haldi ke liye.', 10],
  ['c14', 'Aur unki photo dekh ke Papa bole,', 7],
  ['c15', '"Hamare kurte… *unki family photo* mein. *Wah!*"', 7],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Apne outfits *rent* par dekar kamana hai? Comment karo *RENT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 97 of 143 words matched), voice female-fm-take1-tight.mp3.
const STARTS = [0.00, 3.48, 7.21, 9.65, 11.46, 13.50, 15.32, 17.79, 20.63, 22.06, 24.47, 30.03, 33.76, 37.93, 39.98, 43.12, 45.18];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.62, 0.84, 1.12, 1.38, 1.88, 2.3, 2.44, 2.92],
  [3.16, 3.48, 4.18, 4.64, 4.92, 5.38, 6.0, 6.12, 6.47],
  [7.21, 7.26, 7.31, 7.87, 8.39, 8.73, 9.06],
  [9.65, 9.7, 9.75, 10.14, 10.33, 10.62, 10.8],
  [11.46, 11.84, 12.13, 12.32, 12.66, 12.86],
  [13.16, 13.5, 13.9, 14.3, 14.7, 14.88],
  [15.32, 16.23, 17.13, 17.79, 18.46, 18.81, 18.86],
  [18.91, 19.21, 19.33, 19.43, 19.53, 19.7],
  [20.63, 20.68, 21.0, 21.36],
  [21.78, 21.96, 22.6, 22.72, 22.95, 23.08, 23.24, 23.57, 23.8, 24.0],
  [24.16, 24.8, 25.18, 25.3, 25.46, 25.66, 25.82, 26.4, 26.52, 26.67, 26.86, 26.96, 27.2, 27.58, 27.92, 28.1, 28.52, 29.02, 29.42],
  [29.7, 30.03, 30.46, 30.66, 30.76, 30.88, 31.32, 31.68, 31.82, 32.16, 32.38, 32.73, 33.04, 33.18],
  [33.76, 34.14, 34.86, 35.1, 35.6, 36.31, 36.36, 36.98, 37.38, 37.56],
  [37.96, 38.22, 38.46, 38.82, 39.0, 39.08, 39.38],
  [39.97, 40.48, 41.11, 41.42, 41.8, 42.04, 42.44],
  [43.12, 43.17, 43.22, 44.03, 44.5],
  [44.88, 45.44, 45.88, 46.1, 46.26, 46.48, 46.88, 47.25, 47.56, 47.76]];
const VOICE_END = 48.3, DURATION = 49.7;
