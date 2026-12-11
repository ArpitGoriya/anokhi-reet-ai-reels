// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Gujarati shaadi* mein kitne functions hote hain?', 7],
  ['c2', '*Ginna* shuru karo.', 3],
  ['c3', '*Sagai*... ek outfit.', 3],
  ['c4', '*Mameru*... doosra.', 2],
  ['c5', '*Mandvo*... teesra.', 2],
  ['c6', '*Pithi*... chautha.', 2],
  ['c7', '*Garba*... paanchva.', 2],
  ['c8', '*Lagan*... chhatha.', 2],
  ['c9', 'Aur *reception*... saatva.', 3],
  ['c10', '*Saat functions*... saat outfits.', 4],
  ['c11', 'Aur sab khareedo?', 3],
  ['c12', '*Budget* ka kya hoga!', 4],
  ['c13', 'Aur sab *ek-ek baar* pehne jaayenge.', 6],
  ['c14', 'Aapke ghar ki shaadi mein *kitne functions* the?', 8],
  ['c15', '*Comment* mein batao!', 3],
  ['c16', 'Maine *saaton looks* ek app se *rent* kiye.', 8],
  ['c17', 'Saat functions, saat looks...', 4],
  ['c18', 'aur ek bhi *khareedna nahi* pada.', 6],
  ['c19', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c20', 'Jiski shaadi aane wali hai, use *abhi bhejo*.', 8],
  ['c21', 'Aur aapko bhi outfits chahiye,', 5],
  ['c22', 'toh comment karo *OUTFIT.*', 4],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 75 of 94 words matched), voice female-gs-take1-tight.mp3.
const STARTS = [0.00, 2.26, 3.25, 4.86, 6.36, 7.93, 9.29, 10.65, 11.99, 13.55, 15.77, 16.79, 18.44, 20.39, 22.27, 23.59, 26.03, 27.72, 29.68, 31.78, 34.20, 35.48];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.44, 0.74, 1.1, 1.22, 1.73, 2.0],
  [2.26, 2.38, 2.68],
  [3.25, 3.6, 3.98],
  [4.86, 5.61],
  [6.36, 6.82],
  [7.93, 7.98],
  [9.29, 9.63],
  [10.65, 10.98],
  [11.99, 12.04, 12.83],
  [13.55, 13.87, 14.62, 14.94],
  [15.77, 15.82, 15.87],
  [16.79, 17.28, 17.44, 17.62],
  [18.44, 18.96, 19.01, 19.49, 19.96, 20.22],
  [20.39, 20.44, 20.82, 20.94, 21.14, 21.28, 21.48, 21.86],
  [22.27, 22.32, 22.68],
  [23.59, 24.42, 24.81, 25.05, 25.29, 25.55, 25.7, 25.88],
  [26.03, 26.62, 27.28, 27.57],
  [27.72, 27.86, 28.18, 28.36, 28.94, 29.14],
  [29.68, 30.03, 30.15, 30.84, 31.45],
  [31.78, 31.9, 32.27, 32.58, 32.84, 32.96, 33.18, 33.56],
  [34.2, 34.55, 34.87, 34.96, 35.33],
  [35.48, 35.62, 35.94, 36.14]];
const VOICE_END = 37.11, DURATION = 38.31;
