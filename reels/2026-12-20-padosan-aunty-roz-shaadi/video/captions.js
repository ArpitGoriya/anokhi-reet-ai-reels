// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Padosan aunty* ko laga hamare ghar *roz* koi na koi *shaadi* ho rahi hai…', 14],
  ['c2', 'Kyunki har din koi naya aata… aur *lehenga* le ke jaata.', 11],
  ['c3', 'Aur aunty ne jo kiya, wo sun ke aap *hans padoge.*', 11],
  ['c4', '*Somvaar* ko ek ladki *lehenga* le gayi.', 7],
  ['c5', '*Budhvaar* ko ek ladka *sherwani* le gaya.', 7],
  ['c6', '*Shukravaar* ko ek aunty *saree* le gayi.', 7],
  ['c7', '*Kokila aunty* ne poori *society* ke group mein message daala:', 10],
  ['c8', '"Inke ghar *kuch toh* chal raha hai. *Roz shaadi* ka saamaan ja raha hai!"', 14],
  ['c9', 'Aapki society mein bhi koi *Kokila aunty* hai? *Comment* mein batao!', 11],
  ['c10', 'Agle din aunty seedha hamare ghar aa gayi… "Sach batao, *kiski shaadi* hai?"', 13],
  ['c11', 'Maine *phone* dikhaya…', 3],
  ['c12', '*Ek app.* Hamare ghar ke saare outfits… *rent* pe.', 9],
  ['c13', 'Koi *shaadi* nahi thi… bas *kamaai* thi.', 7],
  ['c14', 'Aunty *chup…* phir dheere se boli,', 6],
  ['c15', '"Beta… mere paas bhi *das sarees* hain. Kal *photo* kheenchne aa jaana."', 12],
  ['c16', 'Aur agle din society group mein aunty ka message: "Main bhi *us app* pe hoon!"', 15],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Apne outfits *rent* pe dekar kamana hai?', 7],
  ['c19', 'Comment karo *RENT.* Aur apni *padosan* ko *tag* karo.', 9],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 136 of 178 words matched), voice female-pa-take1-tight.mp3.
const STARTS = [0.00, 3.94, 7.13, 10.24, 12.12, 14.28, 16.54, 19.77, 22.89, 25.79, 29.75, 31.01, 34.33, 36.71, 39.06, 42.69, 46.69, 48.45, 50.50];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.72, 1.0, 1.14, 1.42, 1.9, 2.12, 2.24, 2.65, 2.88, 3.04, 3.38, 3.52, 3.64],
  [3.76, 4.32, 4.62, 4.84, 5.02, 5.36, 5.6, 5.72, 6.06, 6.25, 6.44],
  [6.78, 7.13, 7.76, 7.92, 8.04, 8.36, 8.48, 8.74, 8.94, 9.15, 9.41],
  [9.9, 10.68, 10.86, 10.94, 11.26, 11.52, 11.68],
  [11.78, 12.56, 12.7, 12.82, 13.11, 13.52, 13.68],
  [13.92, 14.84, 14.98, 15.1, 15.28, 15.4, 15.82],
  [16.18, 16.98, 17.34, 17.52, 17.86, 18.34, 18.46, 18.69, 18.85, 19.16],
  [19.44, 20.06, 20.28, 20.58, 20.7, 20.87, 21.1, 21.32, 21.6, 21.86, 21.98, 23.29, 23.81, 24.48],
  [24.6, 24.67, 24.77, 24.83, 24.88, 24.93, 25.02, 25.09, 25.14, 25.24, 25.29],
  [25.36, 26.08, 26.26, 26.62, 27.08, 27.2, 27.37, 27.5, 27.74, 28.06, 28.5, 29.02, 29.32],
  [29.42, 29.75, 30.28],
  [31.01, 31.06, 31.58, 32.18, 32.34, 32.48, 32.84, 33.28, 33.8],
  [33.96, 34.33, 34.94, 35.2, 35.5, 35.72, 36.12],
  [36.34, 37.08, 37.44, 37.8, 38.24, 38.34],
  [38.74, 39.4, 40.08, 40.3, 40.4, 40.56, 40.9, 40.96, 41.29, 41.63, 42.01, 42.14],
  [42.48, 42.86, 43.2, 43.38, 43.84, 44.02, 44.26, 44.52, 44.64, 44.88, 45.28, 45.72, 45.88, 46.08, 46.18],
  [46.69, 46.74, 46.79, 47.26, 48.12],
  [48.4, 48.88, 49.3, 49.52, 49.58, 49.84, 50.16],
  [50.5, 50.55, 51.04, 51.4, 51.71, 52.06, 52.48, 52.62, 52.8]];
const VOICE_END = 53.0, DURATION = 54.4;
