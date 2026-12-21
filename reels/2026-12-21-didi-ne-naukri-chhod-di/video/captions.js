// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Bhai ko laga maine *naukri chhod* di…', 7],
  ['c2', 'Kyunki main *roz* ghar pe *photo shoot* kar rahi thi.', 10],
  ['c3', 'Aur *sach* kya tha… *end tak* dekho.', 7],
  ['c4', '*Subah* Harsh uthta… main *lehenge* ki photo kheench rahi hoti.', 10],
  ['c5', '*Dopahar* ko… *saree* ki photo.', 5],
  ['c6', '*Shaam* ko… *sherwani* ki photo.', 5],
  ['c7', 'Aur *office?* Jaati hi *nahi* thi.', 6],
  ['c8', 'Harsh ne Mummy-Papa ko *meeting* mein bulaaya.', 7],
  ['c9', '"Didi ne *naukri chhod* di hai. Ab *influencer* banegi!"', 9],
  ['c10', 'Papa ne *newspaper* neeche kiya. Mummy ne *chashma* upar.', 9],
  ['c11', 'Aapke ghar mein bhi koi har baat pe *drama* karta hai? *Comment* mein batao!', 14],
  ['c12', 'Teeno mere paas aaye. "*Sach batao…* naukri ka kya hua?"', 10],
  ['c13', 'Maine *laptop* dikhaya… "*Work from home* hai, Harsh. Naukri *chal rahi* hai."', 12],
  ['c14', 'Aur phir *phone* dikhaya… *ek app.*', 6],
  ['c15', 'Ghar ke saare *ek baar pehne* outfits… sab us app pe *rent* ke liye *list.* Photo *usi ke liye* thi.', 20],
  ['c16', 'Bas phir kya… Harsh ne seedha apni *almari* kholi…', 9],
  ['c17', '"Didi, meri *farewell* wali *sherwani* bhi kheench de."', 8],
  ['c18', 'Papa bole, "*Meri bhi.*"', 4],
  ['c19', 'Aur Mummy? "*Pehle meri* sarees. Unki photo *achhi* aati hai."', 10],
  ['c20', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c21', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c22', 'Aur *bhai* ko *tag* karo.', 5],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 147 of 188 words matched), voice female-dn-take1-tight.mp3.
const STARTS = [0.00, 2.67, 5.17, 7.31, 10.27, 12.08, 13.73, 15.48, 17.65, 20.35, 23.58, 26.75, 29.90, 34.03, 36.48, 41.75, 44.58, 46.85, 48.31, 51.96, 54.10, 56.98];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.68, 0.86, 1.14, 1.26, 1.63, 1.93],
  [2.13, 2.67, 3.16, 3.56, 3.74, 3.88, 4.24, 4.44, 4.54, 4.72],
  [4.84, 5.17, 5.62, 5.9, 6.02, 6.35, 6.68],
  [6.96, 7.62, 7.88, 8.22, 8.72, 9.06, 9.18, 9.45, 9.68, 9.87],
  [10.27, 10.76, 10.96, 11.36, 11.5],
  [12.07, 12.12, 12.52, 13.0, 13.14],
  [13.4, 13.73, 14.22, 14.34, 14.8, 15.04],
  [15.48, 15.88, 16.0, 16.58, 16.66, 16.96, 17.06],
  [17.65, 17.7, 18.04, 18.27, 18.47, 18.6, 18.76, 19.08, 19.68],
  [20.0, 20.35, 20.76, 21.3, 21.56, 22.12, 22.46, 22.58, 22.95],
  [23.56, 23.88, 24.08, 24.28, 24.33, 24.44, 24.66, 24.8, 24.94, 25.22, 25.48, 25.85, 25.9, 26.18],
  [26.75, 26.8, 27.18, 27.42, 27.84, 28.14, 28.52, 29.1, 29.24, 29.38],
  [29.9, 30.2, 30.52, 30.64, 31.19, 31.69, 32.03, 32.26, 32.67, 33.08, 33.34, 33.56],
  [34.03, 34.08, 34.58, 34.9, 35.64, 35.69],
  [36.08, 36.72, 36.96, 37.42, 37.7, 37.84, 38.08, 38.84, 39.02, 39.22, 39.34, 39.46, 39.74, 41.18, 41.3, 41.35, 41.4, 41.45, 41.75, 41.8],
  [41.85, 41.9, 42.18, 42.3, 42.66, 42.88, 43.24, 43.6, 44.09],
  [44.44, 44.8, 45.16, 45.52, 45.72, 46.06, 46.18, 46.4],
  [46.85, 46.9, 47.34, 47.82],
  [47.98, 48.28, 48.84, 49.42, 49.74, 50.36, 50.74, 50.98, 51.28, 51.54],
  [51.93, 51.98, 52.26, 52.54, 53.28],
  [53.9, 54.34, 54.76, 54.96, 55.04, 55.28, 55.64, 56.02, 56.07, 56.44],
  [56.78, 57.14, 57.38, 57.5, 57.68]];
const VOICE_END = 58.0, DURATION = 59.4;
