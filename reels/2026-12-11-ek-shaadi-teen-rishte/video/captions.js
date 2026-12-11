// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Cousin ki shaadi *attend* ki…', 5],
  ['c2', 'aur agle din *teen rishte* aa gaye.', 7],
  ['c3', 'Aur Mummy ne jo *poocha*, wo sunke aap *hans* padoge.', 10],
  ['c4', 'Shaadi ke liye *budget* nahi tha,', 6],
  ['c5', 'toh maine *ek app* pe ek *peela lehenga* rent kiya.', 10],
  ['c6', 'Shaadi mein sab *dekhte* reh gaye.', 6],
  ['c7', 'Agle din subah… Mummy ka *phone* baja.', 7],
  ['c8', '"Wo *peele lehenge* wali aapki beti hai?', 7],
  ['c9', 'Hamare *bete* ke liye…"', 4],
  ['c10', 'Phir *doosra* phone. Phir *teesra.*', 5],
  ['c11', 'Mummy itni *khush*…', 3],
  ['c12', 'jaise maine koi *award* jeet liya ho.', 7],
  ['c13', 'Aapke saath bhi kisi shaadi ke baad *aisa* hua hai?', 10],
  ['c14', '*Comment* mein batao!', 3],
  ['c15', 'Phir Mummy ne poocha, "Ye lehenga *kitne* ka tha?"', 9],
  ['c16', 'Maine bola, "Mummy… *rent* pe tha."', 6],
  ['c17', 'Mummy ne *ek second* socha…', 5],
  ['c18', '"Agli shaadi mein bhi *rent* karna.', 6],
  ['c19', 'Mujhe *chautha rishta* chahiye."', 4],
  ['c20', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c21', 'Aapko bhi aisa *lehenga* chahiye?', 5],
  ['c22', 'Comment karo *LEHENGA.*', 3],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 105 of 133 words matched), voice female-tr-take1-clean.mp3.
const STARTS = [0.00, 1.68, 3.69, 6.40, 8.05, 10.84, 12.63, 14.71, 16.82, 18.51, 20.79, 22.20, 24.03, 26.03, 26.83, 29.97, 32.06, 33.53, 34.79, 36.27, 37.98, 39.55];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.05, 0.39, 0.65, 0.97],
  [1.68, 2.02, 2.5, 2.64, 2.76, 3.24, 3.4],
  [3.69, 4.0, 4.05, 4.45, 4.57, 4.85, 5.21, 5.67, 5.77, 6.01],
  [6.4, 7.21, 7.34, 7.42, 7.71, 7.9],
  [8.05, 8.36, 8.79, 9.09, 9.39, 9.55, 9.71, 9.83, 10.17, 10.45],
  [10.84, 11.52, 11.78, 12.02, 12.26, 12.38],
  [12.63, 12.68, 12.98, 13.24, 13.64, 13.98, 14.14],
  [14.71, 14.76, 15.35, 15.63, 15.89, 16.31, 16.53],
  [16.82, 17.42, 17.64, 17.74],
  [18.51, 18.86, 19.69, 19.91, 20.25],
  [20.79, 21.43, 21.95],
  [22.2, 22.6, 22.78, 22.9, 23.38, 23.6, 23.8],
  [24.03, 24.35, 24.76, 24.86, 25.05, 25.26, 25.38, 25.48, 25.65, 25.88],
  [26.03, 26.46, 26.68],
  [26.83, 27.19, 27.51, 27.69, 27.97, 28.36, 28.82, 29.4, 29.6],
  [29.97, 30.02, 30.41, 30.89, 31.39, 31.51],
  [32.06, 32.42, 32.81, 33.07, 33.37],
  [33.53, 34.06, 34.29, 34.37, 34.45, 34.64],
  [34.79, 35.23, 35.87, 36.07],
  [36.27, 36.32, 36.37, 36.68, 37.12],
  [37.98, 38.43, 38.55, 38.71, 38.94],
  [39.55, 39.95, 40.4]];
const VOICE_END = 40.55, DURATION = 42.07;
