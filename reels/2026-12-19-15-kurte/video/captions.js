// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Har shaadi mein *naya kurta…* aur ab mere paas *pandrah kurte* hain.', 12],
  ['c2', '*Doston* ki shaadi, *cousins* ki shaadi, *office* walon ki shaadi…', 10],
  ['c3', 'Har baar ek *naya kurta.*', 5],
  ['c4', 'Kyunki pichla wala sabne *photos* mein *dekh liya.*', 8],
  ['c5', '*Harsh* bola, "Bhai, tu toh *kurta shop* khol le."', 9],
  ['c6', 'Main hasa… phir socha… shop nahi, par *rent* pe toh de sakta hoon.', 13],
  ['c7', 'Maine pandrah mein se *teen rakhe…* baaki *baarah* ek *app* pe rent ke liye list kar diye.', 17],
  ['c8', 'Aur phir *mazedaar* cheez hui.', 5],
  ['c9', 'Pehli *booking?* *Harsh* ki.', 4],
  ['c10', 'Doosri? *Dev* ki.', 3],
  ['c11', 'Ab mere *dost* hi mere *customer* hain.', 7],
  ['c12', 'Bhai log, aapke paas kitne kurte hain jo sirf *ek baar* pehne? *Comment* mein batao!', 15],
  ['c13', 'Mere kurte… *doston ki shaadiyon* mein.', 6],
  ['c14', 'Aur *kamaai…* meri *jeb* mein.', 5],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Ladke bhi apne kurte *rent* pe dena chahte ho? Comment karo *RENT.*', 12],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 77 of 136 words matched), voice male-15k-take1-tight.mp3.
const STARTS = [0.00, 4.60, 7.67, 9.12, 11.42, 14.40, 18.67, 22.64, 24.78, 26.37, 28.04, 29.91, 34.67, 35.86, 37.98, 40.00];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.05, 0.43, 0.65, 0.86, 1.22, 1.39, 1.55, 2.04, 2.37, 2.73, 3.09],
  [3.35, 3.76, 3.93, 4.19, 4.6, 4.76, 5.03, 5.39, 5.7, 5.86],
  [6.13, 6.29, 6.51, 6.68, 6.89],
  [7.3, 7.97, 8.29, 8.55, 9.12, 9.52, 9.74, 9.95],
  [10.26, 10.52, 10.79, 11.0, 11.36, 12.0, 13.44, 13.66, 13.76],
  [13.96, 14.39, 14.76, 15.06, 15.42, 15.79, 16.16, 16.39, 16.76, 16.99, 17.23, 17.46, 18.2],
  [18.66, 18.92, 19.18, 19.32, 19.4, 19.62, 20.18, 20.42, 20.6, 20.82, 21.16, 21.3, 21.56, 21.68, 21.82, 22.0, 22.11],
  [22.32, 22.64, 23.18, 23.94, 24.2],
  [24.4, 24.77, 25.21, 25.57],
  [26.34, 26.74, 27.42],
  [27.6, 28.18, 28.46, 28.78, 28.9, 29.1, 29.48],
  [29.58, 29.9, 30.6, 30.92, 31.1, 31.22, 31.53, 31.72, 31.77, 32.02, 32.24, 32.44, 32.66, 33.18, 33.28],
  [33.76, 34.06, 34.38, 35.06, 35.14, 35.44],
  [35.86, 35.91, 36.5, 37.22, 37.5],
  [37.97, 38.02, 38.07, 38.46, 39.36],
  [39.66, 40.0, 40.38, 40.6, 40.8, 40.96, 41.04, 41.24, 41.42, 41.5, 41.83, 42.3]];
const VOICE_END = 42.9, DURATION = 44.4;
