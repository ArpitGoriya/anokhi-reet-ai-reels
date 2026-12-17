// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Colleague ki shaadi mein *poora office* aaya tha…', 8],
  ['c2', 'Aur sabki nazar sirf mere *sharare* pe thi.', 8],
  ['c3', 'Aur end mein jo hua, wo dekh ke aap apne *office wale dost* ko *tag* karoge.', 16],
  ['c4', '*Amit* ki shaadi ka card aaya… aur office mein ek hi topic. "*Kya pehnoge?*"', 14],
  ['c5', '*Shweta* ne seedha ek *heavy, mehenga* lehenga le liya.', 9],
  ['c6', 'Maine almari kholi… office ke kurte, aur ek *purana suit* jo sab *dekh chuke* the.', 15],
  ['c7', 'Ek shaadi ke liye *naya* khareedna? *Bilkul nahi.*', 8],
  ['c8', 'Maine ek *app* pe *mint green sharara* set dhoondha… aur *rent* kar liya.', 13],
  ['c9', 'Shaadi mein *office wali table* pe pahunchi…', 7],
  ['c10', '*Priya* boli, "Ye *kahan* se liya?!"', 6],
  ['c11', '*Kunal* bola, "Aaj toh tu *dulhan* se kam nahi lag rahi!"', 11],
  ['c12', 'Aur *Mehta sir* ne bhi bola, "Riya, very nice. *Office* mein bhi aise aaya karo."', 15],
  ['c13', 'Aapke office mein shaadi mein sabse zyada kaun *tayyar* hoke aata hai? *Comment* mein batao!', 15],
  ['c14', 'Shweta ne dheere se poocha, "*Kitne* ka hai?"', 8],
  ['c15', 'Maine bola, "*Rent pe* hai."', 5],
  ['c16', 'Shweta *chup.*', 2],
  ['c17', 'Aur *agle hafte?*', 3],
  ['c18', 'Shweta ne apna heavy lehenga bhi *usi app* pe *list* kar diya.', 12],
  ['c19', 'Bolti hai, "Ek baar pehna, ab *kamaayega.*"', 7],
  ['c20', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c21', 'Outfit chahiye ya apna *rent pe dena* hai? Comment karo *RENT.*', 11],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 138 of 198 words matched), voice female-cs-take1-tight.mp3.
const STARTS = [0.00, 2.63, 5.33, 9.53, 13.63, 16.57, 21.10, 23.92, 28.05, 30.08, 32.04, 34.91, 39.42, 43.32, 46.16, 47.70, 48.97, 50.05, 53.00, 55.70, 57.78];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.6, 0.74, 1.04, 1.28, 1.72, 2.04, 2.26],
  [2.66, 2.71, 3.34, 3.66, 4.1, 4.36, 4.72, 4.86],
  [5.0, 5.5, 5.84, 5.94, 6.04, 6.34, 6.74, 7.06, 7.14, 7.28, 7.48, 7.74, 7.94, 8.22, 8.3, 8.56],
  [8.94, 9.78, 9.92, 10.18, 10.3, 10.54, 10.92, 11.14, 11.46, 11.66, 11.86, 11.96, 12.51, 12.56],
  [12.88, 13.7, 14.08, 14.68, 14.84, 15.24, 15.36, 15.71, 15.91],
  [16.3, 16.6, 17.17, 17.58, 18.15, 18.41, 18.98, 19.18, 19.32, 19.68, 19.94, 19.99, 20.26, 20.4, 20.64],
  [21.13, 21.18, 21.66, 21.78, 21.94, 22.26, 22.96, 23.48],
  [23.82, 24.5, 24.68, 24.96, 25.08, 25.47, 25.94, 26.26, 26.46, 26.78, 27.14, 27.4, 27.58],
  [28.08, 28.42, 28.54, 28.86, 29.09, 29.37, 29.52],
  [30.12, 30.17, 30.52, 30.77, 31.17, 31.42],
  [31.74, 32.4, 32.6, 33.2, 33.34, 33.48, 33.88, 34.0, 34.12, 34.31, 34.43],
  [34.58, 34.95, 35.29, 35.52, 35.7, 35.88, 36.0, 36.32, 36.64, 36.96, 37.39, 37.65, 37.86, 38.12, 38.38],
  [38.7, 39.15, 39.78, 40.04, 40.52, 40.64, 40.87, 41.24, 41.43, 41.7, 41.94, 42.13, 42.28, 42.64, 42.76],
  [43.34, 43.85, 44.05, 44.36, 44.56, 44.88, 45.58, 45.74],
  [46.2, 46.25, 46.74, 47.14, 47.28],
  [47.42, 48.14],
  [48.92, 49.16, 49.46],
  [49.62, 49.74, 50.66, 50.96, 51.26, 51.56, 51.72, 51.84, 52.08, 52.27, 52.56, 52.68],
  [52.9, 53.56, 53.88, 53.93, 54.28, 54.58, 54.94],
  [55.42, 55.73, 55.78, 56.61, 56.94],
  [57.1, 57.55, 58.16, 58.46, 58.94, 59.16, 59.28, 59.5, 59.83, 60.14, 60.32]];
const VOICE_END = 60.8, DURATION = 62.2;
