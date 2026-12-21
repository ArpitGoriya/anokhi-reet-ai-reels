// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Cousin ki shaadi… aur ghar mein *jung* shuru.', 8],
  ['c2', 'Mummy: "*Heavy* pehen, shaadi hai!" Main: "*Light* pehnungi, trend hai!"', 10],
  ['c3', 'Aapke ghar mein bhi har function se pehle ye *jung* hoti hai na?', 13],
  ['c4', 'Mummy ne *bhaari laal* lehenga dikhaya. Maine *pastel* Indo-western.', 9],
  ['c5', 'Mummy: "Ye kya *nightie* jaisa hai?" Main: "Ye kya *parde* jaisa hai?"', 12],
  ['c6', 'Dono khareedo? *Budget nahi.* Ek pe sehmat? *Kabhi nahi.*', 9],
  ['c7', 'Phir maine *ek app* khola… aur Mummy ko *paas* bithaya.', 10],
  ['c8', '"Mummy, tum *apni pasand* dhoondho, main *apni.*"', 7],
  ['c9', 'Aur *rent* pe ek *peach lehenga* mila… *halka* bhi, *traditional* bhi. *Dono ki pasand.*', 14],
  ['c10', 'Aapke ghar mein *kiski chalti* hai: aapki ya Mummy ki? *Comment* mein batao!', 13],
  ['c11', 'Shaadi mein sab bole, "Kitna sundar *balance* hai!"', 8],
  ['c12', 'Mummy ne gaurav se bola, "*Maine* choose kiya tha."', 9],
  ['c13', 'Main kuch nahi boli… bas *muskurayi.*', 6],
  ['c14', 'Aur ghar aake Mummy ne apne *teen heavy* lehenge nikaale…', 10],
  ['c15', '"Ye bhi *daal de* app pe. Kisi aur ki *Mummy* ko pasand aayenge."', 13],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Outfit chahiye ya apna *rent* pe dena hai? Comment karo *RENT.*', 11],
  ['c18', 'Aur *Mummy* ko *bhejo.*', 4],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 157 of 171 words matched), voice female-mp-take1-tight.mp3.
const STARTS = [0.00, 3.04, 6.87, 9.82, 13.78, 17.33, 20.58, 23.66, 25.98, 30.69, 34.23, 37.07, 39.62, 41.54, 44.69, 47.47, 49.26, 52.42];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.25, 0.7, 0.76, 1.22, 1.57, 1.9, 2.1, 2.44],
  [2.86, 3.38, 3.7, 3.94, 4.42, 4.58, 5.24, 5.6, 6.02, 6.46],
  [6.87, 7.46, 7.64, 7.82, 7.87, 8.06, 8.4, 8.54, 8.74, 8.94, 9.06, 9.42, 9.66],
  [9.89, 10.32, 10.48, 10.9, 11.18, 11.46, 11.86, 12.4, 12.8],
  [13.42, 14.08, 14.4, 14.6, 14.9, 15.16, 15.5, 15.82, 16.2, 16.36, 16.64, 16.94],
  [17.32, 17.66, 18.0, 18.39, 19.01, 19.06, 19.11, 19.87, 19.92],
  [20.74, 21.0, 21.28, 21.44, 21.64, 22.23, 22.28, 22.62, 22.74, 23.0],
  [23.62, 23.94, 24.24, 24.36, 24.76, 25.24, 25.38],
  [25.62, 26.12, 26.4, 26.58, 26.86, 27.22, 27.58, 27.76, 28.42, 28.84, 29.18, 29.62, 29.94, 30.08],
  [30.38, 30.98, 31.12, 31.24, 31.46, 31.7, 32.06, 32.54, 32.64, 32.9, 33.29, 33.34, 33.68],
  [33.92, 34.58, 34.8, 35.04, 35.28, 35.88, 36.28, 36.68],
  [37.07, 37.38, 37.5, 37.8, 37.96, 38.18, 38.72, 38.92, 39.12],
  [39.32, 39.88, 40.08, 40.32, 40.72, 40.92],
  [41.38, 41.82, 42.08, 42.34, 42.68, 42.78, 43.0, 43.38, 43.7, 44.02],
  [44.36, 44.9, 45.02, 45.2, 45.32, 45.48, 45.85, 45.9, 46.22, 46.32, 46.54, 46.66, 46.85],
  [47.16, 47.47, 47.52, 48.02, 48.72],
  [49.2, 49.58, 49.84, 50.14, 50.36, 50.58, 50.68, 50.9, 51.27, 51.32, 51.8],
  [52.42, 52.47, 52.78, 52.9]];
const VOICE_END = 53.2, DURATION = 54.6;
