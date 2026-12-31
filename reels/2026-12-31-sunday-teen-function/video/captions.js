// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Sunday* ko *teen functions…*', 4],
  ['c2', 'aur mujhe chhutti sirf *ek din* ki!', 7],
  ['c3', 'Gyaarah baje *haldi.* Chaar baje *sagai.* Aath baje *reception.*', 9],
  ['c4', 'Teen jagah, *teen alag look…*', 5],
  ['c5', 'aur beech mein ghar jaane ka *time* bhi nahi.', 9],
  ['c6', 'Aapke saath bhi ek din mein *teen function* hue hain? *Comment* mein batao!', 13],
  ['c7', 'Maine ek *app* pe teen outfits *rent* kiye.', 8],
  ['c8', '*Peela, gulabi,* aur *wine.*', 4],
  ['c9', 'Aur plan? *Car* hi mera *dressing room!*', 7],
  ['c10', 'Haldi… car mein *change…* sagai… car mein *change…* reception!', 9],
  ['c11', 'Reception mein sab bole, "Tu din bhar kaise itni *fresh* hai?"', 11],
  ['c12', 'Monday ko office mein *Disha* boli,', 6],
  ['c12b', '"Mere paas bhi teen function wale outfits hain… *ek ek baar* pehne hue."', 13],
  ['c13', 'Bas, usne bhi rent ke liye *list* kar diye.', 9],
  ['c14', 'Mummy boli, "Ek din, teen function, aur *zero tension.* Wah!"', 10],
  ['c15', 'Aur wo app? *Anokhi Reet.*', 5],
  ['c16', 'Outfit chahiye ya apna *rent* pe dena hai?', 8],
  ['c17', 'Comment karo *RENT.*', 3],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 117 of 140 words matched), voice female-tf-take1-tight.mp3.
const STARTS = [0, 2.17, 4.19, 8.11, 9.84, 11.89, 14.97, 17.32, 19.26, 21.53, 25.36, 28.57, 30.23, 33.53, 35.78, 39.96, 41.73, 43.91];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.58, 0.79, 1.26],
  [2.17, 2.22, 2.55, 2.86, 3.13, 3.45, 3.66],
  [4.19, 4.51, 5.01, 5.35, 5.7, 6.11, 6.46, 6.97, 7.22],
  [8.11, 8.67, 8.92, 9.28, 9.44],
  [9.84, 10.16, 10.37, 10.47, 10.69, 10.93, 11.06, 11.23, 11.32],
  [11.89, 11.94, 12.35, 12.49, 12.65, 12.75, 12.88, 13.08, 13.38, 13.51, 13.67, 14.03, 14.42],
  [14.97, 15.35, 15.47, 15.72, 15.9, 16.26, 16.62, 16.74],
  [17.32, 17.95, 18.6, 18.68],
  [19.26, 19.31, 20.11, 20.16, 20.51, 20.71, 21.06],
  [21.53, 22.23, 22.28, 22.53, 23.08, 23.73, 23.78, 24.04, 24.51],
  [25.36, 25.98, 26.13, 26.36, 26.47, 26.85, 26.9, 27.27, 27.54, 27.8, 28.12],
  [28.57, 28.8, 29.03, 29.26, 29.49, 29.72],
  [30.23, 30.6, 30.8, 30.95, 31.15, 31.45, 31.65, 31.95, 32.34, 32.5, 32.62, 32.82, 33.08],
  [33.53, 34.13, 34.42, 34.52, 34.75, 34.87, 35.01, 35.18, 35.32],
  [35.78, 36.41, 36.63, 36.97, 37.56, 37.84, 38.16, 38.49, 38.88, 39.38],
  [39.96, 40.16, 40.27, 40.78, 41.15],
  [41.73, 42.35, 42.66, 42.83, 43.09, 43.3, 43.39, 43.58],
  [43.91, 44.26, 44.48]];
const VOICE_END = 45.0, DURATION = 47.0;
