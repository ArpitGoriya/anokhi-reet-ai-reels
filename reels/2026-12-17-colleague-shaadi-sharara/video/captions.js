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

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 132 of 198 words matched), voice female-cs-v2.mp3.
const STARTS = [0.00, 2.63, 5.33, 9.53, 13.63, 16.57, 21.10, 23.92, 28.05, 30.08, 32.04, 34.91, 39.42, 43.32, 46.16, 47.70, 48.97, 50.05, 53.00, 55.70, 57.77];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.6, 0.74, 1.02, 1.28, 1.72, 2.06, 2.26],
  [2.66, 2.71, 3.36, 3.64, 4.1, 4.36, 4.72, 4.88],
  [5.36, 5.52, 5.86, 5.91, 6.04, 6.62, 6.76, 7.04, 7.14, 7.28, 7.46, 7.74, 7.94, 8.22, 8.3, 8.58],
  [9.27, 9.8, 9.92, 10.18, 10.3, 10.54, 11.02, 11.14, 11.44, 11.56, 11.73, 11.91, 12.51, 12.56],
  [12.88, 13.7, 14.08, 14.68, 14.86, 15.24, 15.68, 15.8, 15.96],
  [16.6, 17.02, 17.42, 17.54, 18.25, 18.58, 18.98, 19.18, 19.32, 19.68, 19.82, 19.98, 20.24, 20.42, 20.64],
  [21.13, 21.18, 21.64, 21.78, 21.94, 22.26, 22.96, 23.42],
  [24.2, 24.5, 24.62, 25.12, 25.24, 25.55, 25.92, 26.24, 26.46, 26.76, 27.14, 27.4, 27.6],
  [28.08, 28.42, 28.58, 28.84, 28.96, 29.3, 29.49],
  [30.12, 30.17, 30.6, 30.81, 31.14, 31.34],
  [31.67, 32.4, 32.98, 33.2, 33.34, 33.48, 33.86, 33.98, 34.11, 34.31, 34.44],
  [34.95, 35.0, 35.29, 35.47, 35.62, 35.76, 36.44, 36.7, 37.2, 37.7, 38.02, 38.14, 38.36, 38.46, 38.62],
  [38.84, 39.78, 40.06, 40.22, 40.52, 40.7, 40.98, 41.2, 41.44, 41.74, 41.9, 42.1, 42.32, 42.64, 42.76],
  [42.88, 43.7, 43.93, 44.3, 44.53, 45.24, 45.58, 45.74],
  [46.2, 46.52, 46.76, 47.14, 47.28],
  [47.74, 48.16],
  [49.0, 49.18, 49.3],
  [49.71, 50.45, 50.64, 50.96, 51.26, 51.56, 51.72, 51.84, 52.08, 52.27, 52.56, 52.68],
  [53.05, 53.42, 53.88, 53.93, 54.33, 54.65, 54.85],
  [55.34, 55.73, 56.08, 56.61, 56.96],
  [57.55, 57.96, 58.34, 58.54, 58.85, 59.17, 59.37, 59.68, 59.88, 60.69, 60.95]];
const VOICE_END = 61.3, DURATION = 62.7;
