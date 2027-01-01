// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Naye saal pe Mummy ne *almari saaf* ki…', 8],
  ['c1b', 'aur mera *mehenga lehenga bartan-wali* ko de rahi thi!', 10],
  ['c2', 'Subah subah Mummy ka *naya rule* aaya,', 7],
  ['c2b', '"Naya saal, *nayi almari!*', 4],
  ['c2c', 'Jo saal bhar nahi pehna, *sab bahar!*"', 7],
  ['c3', 'Aur unki list mein… *mere lehenge* bhi the.', 8],
  ['c4', 'Tabhi neeche se awaaz aayi, "Purane kapde do, *naye bartan* lo!"', 11],
  ['c5', 'Main *neeche bhaagi…*', 3],
  ['c5b', 'Mummy mera *peach lehenga* ek *steel ke dabbe* ke badle de rahi thi!', 13],
  ['c6', 'Mummy boli, "Saal bhar se pada hai! Kam se kam *dabba* toh kaam aayega!"', 14],
  ['c7', 'Aapki Mummy ne kabhi aapki koi cheez *bartan ke badle* di hai? *Comment* mein batao!', 15],
  ['c8', 'Maine lehenga *chheena…* aur Mummy ko phone dikhaya.', 8],
  ['c9', '"Ye ek *app* pe *rent* pe jaata hai… aur iski *booking* bhi aati hai!"', 14],
  ['c10', 'Mummy ne *dabba* dekha… phir *lehenga* dekha…', 7],
  ['c11', '"*Booking?!* Aur main ise *dabbe* ke badle de rahi thi?!"', 10],
  ['c12', 'Bartan-wali aunty boli, "Didi… meri *shaadi wali saree* bhi daal do na!"', 13],
  ['c13', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c14', '*Aap bhi* apne outfits *list* karo…', 6],
  ['c15', 'Plans *₹49* se shuru!', 5],
  ['c16', 'Bartan ke badle *mat do!*', 5],
  ['c17', 'Comment karo *RENT.*', 3],
  ['c18', 'Aur ye reel *Mummy* ko *bhejo!*', 6],
];

const STARTS = [0, 2.48, 5.65, 7.59, 9.32, 11.5, 14.08, 17.92, 18.95, 22.53, 25.84, 29.5, 32.19, 35.47, 37.89, 40.84, 44.92, 46.8, 48.47, 50.11, 51.71, 52.82];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.25, 0.42, 0.65, 0.81, 1.15, 1.32, 1.72, 2.0],
  [2.48, 2.66, 2.97, 3.34, 3.71, 4.07, 4.38, 4.56, 4.75, 4.99],
  [5.65, 5.89, 6.14, 6.43, 6.58, 6.77, 7.02],
  [7.59, 7.97, 8.53, 8.7],
  [9.32, 9.47, 9.68, 9.83, 10.09, 10.45, 10.66],
  [11.5, 11.64, 11.87, 12.1, 12.67, 13.0, 13.4, 13.6],
  [14.08, 14.31, 14.6, 14.78, 15.13, 15.5, 15.99, 16.36, 16.7, 16.91, 17.34],
  [17.92, 18.15, 18.44],
  [18.95, 19.32, 19.76, 20.05, 20.34, 20.48, 20.77, 20.92, 21.21, 21.35, 21.59, 21.74, 21.93],
  [22.53, 22.79, 23.33, 23.53, 23.66, 23.78, 23.99, 24.37, 24.49, 24.6, 24.72, 24.95, 25.07, 25.22],
  [25.84, 26.08, 26.37, 26.51, 26.7, 26.94, 27.13, 27.37, 27.65, 27.8, 28.04, 28.18, 28.7, 28.97, 29.11],
  [29.5, 29.86, 30.22, 30.94, 31.07, 31.32, 31.44, 31.69],
  [32.19, 32.4, 32.55, 32.76, 32.92, 33.17, 33.33, 33.59, 34.0, 34.13, 34.33, 34.67, 34.79, 34.96],
  [35.47, 35.75, 35.89, 36.17, 36.81, 36.97, 37.22],
  [37.89, 38.82, 38.97, 39.16, 39.35, 39.64, 39.79, 40.03, 40.18, 40.37],
  [40.84, 41.15, 41.4, 41.7, 42.34, 42.93, 43.16, 43.39, 43.61, 43.89, 44.02, 44.21, 44.34],
  [44.92, 45.11, 45.29, 45.85, 46.27],
  [46.8, 46.94, 47.09, 47.33, 47.71, 47.95],
  [48.47, 48.81, 49.16, 49.44, 49.62],
  [50.11, 50.47, 50.65, 50.94, 51.12],
  [51.71, 52.1, 52.3],
  [52.82, 52.94, 53.07, 53.27, 53.52, 53.64]];
const VOICE_END = 53.9, DURATION = 55.8;
