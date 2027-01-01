// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', '*Sunday* ko *teen functions…*', 4],
  ['c2', 'aur mujhe chhutti sirf *ek din* ki!', 7],
  ['c3', 'Gyaarah baje *haldi.* Chaar baje *sagai.* Aath baje *reception.*', 9],
  ['c4', 'Teen jagah, *teen alag look…*', 5],
  ['c5', 'aur beech mein ghar jaane ka *time* bhi nahi.', 9],
  ['c6', 'Aapke saath bhi ek din mein *teen function* hue hain? *Comment* mein batao!', 13],
  ['c7', 'Phir maine ek *app* pe dekha…', 6],
  ['c8', '*Teeno venue* ke paas ek ek *rental shop!*', 8],
  ['c9', 'Haldi ke paas wali shop se *peela.*', 7],
  ['c10', 'Sagai ke paas wali se *gulabi.*', 6],
  ['c11', 'Aur reception ke paas wali se *wine.*', 7],
  ['c12', 'Har baar *shop* mein hi *change* kiya…', 7],
  ['c13', 'aur seedha *function* mein!', 4],
  ['c14', 'Reception mein sab bole, "Tu din bhar kaise itni *fresh* hai?"', 11],
  ['c15', 'Monday ko office mein *Disha* boli,', 6],
  ['c15b', '"Mere paas bhi teen function wale outfits hain… *ek ek baar* pehne hue."', 13],
  ['c16', 'Bas, usne bhi rent ke liye *list* kar diye.', 9],
  ['c17', 'Mummy boli, "Ek din, teen function, aur *zero tension.* Wah!"', 10],
  ['c18', 'Aur wo app? *Anokhi Reet.*', 5],
  ['c19', 'Outfit chahiye ya apna *rent* pe dena hai?', 8],
  ['c20', 'Comment karo *RENT.*', 3],
];

const STARTS = [0, 2.43, 4.37, 8.11, 9.85, 11.68, 14.82, 16.45, 19.15, 20.8, 22.45, 24.37, 26.13, 27.32, 30.51, 32.15, 35.47, 37.51, 41.71, 43.65, 46];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.3, 0.8, 1.21, 1.41],
  [2.43, 2.57, 2.81, 3.15, 3.48, 3.63, 3.82],
  [4.37, 4.77, 5.0, 5.5, 5.81, 6.12, 6.78, 6.94, 7.16],
  [8.11, 8.36, 8.68, 8.94, 9.19],
  [9.85, 9.98, 10.16, 10.34, 10.47, 10.69, 10.83, 11.05, 11.18],
  [11.68, 11.9, 12.07, 12.2, 12.33, 12.5, 12.67, 12.84, 13.23, 13.4, 13.94, 14.22, 14.35],
  [14.82, 15.02, 15.33, 15.48, 15.69, 15.84],
  [16.45, 16.83, 17.22, 17.41, 17.66, 17.85, 18.04, 18.43],
  [19.15, 19.44, 19.59, 19.78, 20.02, 20.26, 20.41],
  [20.8, 21.08, 21.24, 21.46, 21.74, 21.91],
  [22.45, 22.6, 23.12, 23.27, 23.47, 23.73, 23.88],
  [24.37, 24.51, 24.69, 24.91, 25.09, 25.23, 25.54],
  [26.13, 26.26, 26.49, 26.89],
  [27.32, 27.85, 28.06, 28.21, 28.67, 28.85, 29.04, 29.18, 29.41, 29.63, 29.91],
  [30.51, 30.81, 30.94, 31.25, 31.42, 31.64],
  [32.15, 32.38, 32.54, 32.66, 32.81, 33.16, 33.36, 33.67, 34.22, 34.35, 34.48, 34.65, 34.86],
  [35.47, 35.88, 36.07, 36.19, 36.38, 36.5, 36.66, 36.85, 36.97],
  [37.51, 37.78, 38.39, 38.63, 39.07, 39.24, 39.7, 39.91, 40.25, 41.07],
  [41.71, 41.9, 42.09, 42.66, 43.09],
  [43.65, 44.13, 44.72, 44.84, 45.04, 45.25, 45.37, 45.57],
  [46.0, 46.37, 46.56]];
const VOICE_END = 46.85, DURATION = 48.8;
