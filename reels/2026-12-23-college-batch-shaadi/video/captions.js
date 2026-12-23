// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Avni ki shaadi mein poora *college batch* aane wala tha…', 10],
  ['c2', '*Paanch saal* baad. Aur sab dekhenge, "*kaun kitna badla.*"', 9],
  ['c3', 'College mein Riya *sabse stylish* thi. Aaj bhi hogi.', 9],
  ['c4', 'Aur main? Almari mein wahi *purane suit,* jo Insta pe *sabne dekhe* hain.', 13],
  ['c5', '*Naya* khareedna? Ek reunion ke liye? *Nahi.*', 7],
  ['c6', 'Maine *ek app* pe *emerald Indo-western* rent kiya.', 8],
  ['c7', 'Aapke saath bhi kisi shaadi mein *reunion* hua hai? *Comment* mein batao!', 12],
  ['c8', 'Entry li… aur Riya ne khud aake bola, "Priya?! Tu toh college se *zyada stylish* ho gayi!"', 17],
  ['c9', 'Kunal bola, "Ye wahi Priya hai jo har lecture mein *late* aati thi?"', 13],
  ['c10', 'Group photo mein… *pehli baar beech mein.*', 7],
  ['c11', 'Aur baad mein Riya ne poocha, "*Kahan se* liya?"', 9],
  ['c12', '"*Rent pe.*"', 2],
  ['c13', 'Riya boli, "Sach? Meri almari mein *das outfits* hain jo ek-ek baar pehne…', 13],
  ['c13b', '…*main bhi* daalti hoon."', 4],
  ['c14', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c15', 'Outfit chahiye ya apna *rent* pe dena hai? Comment karo *RENT.*', 11],
  ['c16', 'Aur *college group* mein *bhejo.*', 5],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 122 of 154 words matched), voice female-cb-take1-tight.mp3.
const STARTS = [0.00, 3.51, 7.79, 10.67, 15.16, 18.06, 21.14, 24.11, 29.61, 33.14, 35.73, 38.21, 39.07, 42.99, 44.22, 46.08, 49.24];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.62, 0.76, 1.16, 1.28, 1.62, 2.14, 2.54, 2.76, 2.96],
  [3.14, 3.86, 4.36, 4.84, 5.19, 5.64, 6.16, 6.68, 6.8],
  [7.13, 7.79, 8.14, 8.42, 8.88, 9.24, 9.42, 9.73, 10.08],
  [10.32, 10.68, 11.54, 11.94, 12.1, 12.42, 12.9, 13.22, 13.34, 13.8, 14.04, 14.16, 14.49],
  [14.82, 15.48, 16.24, 16.29, 16.78, 17.0, 17.48],
  [17.82, 18.42, 18.52, 18.82, 19.14, 19.78, 20.38, 20.5],
  [20.96, 21.4, 21.56, 21.68, 21.88, 22.14, 22.26, 22.56, 22.72, 22.84, 23.19, 23.56],
  [24.12, 24.52, 24.84, 25.18, 25.52, 25.73, 26.01, 26.28, 26.4, 26.85, 27.24, 27.6, 28.3, 28.42, 28.74, 29.07, 29.2],
  [29.62, 29.94, 30.42, 30.47, 31.02, 31.3, 31.44, 31.52, 31.72, 32.04, 32.22, 32.46, 32.64],
  [32.8, 33.54, 33.84, 34.1, 34.52, 34.86, 35.22],
  [35.73, 35.78, 36.14, 36.42, 36.72, 36.82, 37.36, 37.41, 37.74],
  [38.21, 38.58],
  [38.74, 39.38, 39.6, 40.04, 40.38, 41.0, 41.2, 41.44, 41.8, 41.88, 42.0, 42.26, 42.46],
  [42.99, 43.34, 43.44, 43.8],
  [44.23, 44.28, 44.33, 44.8, 45.58],
  [46.02, 46.44, 46.72, 46.9, 47.24, 47.48, 47.6, 47.76, 48.11, 48.16, 48.6],
  [49.24, 49.29, 49.74, 49.9, 50.08]];
const VOICE_END = 50.3, DURATION = 52.0;
