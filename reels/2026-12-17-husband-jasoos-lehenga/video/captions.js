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
  ['c16', 'Aur maine Karan se kaha, "*Doosri shaadi* nahi… *doosri kamaai* ki planning thi."', 13],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Apne outfits *rent* pe dekar *kamana* hai? Comment karo *RENT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 135 of 172 words matched), voice female-hj-v2.mp3.
const STARTS = [0.00, 3.25, 6.82, 8.98, 12.63, 14.12, 17.67, 21.22, 24.03, 26.95, 29.99, 31.36, 34.17, 37.53, 40.83, 42.96, 47.44, 49.15];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.25, 0.64, 0.8, 1.04, 1.44, 1.82, 2.04, 2.2, 2.48, 2.64, 2.78],
  [3.0, 3.12, 3.48, 3.95, 4.2, 4.5, 4.86, 4.98, 5.76, 5.92, 5.98, 6.22, 6.34],
  [6.52, 6.86, 7.28, 7.5, 7.62, 8.03, 8.44],
  [8.99, 9.44, 9.58, 9.92, 10.22, 10.72, 11.06, 11.56, 11.68, 11.92, 12.1],
  [12.62, 12.9, 13.08, 13.46, 13.58],
  [14.06, 14.3, 14.56, 15.06, 15.34, 15.46, 15.8, 16.14, 16.49, 16.67],
  [17.28, 17.72, 18.15, 18.5, 18.68, 18.82, 19.0, 19.46, 19.78, 19.92, 20.18, 20.3, 20.53, 20.72],
  [20.92, 21.6, 21.86, 22.2, 22.66, 22.76, 22.88, 23.07, 23.21, 23.4, 23.59],
  [24.04, 24.52, 24.66, 24.84, 24.89, 24.98, 25.2, 25.62, 26.01, 26.06, 26.4],
  [26.95, 27.56, 27.82, 28.0, 28.28, 28.44, 28.7, 29.06, 29.22, 29.5],
  [29.7, 30.34, 30.54],
  [31.18, 31.23, 32.04, 32.09, 32.46, 32.8, 33.1, 33.44],
  [33.88, 34.21, 34.6, 34.9, 35.24, 35.56, 35.8, 36.16, 36.3, 36.48, 36.76, 36.9, 37.12],
  [37.57, 37.62, 38.6, 38.72, 39.01, 39.16, 39.32, 39.66, 39.88, 40.1, 40.24],
  [40.87, 41.3, 41.98, 42.2, 42.32, 42.54],
  [43.03, 43.08, 43.5, 43.74, 43.88, 44.46, 44.86, 45.18, 45.72, 46.08, 46.48, 46.6, 47.12],
  [47.48, 47.86, 48.29, 48.64, 49.0],
  [49.3, 49.64, 50.06, 50.28, 50.36, 50.58, 50.94, 51.32, 51.37, 51.84]];
const VOICE_END = 52.3, DURATION = 53.8;
