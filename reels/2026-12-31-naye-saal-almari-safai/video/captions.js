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
  ['c9', '*Unchaas rupay,* ek outfit ka.', 5],
  ['c10', 'Aur *naye saal se pehle* hi… *pehli booking* aa gayi!', 10],
  ['c11', 'Mummy boli, "Wah! *Almari bhi saaf* hui… aur naye saal ki shuruaat *kamaai* se!"', 14],
  ['c12', '*Naya saal,* nayi almari, *nayi kamaai!*', 6],
  ['c13', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c14', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
];

const STARTS = [0, 4.04, 6.72, 9.78, 15.1, 17.87, 21.65, 25.64, 27.44, 29.41, 32.35, 37.22, 40.14, 42.44];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.26, 0.45, 0.7, 0.89, 1.21, 1.59, 1.78, 2.15, 2.76, 3.17, 3.43],
  [4.04, 4.25, 4.46, 5.35, 5.54, 5.77, 6.05, 6.18],
  [6.72, 7.23, 8.11, 8.32, 8.73, 9.01],
  [9.78, 9.95, 10.33, 10.49, 10.77, 11.2, 11.39, 11.89, 12.45, 13.09, 13.27, 13.81, 13.99, 14.12, 14.35, 14.49, 14.71],
  [15.1, 15.41, 15.99, 16.31, 16.52, 16.68, 16.89, 17.05, 17.26],
  [17.87, 18.21, 18.68, 19.19, 19.39, 19.52, 19.65, 19.84, 20.11, 20.62, 20.92, 21.07],
  [21.65, 22.02, 22.39, 22.64, 22.83, 23.3, 23.61, 23.77, 24.42, 24.71, 24.88],
  [25.64, 25.81, 26.03, 26.2, 26.37, 26.64, 26.81],
  [27.44, 27.86, 28.45, 28.61, 28.98],
  [29.41, 29.59, 29.77, 30.01, 30.18, 30.48, 31.08, 31.32, 31.7, 31.8],
  [32.35, 32.7, 33.1, 33.66, 34.01, 34.16, 34.4, 34.89, 35.09, 35.28, 35.55, 35.74, 36.2, 36.53],
  [37.22, 37.55, 37.96, 38.2, 39.03, 39.32],
  [40.14, 40.35, 40.57, 41.23, 41.79],
  [42.44, 42.7, 43.11, 43.36, 43.52, 43.78, 44.08, 44.62, 45.06, 45.27]];
const VOICE_END = 45.6, DURATION = 47.0;
