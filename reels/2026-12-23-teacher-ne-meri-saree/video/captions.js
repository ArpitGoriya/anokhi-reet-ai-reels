// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Shaadi mein meri school wali *Sharma ma\'am* mileen…', 8],
  ['c2', 'Aur unhone *meri saree* pehni thi.', 6],
  ['c3', 'Aur unhe *pata bhi nahi* tha.', 6],
  ['c4', 'Ye wahi ma\'am theen jo *homework* na karne pe class ke *bahar* khada karti theen.', 15],
  ['c5', 'Wo saree maine apni didi ki engagement mein *ek baar* pehni thi.', 12],
  ['c6', 'Phir *ek app* pe *rent* ke liye list kar di thi.', 11],
  ['c7', 'Aur aaj… Sharma ma\'am, *meri saree* mein.', 7],
  ['c8', 'Ma\'am ne mujhe dekha… "Komal? Kitni *badi* ho gayi!"', 9],
  ['c9', 'Maine bola, "Ma\'am, aapki saree bahut *sundar* hai."', 8],
  ['c10', 'Ma\'am boleen, "*Rent* pe li hai… *online.* Aajkal ki cheezein."', 10],
  ['c11', 'Aapko apni sabse *strict teacher* yaad hai? *Comment* mein batao!', 10],
  ['c12', 'Maine muskura ke bola, "Ma\'am… wo *meri* hai."', 8],
  ['c13', 'Ma\'am ne chashma utaara… "*Sach?!*"', 5],
  ['c14', 'Phir hanseen aur boleen, "*Pehli baar* tumne mujhe kuch diya hai… aur wo bhi *time pe.*"', 16],
  ['c15', 'Mummy ne kaan mein bola, "Ab toh *homework poora* ho gaya."', 11],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c18', 'Aur apni *teacher* ko *yaad karo.*', 6],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 127 of 163 words matched), voice female-tc-take1-tight.mp3.
const STARTS = [0.00, 3.30, 5.53, 7.12, 10.99, 13.98, 16.27, 19.08, 22.56, 25.50, 29.39, 32.32, 35.44, 37.57, 42.49, 45.53, 47.34, 50.44];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.28, 0.78, 1.08, 1.36, 1.74, 1.96, 2.42, 2.62],
  [2.92, 3.3, 3.74, 4.18, 4.56, 4.9],
  [5.14, 5.53, 5.88, 6.22, 6.34, 6.56],
  [6.72, 7.34, 7.72, 8.0, 8.18, 8.3, 8.72, 8.87, 9.12, 9.27, 9.56, 9.68, 9.98, 10.18, 10.42],
  [10.66, 10.99, 11.54, 11.78, 11.98, 12.26, 12.38, 12.81, 12.98, 13.11, 13.28, 13.49],
  [13.66, 14.12, 14.28, 14.54, 14.68, 14.98, 15.1, 15.26, 15.46, 15.6, 15.72],
  [15.92, 16.48, 16.8, 17.46, 17.78, 18.2, 18.52],
  [18.78, 19.44, 19.54, 19.76, 20.04, 20.92, 21.62, 21.74, 22.0],
  [22.26, 22.84, 23.08, 23.8, 24.22, 24.54, 24.8, 25.1],
  [25.16, 25.82, 26.04, 26.74, 26.9, 27.02, 27.22, 27.84, 28.54, 28.68],
  [29.02, 29.7, 29.82, 30.08, 30.43, 30.83, 31.04, 31.2, 31.6, 31.7],
  [31.98, 32.32, 32.94, 33.1, 33.72, 34.36, 34.41, 34.94],
  [35.12, 35.44, 35.82, 36.18, 36.77],
  [37.14, 37.74, 38.12, 38.24, 38.67, 39.17, 39.69, 40.12, 40.32, 40.54, 40.78, 41.13, 41.18, 41.44, 41.56, 41.89],
  [42.49, 42.84, 42.96, 43.2, 43.36, 43.58, 43.93, 44.26, 44.6, 44.72, 44.95],
  [45.3, 45.66, 45.8, 46.39, 46.82],
  [47.12, 47.62, 48.02, 48.26, 48.34, 48.56, 48.94, 49.33, 49.38, 49.74],
  [50.01, 50.18, 50.45, 50.86, 51.03, 51.25]];
const VOICE_END = 51.5, DURATION = 53.0;
