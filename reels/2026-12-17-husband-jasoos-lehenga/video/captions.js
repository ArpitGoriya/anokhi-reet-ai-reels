// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Husband ko laga main *doosri shaadi* ki planning kar rahi hoon…', 11],
  ['c2', 'Sirf isliye kyunki main apna *shaadi wala lehenga* baar baar nikaal rahi thi.', 13],
  ['c3', 'Aur *sach* kya tha… *end tak* dekho.', 7],
  ['c4', 'Raat ko almari kholi, *lehenga* nikaala, *aaine* ke saamne khadi hui…', 11],
  ['c5', '*Karan* ne *darwaze* se dekha.', 5],
  ['c6', 'Phir *har din…* lehenga bahar, *photo* kheencho, phone pe *muskurao.*', 10],
  ['c7', 'Karan seedha *Mummy ji* ke paas gaya, "Mummy, ye kuch toh *chhupa* rahi hai."', 14],
  ['c8', 'Agli raat *dono* darwaze ke peeche *chhup ke* dekh rahe the.', 11],
  ['c9', 'Aapke ghar mein bhi koi aisa *jasoos* hai? Comment mein batao!', 11],
  ['c10', 'Aakhir Karan se raha nahi gaya. "*Ye sab kya hai?!*"', 10],
  ['c11', 'Maine *phone* dikhaya…', 3],
  ['c12', 'Ek *app* pe mera lehenga… aur *teen bookings.*', 8],
  ['c13', '*Ek baar* pehna lehenga… ab *har mahine* kisi ki shaadi mein jaata hai.', 13],
  ['c14', 'Karan *chup…* aur Mummy ji ne *chashma* upar kiya aur bolin,', 11],
  ['c15', '"Bahu… *mera wala bhi* daal de."', 6],
  ['c16', 'Aur maine Karan se kaha, "Pichli baar tumne *sherwani* se daraya tha… ab *hisaab barabar.*"', 15],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Apne outfits *rent* pe dekar *kamana* hai? Comment karo *RENT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 142 of 174 words matched), voice female-hj-take1-tight.mp3.
const STARTS = [0.00, 3.25, 6.82, 8.98, 12.63, 14.12, 17.67, 21.22, 24.03, 26.95, 29.99, 31.36, 34.17, 37.53, 40.83, 42.91, 47.64, 49.35];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.25, 0.64, 0.8, 1.04, 1.44, 1.82, 2.06, 2.18, 2.48, 2.64, 2.78],
  [3.0, 3.12, 3.48, 3.95, 4.2, 4.5, 4.84, 5.08, 5.38, 5.76, 5.94, 6.22, 6.34],
  [6.5, 6.86, 7.26, 7.5, 7.66, 8.38, 8.56],
  [8.99, 9.44, 9.58, 9.9, 10.22, 10.72, 11.06, 11.56, 11.68, 11.92, 12.1],
  [12.24, 12.9, 13.08, 13.46, 13.58],
  [13.78, 14.3, 14.56, 14.78, 15.34, 15.46, 15.84, 16.23, 16.61, 16.82],
  [17.5, 17.76, 18.09, 18.47, 18.68, 18.82, 18.94, 19.29, 19.8, 19.94, 20.18, 20.3, 20.53, 20.72],
  [21.26, 21.58, 21.84, 22.18, 22.66, 22.76, 22.88, 23.13, 23.32, 23.48, 23.58],
  [24.04, 24.54, 24.66, 24.84, 24.89, 25.0, 25.25, 25.62, 26.01, 26.06, 26.4],
  [26.95, 27.56, 27.82, 27.98, 28.28, 28.48, 28.94, 29.06, 29.22, 29.52],
  [30.03, 30.34, 30.54],
  [31.19, 31.6, 31.94, 32.12, 32.46, 32.78, 33.1, 33.46],
  [33.84, 34.42, 34.6, 34.88, 35.22, 35.56, 35.8, 36.32, 36.48, 36.53, 36.76, 36.9, 37.12],
  [37.57, 37.62, 38.6, 38.72, 39.02, 39.19, 39.35, 39.65, 39.86, 40.1, 40.24],
  [40.87, 41.3, 42.0, 42.2, 42.32, 42.54],
  [42.93, 43.26, 43.52, 43.78, 43.94, 44.32, 44.74, 44.86, 45.21, 45.66, 45.78, 46.06, 46.43, 46.48, 46.88],
  [47.68, 47.73, 47.78, 48.49, 49.09],
  [49.5, 49.84, 50.26, 50.48, 50.56, 50.78, 51.12, 51.52, 51.57, 52.02]];
const VOICE_END = 52.5, DURATION = 54.0;
