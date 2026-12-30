// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Didi ki shaadi ki *transition reel* banani thi… aur mere paas *teen outfits nahi* the!', 15],
  ['c2', 'Teen outfits, teen snaps, aur ek *viral reel.* Plan *ready* tha.', 11],
  ['c3', 'Par almari mein? Sirf *ek lehenga.* Woh bhi *pichli shaadi* wala!', 11],
  ['c4', 'Ek reel ke liye *teen naye outfits* khareedna? *Paagal ho?*', 10],
  ['c5', 'Aapne kabhi *shaadi ki reel* banayi hai? Kitne outfits change kiye? *Comment* mein batao!', 14],
  ['c6', 'Phir *ek app* pe teen outfits *rent* kiye.', 8],
  ['c7', '*Peela* sharara, *gulabi* lehenga, *neela* lehenga.', 6],
  ['c8', '*Snap… snap… snap!*', 3],
  ['c9', '*Reel* daali… family group mein sabne *forward* ki. Didi ke *sasural* walon ne bhi!', 14],
  ['c10', 'Didi boli, "Tune *meri shaadi se zyada* apni reel *viral* kar di!"', 12],
  ['c11', 'Aur ghar aake maine apna woh *ek lehenga* bhi *list* kar diya… kisi aur ki *reel* ke liye.', 18],
  ['c12', 'Mummy boli, "Achha hai… ab *tera lehenga* bhi *viral* hoga!"', 10],
  ['c13', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c14', '*Outfit* chahiye ya apna rent pe dena hai? Comment karo *RENT.*', 11],
  ['c15', '*Reel wali dost* ko tag karo!', 6],
];

const STARTS = [0, 5.45, 9.66, 13.84, 17.38, 21.93, 24.71, 27.36, 30.84, 35.47, 39.35, 44.07, 47.37, 49.45, 53.03];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.2, 0.47, 0.63, 0.91, 1.07, 1.67, 1.94, 2.26, 2.75, 2.96, 3.32, 3.6, 3.89, 4.46, 4.82],
  [5.45, 5.72, 6.31, 6.58, 7.04, 7.24, 7.44, 7.84, 8.57, 8.88, 9.24],
  [9.66, 9.88, 10.39, 11.0, 11.49, 11.71, 12.45, 12.6, 12.75, 13.06, 13.31],
  [13.84, 14.05, 14.4, 14.61, 15.07, 15.27, 15.43, 15.83, 16.61, 16.85],
  [17.38, 17.68, 17.92, 18.22, 18.39, 18.69, 18.99, 19.57, 19.86, 20.25, 20.59, 21.0, 21.29, 21.43],
  [21.93, 22.18, 22.36, 22.61, 22.94, 23.2, 23.71, 24.04],
  [24.71, 25.0, 25.55, 25.96, 26.51, 26.76],
  [27.36, 28.53, 29.56],
  [30.84, 31.16, 31.87, 32.2, 32.49, 32.68, 32.92, 33.3, 33.69, 33.96, 34.13, 34.51, 34.84, 35.0],
  [35.47, 35.8, 36.3, 36.62, 36.89, 37.16, 37.32, 37.75, 38.01, 38.28, 38.6, 38.76],
  [39.35, 39.53, 39.71, 39.94, 40.3, 40.6, 40.78, 40.95, 41.31, 41.49, 41.79, 41.96, 42.78, 42.99, 43.12, 43.25, 43.47, 43.6],
  [44.07, 44.48, 45.16, 45.41, 45.87, 46.0, 46.22, 46.49, 46.62, 46.88],
  [47.37, 47.58, 47.78, 48.47, 48.88],
  [49.45, 49.84, 50.18, 50.34, 50.62, 50.9, 51.07, 51.35, 51.89, 52.3, 52.51],
  [53.03, 53.3, 53.57, 53.9, 54.06, 54.28]];
const VOICE_END = 54.81, DURATION = 56.1;
