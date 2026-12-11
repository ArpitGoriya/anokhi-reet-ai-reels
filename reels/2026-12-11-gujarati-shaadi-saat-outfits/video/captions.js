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

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 59 of 94 words matched), voice female-gs-take2-tight.mp3.
const STARTS = [0.00, 3.05, 4.14, 5.81, 7.33, 8.92, 10.39, 12.00, 13.33, 15.55, 17.96, 18.93, 20.26, 22.08, 23.94, 25.20, 27.76, 29.87, 31.68, 33.60, 35.82, 37.39];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.71, 1.03, 1.25, 1.37, 1.97, 2.28],
  [3.05, 3.39, 3.63],
  [4.14, 4.67, 5.03],
  [5.81, 6.63],
  [7.33, 7.82],
  [8.92, 9.62],
  [10.39, 10.81],
  [12.0, 12.05],
  [13.33, 13.55, 13.92],
  [15.55, 15.6, 15.65, 15.81],
  [17.96, 18.5, 18.62],
  [18.93, 20.0, 20.06, 20.11],
  [20.26, 20.42, 20.54, 21.02, 21.24, 21.48],
  [22.08, 22.38, 22.5, 22.6, 22.8, 22.92, 23.14, 23.52],
  [23.94, 24.28, 24.68],
  [25.2, 25.89, 26.38, 26.67, 26.89, 27.16, 27.28, 27.61],
  [27.76, 28.31, 28.95, 29.23],
  [29.87, 29.92, 30.32, 30.42, 30.54, 30.81],
  [31.68, 32.1, 32.26, 32.5, 33.36],
  [33.6, 33.92, 34.2, 34.4, 34.52, 34.72, 34.97, 35.23],
  [35.82, 36.32, 36.64, 36.74, 37.12],
  [37.39, 37.57, 37.85, 38.32]];
const VOICE_END = 39.01, DURATION = 40.21;
