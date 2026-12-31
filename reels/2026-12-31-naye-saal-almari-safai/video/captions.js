// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Naye saal se pehle *Mummy ka hukum* aaya, "*Almari saaf kar!*"', 11],
  ['c2', 'Aur jo nikla… main khud *shock* ho gayi.', 8],
  ['c3', '*Gyaarah outfits!* Sab *ek-ek baar* pehne.', 6],
  ['c4', 'Ye *cousin ki sagai* wala. Ye *college farewell* wala. Ye toh… *yaad hi nahi* kab liya tha!', 17],
  ['c5', 'Mummy boli, "Inko *daan* kar de, ya *bech* de."', 9],
  ['c6', 'Aapki almari mein kitne *"ek baar wale"* outfits hain? *Comment* mein batao!', 12],
  ['c7', 'Maine socha, *daan* bhi nahi, *bechna* bhi nahi… *rent* pe dungi!', 11],
  ['c8', '*Ek app* pe sab *list* kar diye.', 7],
  ['c9', 'Aur *naye saal se pehle* hi… *pehli booking* aa gayi!', 10],
  ['c10', 'Mummy boli, "Wah! *Almari bhi saaf* hui… aur naye saal ki shuruaat *kamaai* se!"', 14],
  ['c11', '*Naya saal,* nayi almari, *nayi kamaai!*', 6],
  ['c12', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c13', '*Aap bhi* apne outfits *Anokhi Reet* pe *rent* ke liye list karo…', 12],
  ['c14', 'Plans *₹49* se shuru!', 5],
  ['c15', 'Comment karo *RENT.*', 3],
];

const STARTS = [0, 3.83, 6.5, 9.18, 14.36, 17.08, 20.28, 24.75, 26.42, 29.02, 33.53, 36.16, 38.05, 40.74, 42.51];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.25, 0.42, 0.64, 0.81, 1.09, 1.43, 1.6, 1.94, 2.51, 2.94, 3.21],
  [3.83, 4.04, 4.25, 5.12, 5.3, 5.53, 5.81, 5.95],
  [6.5, 6.96, 7.75, 7.94, 8.32, 8.58],
  [9.18, 9.33, 9.69, 9.84, 10.1, 10.6, 10.77, 11.23, 11.74, 12.43, 12.58, 13.08, 13.25, 13.38, 13.59, 13.72, 13.94],
  [14.36, 14.71, 15.1, 15.45, 15.68, 15.85, 16.27, 16.38, 16.54],
  [17.08, 17.3, 17.61, 17.78, 18.05, 18.22, 18.4, 18.66, 19.01, 19.49, 19.76, 19.9],
  [20.28, 20.76, 21.25, 21.57, 21.82, 22.4, 22.71, 22.86, 23.6, 23.87, 24.03],
  [24.75, 24.91, 25.12, 25.28, 25.45, 25.71, 25.87],
  [26.42, 26.61, 26.79, 27.04, 27.22, 27.53, 28.03, 28.24, 28.58, 28.67],
  [29.02, 29.41, 29.85, 30.33, 30.65, 30.79, 31.03, 31.56, 31.72, 31.88, 32.1, 32.26, 32.64, 32.91],
  [33.53, 33.84, 34.22, 34.45, 35.29, 35.46],
  [36.16, 36.33, 36.5, 37.1, 37.42],
  [38.05, 38.18, 38.3, 38.52, 38.85, 39.11, 39.28, 39.4, 39.62, 39.74, 39.91, 40.12],
  [40.74, 41.07, 41.41, 41.69, 41.86],
  [42.51, 42.95, 43.17]];
const VOICE_END = 43.5, DURATION = 45.4;
