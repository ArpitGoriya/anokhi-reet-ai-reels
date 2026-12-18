// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', '*Husband* ko laga main roz naye lehenge *khareed* rahi hoon…', 10],
  ['c2', 'Kyunki har dusre din darwaze pe koi *shopping bag* de ke jaata tha.', 13],
  ['c3', 'Aur *sach* kya tha… *end tak* dekho.', 7],
  ['c4', '*Monday* ko ek bag. *Wednesday* ko ek aur. *Friday* ko phir.', 11],
  ['c5', 'Har bag mein *ek lehenga.*', 5],
  ['c6', 'Karan ne apna *credit card* statement check kiya… *do baar.*', 10],
  ['c7', 'Phir Mummy ji se bola, "Mummy, ghar ka *budget* doob jayega."', 11],
  ['c8', 'Ek raat *himmat* karke poocha, "Pooja… ye sab *kitne* ka hai?"', 11],
  ['c9', 'Aapke ghar mein bhi koi har *bag* dekh ke *darr* jaata hai? *Comment* mein batao!', 15],
  ['c10', 'Maine *ek bag* khola…', 4],
  ['c11', '*Wine lehenga.* Mera hi. *Shaadi* wala.', 6],
  ['c12', 'Ye *khareede nahi* the… *wapas* aa rahe the.', 8],
  ['c13', 'Mere lehenge ek *app* pe *rent* pe jaate hain… aur shaadi ke baad *laut* aate hain.', 16],
  ['c14', 'Kisi aur ki shaadi mein mera lehenga… aur *kamaai meri.*', 10],
  ['c15', 'Karan ne credit card *wapas jeb* mein rakha… *lambi saans* li.', 11],
  ['c16', 'Phir bola, "Toh mera *kurta* bhi daal de… ab *doosron ke husband* darein!"', 13],
  ['c17', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c18', 'Apne outfits *rent* pe dekar kamana hai?', 7],
  ['c19', 'Comment karo *RENT.* Aur husband ko *tag* karo.', 8],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 143 of 181 words matched), voice female-hb-take1-tight.mp3.
const STARTS = [0.00, 2.88, 6.22, 8.52, 12.25, 14.24, 17.13, 20.70, 25.03, 28.62, 30.22, 32.92, 35.21, 39.16, 42.34, 45.92, 49.88, 51.78, 53.97];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.0, 0.78, 0.83, 1.06, 1.28, 1.4, 1.59, 1.93, 2.27, 2.51],
  [2.75, 3.2, 3.46, 3.88, 4.06, 4.5, 4.6, 4.72, 5.07, 5.24, 5.37, 5.5, 5.72],
  [5.86, 6.21, 6.7, 6.9, 7.1, 7.8, 7.86],
  [8.18, 9.1, 9.24, 9.44, 9.98, 10.34, 10.48, 10.74, 11.32, 11.52, 11.68],
  [12.02, 12.7, 13.04, 13.28, 13.54],
  [13.92, 14.24, 14.62, 14.74, 15.04, 15.25, 15.67, 15.92, 16.14, 16.58],
  [16.92, 17.04, 17.51, 17.76, 17.94, 18.42, 18.76, 19.14, 19.28, 19.58, 19.82],
  [20.46, 20.92, 21.18, 21.3, 21.68, 22.05, 22.78, 23.11, 23.72, 24.3, 24.5],
  [24.68, 25.66, 25.82, 25.94, 26.0, 26.07, 26.13, 26.2, 26.76, 26.86, 27.04, 27.32, 27.67, 27.72, 28.02],
  [28.3, 29.2, 29.4, 29.62],
  [30.22, 30.6, 31.26, 31.62, 32.12, 32.36],
  [32.91, 33.26, 33.68, 33.86, 34.02, 34.14, 34.41, 34.88],
  [35.36, 35.66, 36.06, 36.3, 36.62, 36.8, 37.12, 37.24, 37.4, 37.54, 37.86, 38.16, 38.3, 38.42, 38.72, 39.03],
  [39.4, 39.6, 39.88, 40.02, 40.32, 40.5, 40.82, 41.18, 41.4, 41.78],
  [42.33, 42.94, 43.02, 43.24, 43.52, 43.64, 43.95, 44.26, 44.57, 44.94, 45.32],
  [45.92, 45.97, 46.56, 47.04, 47.46, 47.76, 47.88, 48.1, 48.2, 48.56, 48.94, 49.02, 49.34],
  [49.83, 49.88, 50.16, 50.52, 51.34],
  [51.6, 52.26, 52.52, 52.9, 53.1, 53.22, 53.58],
  [53.97, 54.28, 54.44, 54.86, 55.12, 55.52, 55.66, 55.86]];
const VOICE_END = 56.1, DURATION = 57.5;
