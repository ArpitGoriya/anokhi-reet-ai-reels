// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Naani ne poore khandaan ko bol diya, "Iski *shaadi pakki* ho gayi!"', 12],
  ['c2', 'Aur mujhe *pata bhi nahi* tha.', 6],
  ['c3', 'Aur ye *kaise* hua… *end tak* dekho.', 7],
  ['c4', '*Naani* hamare ghar aayi theen.', 5],
  ['c5', '*Pehle din* unhone mujhe *laal lehenga* pehen ke aaine ke saamne dekha.', 12],
  ['c6', '*Doosre din…* phir lehenga, phir *photo.*', 6],
  ['c7', '*Teesre din…* teen alag lehenge, aur main *muskura* rahi thi.', 10],
  ['c8', 'Naani ne apna *nateeja* nikaal liya.', 6],
  ['c9', 'Shaam tak Mausi, Mama, Chachi… *sabke phone* aa gaye. "*Badhai ho!*"', 11],
  ['c10', 'Aapke ghar mein bhi koi news "*breaking*" karne mein *expert* hai? *Comment* mein batao!', 14],
  ['c11', 'Mummy ne poocha, "Ye sab *kya hai?!*"', 7],
  ['c12', 'Maine sabko phone dikhaya… *ek app.*', 6],
  ['c13', 'Didi ki shaadi mein pehne lehenge… photo kheench ke *rent* ke liye *list* kar rahi thi.', 16],
  ['c14', 'Shaadi meri nahi… *lehengon ki* ho rahi thi. Har baar, *alag ghar* mein.', 13],
  ['c15', 'Naani thodi der *chup* raheen… phir boleen,', 7],
  ['c16', '"Achha… toh mere *sandook ki sarees* ki bhi shaadi karwa de."', 11],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c19', 'Aur *Naani* ko *bhejo.*', 4],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 120 of 168 words matched), voice female-ns-take1-tight.mp3.
const STARTS = [0.00, 4.00, 5.54, 7.81, 9.20, 12.26, 14.57, 17.86, 20.08, 24.44, 27.89, 29.98, 32.33, 36.08, 39.79, 42.05, 45.37, 47.38, 50.22];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.68, 0.88, 1.32, 1.74, 1.86, 2.06, 2.53, 2.58, 3.02, 3.34, 3.48],
  [3.99, 4.04, 4.46, 4.8, 4.94, 5.12],
  [5.62, 5.8, 5.94, 6.06, 6.39, 6.82, 7.24],
  [7.72, 8.08, 8.36, 8.68, 9.2],
  [9.25, 9.6, 9.74, 9.86, 10.08, 10.2, 10.57, 10.82, 11.02, 11.34, 11.48, 11.72],
  [11.92, 12.6, 12.78, 13.16, 13.48, 13.94],
  [14.22, 14.88, 15.36, 15.66, 15.8, 16.2, 16.52, 16.64, 17.03, 17.22],
  [17.4, 18.26, 18.42, 18.7, 19.08, 19.54],
  [19.8, 20.42, 20.66, 21.48, 21.96, 22.28, 22.62, 22.78, 23.02, 23.24, 23.88],
  [24.06, 24.44, 24.9, 25.02, 25.07, 25.22, 25.52, 25.94, 26.1, 26.22, 26.59, 26.76, 27.18, 27.4],
  [27.89, 28.35, 28.52, 28.79, 28.96, 29.14, 29.41],
  [29.58, 29.99, 30.53, 30.85, 31.35, 31.73],
  [32.33, 32.38, 32.76, 33.0, 33.12, 33.41, 33.75, 34.09, 34.38, 34.56, 34.68, 34.86, 35.09, 35.38, 35.48, 35.62],
  [36.08, 36.4, 36.76, 37.18, 37.58, 37.74, 37.86, 38.0, 38.4, 38.45, 38.84, 39.16, 39.32],
  [39.8, 40.14, 40.4, 40.6, 40.84, 41.32, 41.37],
  [41.72, 42.56, 43.04, 43.24, 43.7, 43.82, 44.08, 44.2, 44.32, 44.68, 44.78],
  [45.02, 45.37, 45.42, 46.0, 46.88],
  [47.34, 47.6, 47.98, 48.18, 48.28, 48.48, 48.84, 49.2, 49.55, 49.74],
  [50.22, 50.27, 50.62, 50.74]];
const VOICE_END = 51.0, DURATION = 52.6;
