// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Ek hi din *do shaadiyan…* aur ghar mein sirf *ek achha lehenga.*', 12],
  ['c2', 'Aur phir jo hua… apni *behen* ko *tag* karoge.', 9],
  ['c3', 'Meri friend ki shaadi, aur *Ritu* ki friend ki shaadi… *same din.*', 12],
  ['c4', 'Aur dono ko chahiye tha… *Mummy wala laal lehenga.*', 9],
  ['c5', '"*Mera hai!*" "Maine *pehle* bola tha!"', 6],
  ['c6', 'Mummy beech mein, "*Bas karo dono!*"', 6],
  ['c7', 'Aakhir mein lehenga *mujhe* mila. Main *jeet* gayi.', 8],
  ['c8', 'Ritu *chup chaap* apne kamre mein chali gayi.', 7],
  ['c9', 'Aur maine socha… *bechari.*', 4],
  ['c10', 'Aapki behen ke saath kapdon pe kitni *ladai* hoti hai? *Comment* mein batao!', 13],
  ['c11', '*Agle din* shaadi se pehle Ritu kamre se nikli…', 9],
  ['c12', 'Ek *peach-gold designer* lehenge mein.', 5],
  ['c13', 'Main dekhti reh gayi. "Ye *kahan se* laayi?!"', 8],
  ['c14', 'Ritu boli, "Ek *app* se *rent* kiya, didi. Lehenga tu rakh… main *har shaadi* mein *naya* pehnungi."', 17],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Aapko bhi har shaadi mein *naya lehenga* chahiye? Comment karo *LEHENGA.*', 11],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 133 of 141 words matched), voice female-db-take1-tight.mp3.
const STARTS = [0.00, 4.16, 6.92, 10.20, 13.30, 15.30, 17.96, 20.44, 22.40, 24.30, 27.70, 30.36, 32.92, 35.26, 40.50, 42.66];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.5, 0.64, 1.02, 1.14, 1.68, 2.04, 2.36, 2.62, 2.94, 3.36, 3.66],
  [4.02, 4.58, 4.82, 5.06, 5.38, 5.76, 6.04, 6.18, 6.38],
  [6.99, 7.48, 7.76, 7.84, 8.4, 8.5, 8.7, 8.84, 9.08, 9.16, 9.44, 9.86],
  [10.08, 10.62, 11.0, 11.14, 11.52, 11.64, 12.1, 12.62, 12.72],
  [13.12, 13.88, 14.34, 14.56, 14.78, 14.98],
  [15.2, 16.0, 16.26, 16.72, 17.1, 17.42],
  [18.17, 18.22, 18.6, 18.9, 19.28, 19.7, 19.94, 20.08],
  [20.5, 20.9, 21.36, 21.56, 21.82, 21.9, 22.14],
  [22.6, 22.65, 23.0, 23.3],
  [24.45, 24.96, 25.16, 25.32, 25.48, 25.72, 25.84, 26.16, 26.42, 26.66, 26.92, 27.2, 27.3],
  [27.54, 27.89, 28.38, 28.78, 28.96, 29.24, 29.56, 29.86, 30.0],
  [30.58, 30.63, 31.53, 32.38, 32.72],
  [33.16, 33.21, 33.74, 33.94, 34.08, 34.2, 34.66, 34.96],
  [35.34, 35.8, 36.08, 36.48, 36.78, 36.94, 37.12, 37.3, 37.54, 37.66, 38.08, 38.5, 38.98, 39.18, 39.46, 39.66, 39.96],
  [40.64, 40.69, 41.08, 41.36, 42.16],
  [42.52, 43.14, 43.26, 43.42, 43.66, 43.82, 44.02, 44.26, 44.8, 44.85, 45.32]];
const VOICE_END = 46.0, DURATION = 47.4;
