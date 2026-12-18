// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Mummy ki *kitty party* ka message aaya: "Is baar theme hai *Royal.* Best dressed ko *Kitty Queen* ka crown."', 19],
  ['c2', 'Aur Mummy ka *chehra utar* gaya.', 6],
  ['c3', '*Sharda aunty* har baar jeetti hain… *nayi saree, naye gehne.*', 10],
  ['c4', 'Mummy bolin, "Main toh *purani saree* pehen lungi. Mujhe kya *crown* chahiye."', 12],
  ['c5', 'Par mujhe pata tha… Mummy ko *chahiye tha.*', 8],
  ['c6', 'Maine *chupke se* ek *app* khola…', 6],
  ['c7', 'Ek *royal purple silk* saree… *zari* wali… *rent* pe.', 9],
  ['c8', 'Mummy ko *trial* pe le gayi.', 6],
  ['c9', 'Aaine mein khud ko dekh ke Mummy bolin, "Ye… *main hoon?*"', 11],
  ['c10', 'Aapki Mummy ki kitty party mein kya *theme* hota hai? *Comment* mein batao!', 13],
  ['c11', 'Party mein Mummy ki *entry…* sab aunties *chup.*', 8],
  ['c12', '*Sharda aunty* ne bhi *taali* bajayi.', 6],
  ['c13', 'Aur us din ka *crown…* Mummy ke *sar pe.*', 9],
  ['c14', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c15', 'Mummy ke liye bhi *saree* chahiye? Comment karo *SAREE.*', 9],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 77 of 137 words matched), voice female-kq-take1-tight.mp3.
const STARTS = [0.00, 6.47, 8.20, 12.09, 16.48, 19.54, 21.38, 24.98, 26.49, 29.89, 32.93, 36.23, 38.12, 40.63, 42.43];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.68, 0.86, 1.16, 1.44, 1.56, 1.84, 2.47, 2.52, 2.9, 3.24, 3.4, 3.9, 4.6, 4.94, 5.08, 5.44, 5.76, 5.92],
  [6.46, 6.51, 6.96, 7.1, 7.44, 7.66],
  [8.2, 8.68, 8.9, 9.18, 9.48, 9.8, 9.94, 10.5, 11.06, 11.22],
  [11.68, 12.42, 12.68, 13.05, 13.46, 13.88, 14.18, 14.44, 15.03, 15.08, 15.5, 15.8],
  [16.48, 16.53, 16.98, 17.3, 17.48, 18.16, 18.32, 18.88],
  [19.37, 19.76, 19.88, 21.06, 21.36, 21.41],
  [21.81, 21.97, 22.27, 22.61, 22.86, 23.16, 23.72, 23.98, 24.5],
  [24.66, 25.28, 25.4, 25.76, 25.88, 26.02],
  [26.49, 26.82, 26.94, 27.12, 27.24, 39.8, 39.92, 39.97, 40.02, 40.07, 40.12],
  [40.17, 40.22, 40.27, 40.32, 40.37, 40.42, 40.47, 40.52, 40.57, 40.62, 40.67, 40.72, 40.77],
  [40.82, 40.87, 40.92, 40.97, 41.02, 41.07, 41.12, 41.17],
  [41.22, 41.27, 41.32, 41.37, 41.42, 41.47],
  [41.52, 41.57, 41.62, 41.67, 41.72, 41.77, 41.82, 41.87, 41.92],
  [41.97, 42.02, 42.07, 42.12, 42.43],
  [42.48, 42.89, 43.01, 43.17, 43.29, 43.52, 43.75, 44.04, 44.2]];
const VOICE_END = 44.6, DURATION = 46.1;
