// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Ghar se *teen sau kilometer* door *PG* mein rehti hoon…', 10],
  ['c2', 'Aur office wali *Shruti* ki *shaadi* ka invite aaya.', 9],
  ['c3', 'Shaadi *parso.*', 2],
  ['c4', 'Almari kholi… *office ke kurte,* do jeans, aur ek plain suit.', 11],
  ['c5', 'Saare *lehenge?* Rajkot mein, *ghar pe.*', 6],
  ['c6', '*Mummy* ko call kiya. Mummy boli, "*Courier* karwa deti hoon."', 10],
  ['c7', 'Courier? *Chaar din.*', 3],
  ['c8', 'Shaadi? *Do din* mein.', 4],
  ['c9', 'Aur *PG ke budget* mein naya lehenga? *Sochna bhi mat.*', 10],
  ['c10', '*Tanvi* boli, "Ek *app* dekh. Yahin *Ahmedabad* mein *rent* pe mil jayega."', 12],
  ['c11', 'City mein *Ahmedabad* daala… aur paas ki dukaan pe ek *teal* lehenga mila.', 13],
  ['c12', 'Agle din *trial…* ekdum *perfect.*', 5],
  ['c13', 'Aap bhi *ghar se door* rehte ho? Function ke kapde *kahan* rehte hain? Comment mein batao!', 16],
  ['c14', 'Shaadi mein Mummy ne *video call* kiya…', 7],
  ['c15', '"Ye *kaunsa* lehenga hai? *Ghar pe toh nahi tha!*"', 9],
  ['c16', 'Maine hans ke bola, "Mummy… ye *Ahmedabad* ka hai."', 9],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Aapko bhi ghar se door *outfit* chahiye? Comment karo *LEHENGA.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 122 of 151 words matched), voice female-pg-take1-tight.mp3.
const STARTS = [0.00, 2.84, 5.23, 6.43, 10.62, 12.54, 16.47, 17.84, 19.11, 22.19, 26.00, 29.96, 32.39, 36.38, 38.42, 40.63, 43.24, 45.39];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.46, 0.58, 0.84, 1.04, 1.64, 1.8, 2.16, 2.28, 2.54],
  [2.68, 3.16, 3.48, 3.7, 3.96, 4.1, 4.36, 4.48, 4.95],
  [5.57, 5.92],
  [6.44, 7.12, 7.72, 7.77, 8.12, 8.8, 8.94, 9.54, 9.62, 9.76, 10.0],
  [10.3, 10.65, 11.41, 12.28, 12.46, 12.84],
  [13.02, 13.78, 13.9, 14.06, 14.65, 14.7, 15.12, 15.58, 15.84, 16.08],
  [16.51, 17.15, 17.2],
  [17.98, 18.24, 18.58, 18.8],
  [19.2, 19.46, 19.84, 19.98, 20.2, 20.36, 20.68, 21.34, 21.64, 21.8],
  [22.22, 22.8, 23.4, 23.52, 23.76, 24.06, 24.36, 24.88, 25.06, 25.28, 25.36, 25.5],
  [26.03, 26.48, 26.6, 27.06, 27.66, 27.78, 28.18, 28.3, 28.42, 28.59, 28.76, 29.02, 29.34],
  [29.68, 30.0, 30.38, 31.08, 31.62],
  [32.42, 32.92, 33.02, 33.16, 33.32, 33.46, 33.7, 34.12, 34.44, 34.58, 34.78, 34.98, 35.22, 35.57, 35.62, 35.94],
  [36.41, 36.96, 37.08, 37.33, 37.46, 37.71, 37.92],
  [38.45, 38.5, 38.98, 39.26, 39.56, 39.78, 39.9, 39.98, 40.2],
  [40.65, 40.7, 41.07, 41.28, 41.5, 42.16, 42.28, 42.78, 42.96],
  [43.06, 43.6, 43.74, 44.1, 44.86],
  [45.08, 45.43, 45.8, 45.94, 46.1, 46.24, 46.52, 47.15, 47.2, 47.64]];
const VOICE_END = 48.1, DURATION = 49.6;
