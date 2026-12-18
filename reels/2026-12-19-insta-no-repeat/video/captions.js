// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Instagram* pe ek outfit *dobara post* nahi kar sakti…', 9],
  ['c2', 'Aur isi chakkar mein almari mein *chaalees outfits.*', 8],
  ['c3', 'Har shaadi, har function… *ek post.*', 6],
  ['c4', 'Aur post ho gaya, toh outfit *retire.*', 7],
  ['c5', 'Kyunki followers bolenge, "Ye toh *pehle bhi dekha* hai."', 9],
  ['c6', '*Mahi* boli, "Tere grid pe toh ek baar… par kisi aur ki shaadi mein toh *naya* hai."', 17],
  ['c7', 'Baat *sahi* thi.', 3],
  ['c8', 'Maine jo outfits post ho chuke the… sab ek *app* pe *rent* ke liye list kar diye.', 17],
  ['c9', 'Ab har outfit ki *ek post…* aur phir woh *kisi aur ki shaadi* mein.', 14],
  ['c10', 'Aap bhi koi outfit dobara pehenne se *darti* ho kyunki photo pehle daal di? *Comment* mein batao!', 17],
  ['c11', 'Aur sabse *mazedaar* baat?', 4],
  ['c12', 'Ek *renter* ne *mera hi outfit* pehen ke post daala…', 10],
  ['c13', 'Aur mujhe *tag* kiya: "*Outfit credit: Tanya.*"', 7],
  ['c14', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c15', 'Apne outfits *rent* par dekar kamana hai? Comment karo *RENT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 102 of 143 words matched), voice female-ir-take1-tight.mp3.
const STARTS = [0.00, 3.20, 6.19, 8.31, 10.32, 12.76, 17.02, 17.93, 22.06, 25.22, 29.67, 31.10, 33.91, 36.65, 38.68];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.82, 1.02, 1.14, 1.51, 1.88, 2.15, 2.42, 2.56],
  [2.86, 3.32, 3.62, 3.94, 4.2, 4.64, 4.76, 5.05],
  [5.48, 5.64, 6.17, 6.22, 6.5, 6.81],
  [7.39, 7.7, 7.82, 8.02, 8.27, 8.47, 8.9],
  [9.38, 9.86, 10.8, 11.28, 11.54, 11.68, 11.96, 12.08, 12.36],
  [12.76, 13.14, 13.44, 13.81, 14.24, 14.4, 14.5, 14.66, 15.13, 15.18, 15.46, 15.64, 15.78, 16.02, 16.12, 16.22, 16.48],
  [16.66, 17.02, 17.48],
  [17.91, 18.26, 18.38, 18.79, 19.06, 19.23, 19.5, 19.62, 20.12, 20.3, 20.46, 20.6, 20.9, 21.02, 21.18, 21.38, 21.5],
  [21.7, 22.2, 22.44, 22.74, 22.92, 23.1, 23.38, 23.7, 23.86, 24.0, 24.24, 24.4, 24.54, 24.76],
  [25.22, 25.27, 25.52, 25.68, 26.0, 26.34, 26.64, 26.76, 27.02, 27.12, 27.5, 27.78, 27.98, 28.14, 28.6, 28.65, 28.98],
  [29.52, 29.57, 30.18, 30.62],
  [31.22, 31.5, 31.84, 32.0, 32.46, 32.58, 32.92, 33.04, 33.23, 33.53],
  [33.83, 34.03, 34.33, 34.57, 35.1, 35.63, 36.04],
  [36.65, 36.7, 37.13, 37.56, 38.08],
  [38.32, 38.68, 39.2, 39.44, 39.58, 39.76, 40.12, 40.53, 40.58, 41.0]];
const VOICE_END = 41.4, DURATION = 42.8;
