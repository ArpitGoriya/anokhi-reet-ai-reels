// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Mummy ko laga mujhe *lottery* lagi hai…', 7],
  ['c2', 'Kyunki mera phone roz *zor se* bolta, "*Payment prapt hua!*"', 10],
  ['c3', 'Aur *sach* kya tha… *end tak* dekho.', 7],
  ['c4', '*Subah* chai pe… "Payment *prapt hua.*"', 6],
  ['c5', '*Dopahar* ko… phir "*prapt hua.*"', 5],
  ['c6', '*Raat* ko… phir se "*prapt hua.*"', 6],
  ['c7', 'Mummy ne Papa ko bataya, "Iski koi *lottery* lagi hai… ya kuch *gadbad* kar rahi hai!"', 16],
  ['c8', 'Papa ne *newspaper* neeche kiya. Bhai ne *popcorn* uthaya.', 9],
  ['c9', 'Aapke ghar mein bhi koi har notification pe *jasoos* ban jaata hai? *Comment* mein batao!', 15],
  ['c10', '*Teeno* mere saamne baith gaye. "Sach batao… *paise* kahan se aa rahe hain?"', 13],
  ['c11', 'Maine phone dikhaya… *ek app.*', 5],
  ['c12', 'Mere *ek-ek baar* pehne lehenge… sab *rent* pe. Har booking pe… "*prapt hua.*"', 13],
  ['c13', 'Papa bole, "Lottery nahi… *almari* lagi hai."', 7],
  ['c14', 'Aur Mummy ne apni *almari* kholi… "*Mere phone* se bhi bolna chahiye. *Abhi ke abhi.*"', 15],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c17', 'Aur *Mummy* ko *bhejo.*', 4],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 31 of 153 words matched), voice female-lt-take1-tight.mp3.
const STARTS = [0.00, 2.67, 6.12, 8.30, 10.47, 12.40, 14.26, 18.82, 22.14, 25.80, 29.15, 31.22, 35.90, 38.99, 43.07, 45.14, 48.34];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.68, 0.8, 1.08, 1.42, 1.94, 2.2],
  [2.32, 3.44, 4.17, 5.38, 6.45, 7.32, 7.92, 8.78, 10.47, 11.66],
  [12.41, 13.07, 13.53, 14.61, 15.07, 15.8, 16.43],
  [17.29, 18.02, 18.61, 19.07, 20.2, 21.6],
  [22.67, 23.53, 23.99, 24.59, 26.0],
  [26.73, 27.6, 28.31, 29.16, 29.73, 31.16],
  [31.89, 32.75, 33.21, 33.94, 34.67, 35.85, 36.58, 37.18, 38.3, 38.56, 38.68, 38.73, 38.78, 38.83, 38.88, 38.93],
  [38.98, 39.03, 39.08, 39.13, 39.18, 39.23, 39.28, 39.33, 39.38],
  [39.43, 39.48, 39.53, 39.58, 39.63, 39.68, 39.73, 39.78, 39.83, 39.88, 39.93, 39.98, 40.03, 40.08, 40.13],
  [40.18, 40.23, 40.28, 40.33, 40.38, 40.43, 40.48, 40.53, 40.58, 40.63, 40.68, 40.73, 40.78],
  [40.83, 40.88, 40.93, 40.98, 41.03],
  [41.08, 41.13, 41.18, 41.23, 41.28, 41.33, 41.38, 41.43, 41.48, 41.53, 41.58, 41.63, 41.68],
  [41.73, 41.78, 41.83, 41.88, 41.93, 41.98, 42.03],
  [42.08, 42.13, 42.18, 42.23, 42.28, 42.33, 42.38, 42.43, 42.48, 42.53, 42.58, 42.63, 42.68, 42.73, 42.78],
  [42.83, 43.2, 43.36, 43.99, 44.5],
  [44.88, 45.0, 45.75, 46.24, 46.36, 46.58, 46.84, 47.23, 47.56, 47.78],
  [48.16, 48.46, 48.74, 48.86]];
const VOICE_END = 49.2, DURATION = 50.6;
