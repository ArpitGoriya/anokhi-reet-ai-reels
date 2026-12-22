// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Do mahine* mein banwaya… teen fittings… aur pehna sirf *chaar ghante.*', 11],
  ['c2', 'Cousin ki engagement ke liye maine *apna lehenga design* karwaya tha.', 11],
  ['c3', 'Kapda chuna, design banaya… *pehli* fitting, *doosri,* *teesri.*', 8],
  ['c4', 'Master ji ke chakkar, *traffic,* *intezaar.*', 6],
  ['c5', 'Aur *engagement?* Shaam saat se gyaarah. *Chaar ghante.*', 8],
  ['c6', 'Phir lehenga *plastic* mein… *almari* mein.', 6],
  ['c7', 'Aapne bhi kabhi kuch *banwaya* tha jo sirf *ek baar* pehna? *Comment* mein batao!', 14],
  ['c8', 'Mummy bolin, "Itni *mehnat* ka lehenga… aise *pada rahega?*"', 9],
  ['c9', 'Maine socha… itni mehnat sirf *chaar ghante* ke liye? *Nahi.*', 10],
  ['c10', 'Maine use *ek app* pe *rent* ke liye list kar diya.', 11],
  ['c11', 'Ab use *alag-alag ladkiyan* pehenti hain… aur har baar wahi *sawaal.*', 11],
  ['c12', '"Ye *kisne design* kiya?" Main kehti hoon, "*Maine.*"', 8],
  ['c13', 'Aur Mummy bolti hain, "Do mahine ki *mehnat…* ab sabke *kaam* aa rahi hai."', 14],
  ['c14', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c15', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 121 of 142 words matched), voice female-cl-take1-tight.mp3.
const STARTS = [0.00, 5.37, 8.51, 12.50, 15.14, 18.59, 20.95, 24.53, 27.85, 31.49, 34.05, 37.57, 40.48, 44.52, 46.16];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.6, 1.1, 1.26, 2.08, 2.13, 2.88, 3.22, 3.78, 4.14, 4.62],
  [5.0, 5.58, 5.74, 6.14, 6.28, 6.48, 6.82, 6.94, 7.24, 7.6, 7.95],
  [8.16, 8.82, 9.24, 9.76, 10.44, 10.72, 11.3, 11.42],
  [12.06, 12.7, 13.0, 13.14, 13.82, 14.16],
  [14.8, 15.15, 15.74, 16.4, 16.68, 16.82, 17.4, 17.8],
  [18.22, 18.78, 19.14, 19.64, 20.14, 20.5],
  [20.8, 21.2, 21.34, 21.48, 21.66, 22.08, 22.2, 22.34, 22.52, 22.8, 22.98, 23.61, 23.66, 23.96],
  [24.5, 24.86, 25.12, 25.74, 26.06, 26.2, 26.54, 26.96, 27.22],
  [27.52, 28.18, 28.5, 29.16, 29.46, 29.76, 30.14, 30.42, 30.56, 31.01],
  [31.58, 31.92, 32.12, 32.26, 32.52, 32.66, 32.94, 33.06, 33.21, 33.4, 33.52],
  [33.72, 34.16, 34.28, 34.65, 35.12, 35.44, 35.94, 35.99, 36.46, 36.74, 37.04],
  [37.4, 37.88, 38.0, 38.48, 39.16, 39.21, 39.62, 39.74],
  [40.16, 40.64, 40.96, 41.24, 41.66, 41.9, 42.3, 42.42, 42.9, 43.16, 43.56, 43.78, 43.96, 44.1],
  [44.18, 44.52, 44.57, 45.34, 45.7],
  [46.02, 46.6, 46.96, 47.18, 47.28, 47.52, 47.9, 48.26, 48.31, 48.74]];
const VOICE_END = 49.0, DURATION = 50.8;
