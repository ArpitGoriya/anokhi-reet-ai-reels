// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Har saal do baar Mummy ka ek *ritual* hota hai… Saare lehenge aur sarees nikaalo, aur *dhoop dikhao!*', 18],
  ['c2', 'Subah *saat baje* alarm. "*Uth!* Aaj dhoop achhi hai!"', 9],
  ['c3', '*Almari* khaali karo. *Chhat* pe le jao. Ek ek *phailao.*', 10],
  ['c4', '*Naphthalene* badlo, *akhbaar* badlo, *plastic* badlo.', 6],
  ['c5', 'Shaam ko sab wapas tah karo… aur *almari* mein.', 9],
  ['c6', 'Aur phir *chhe mahine…* *koi nahi* pehnega.', 7],
  ['c7', 'Aapke ghar mein bhi ye *"dhoop dikhao"* wala din hota hai? *Comment* mein batao!', 14],
  ['c8', 'Is baar chhat pe khadi khadi maine *Mummy* se poocha…', 10],
  ['c9', '"Mummy, inhe *dhoop* dikhane se achha… *shaadi* dikhayein?"', 8],
  ['c10', 'Mummy boli, *"Matlab?"*', 3],
  ['c11', 'Maine *ek app* dikhaya… aur *das lehenge* list kar diye.', 10],
  ['c12', 'Ab woh saal mein do baar nahi… *har mahine* bahar jaate hain. *Shaadiyon mein!*', 14],
  ['c13', 'Aur Mummy boli, "Achha hai… ab chhat pe sirf *papad* sukhaungi."', 11],
  ['c14', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c15', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c16', 'Aur ye reel… *Mummy ko bhejo!*', 6],
];

const STARTS = [0, 5.83, 8.3, 11.6, 14.42, 17.05, 19.16, 22.27, 24.41, 27.49, 28.91, 31.69, 35.52, 39.02, 40.84, 43.86];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.21, 0.37, 0.58, 0.73, 0.95, 1.26, 1.42, 1.57, 1.94, 2.21, 2.66, 2.99, 3.38, 3.58, 4.17, 4.85, 4.98, 5.17],
  [5.83, 6.07, 6.26, 6.45, 7.08, 7.43, 7.54, 7.7, 7.93],
  [8.3, 8.84, 9.22, 9.65, 9.83, 10.01, 10.2, 10.55, 10.75, 10.95],
  [11.6, 12.23, 12.6, 13.03, 13.45, 13.87],
  [14.42, 14.67, 14.85, 15.04, 15.35, 15.54, 16.15, 16.26, 16.52],
  [17.05, 17.19, 17.38, 17.52, 18.18, 18.33, 18.52],
  [19.16, 19.36, 19.48, 19.63, 19.75, 19.87, 20.07, 20.34, 20.54, 20.7, 20.89, 21.36, 21.61, 21.73],
  [22.27, 22.39, 22.54, 22.66, 22.78, 22.97, 23.16, 23.4, 23.63, 23.75],
  [24.41, 24.96, 25.31, 25.5, 25.85, 26.0, 26.44, 26.69],
  [27.49, 27.83, 28.16],
  [28.91, 29.16, 29.29, 29.46, 30.02, 30.2, 30.37, 30.72, 31.01, 31.19],
  [31.69, 31.85, 32.0, 32.21, 32.42, 32.58, 32.78, 33.42, 33.57, 33.87, 34.12, 34.37, 34.78, 35.12],
  [35.52, 35.67, 35.96, 36.57, 36.79, 37.25, 37.38, 37.51, 37.64, 37.94, 38.2],
  [39.02, 39.17, 39.31, 39.9, 40.22],
  [40.84, 41.07, 41.43, 41.65, 41.79, 42.01, 42.28, 42.74, 43.1, 43.29],
  [43.86, 43.96, 44.06, 44.54, 44.78, 44.91]];
const VOICE_END = 45.46, DURATION = 46.7;
