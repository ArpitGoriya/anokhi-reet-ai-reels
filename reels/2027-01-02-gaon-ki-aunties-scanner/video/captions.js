// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Gaon mein *bhai ki shaadi…* aur gaon ki aunties ka *scanner!*', 11],
  ['c2', 'Shehar wali ladki *kya pehnegi…* sab yahi *dekhne* baithi thi!', 10],
  ['c3', 'Main *jeans* mein utri… aur teeno aunties ne ek saath *sar hilaaya!*', 12],
  ['c4', 'Aur mere paas jo lehenga tha… wo *shehar ki party* wala tha. Gaon ke liye *nahi!*', 16],
  ['c5', 'Aap kabhi *gaon ki shaadi* mein gaye ho? Aunties ne *kya bola?* Comment mein batao!', 15],
  ['c6', 'Toh maine ek *app* pe paas ke shehar ki *dukaan* se,', 11],
  ['c6b', 'traditional *laal gold* lehenga *rent* kiya.', 6],
  ['c7', 'Shaadi mein *entry* li… aur scanner *green!*', 7],
  ['c8', 'Ek aunty boli, "*Shehar* wali hai… par *sanskar* gaon wale hain!"', 11],
  ['c9', 'Aur *Dadi* ne sabko bataya, "Meri *poti* hai!"', 8],
  ['c10', 'Jaate waqt aunty ne poocha, "Is app pe *hum bhi* apni *sarees* daal sakte hain?"', 15],
  ['c11', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c12', 'Outfit chahiye, ya apna *list* karna hai?', 7],
  ['c13', 'Plans *₹49* se shuru!', 5],
  ['c14', 'Comment karo *RENT.*', 3],
  ['c15', 'Aur ye reel apni *cousin* ko *bhejo!*', 7],
];

const STARTS = [0, 3.95, 6.94, 10.54, 14.3, 18.01, 20.99, 23.22, 25.92, 29.4, 31.81, 35.7, 37.35, 39.43, 41.13, 42.35];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.26, 0.55, 0.79, 1.02, 1.19, 1.95, 2.11, 2.38, 2.54, 2.97, 3.13],
  [3.95, 4.15, 4.41, 4.71, 4.97, 5.64, 5.79, 5.98, 6.27, 6.52],
  [6.94, 7.13, 7.41, 7.6, 8.23, 8.38, 8.68, 9.08, 9.23, 9.38, 9.58, 9.78],
  [10.54, 10.68, 10.92, 11.11, 11.26, 11.54, 11.96, 12.1, 12.29, 12.43, 12.72, 12.95, 13.32, 13.54, 13.67, 13.84],
  [14.3, 14.45, 14.64, 14.88, 15.03, 15.27, 15.47, 15.62, 16.07, 16.41, 16.54, 16.75, 17.2, 17.48, 17.62],
  [18.01, 18.21, 18.6, 18.8, 19.06, 19.26, 19.52, 19.72, 19.98, 20.18, 20.58],
  [20.99, 21.62, 21.84, 22.1, 22.42, 22.68],
  [23.22, 23.49, 23.71, 24.04, 24.6, 24.79, 25.28],
  [25.92, 26.09, 26.42, 26.99, 27.21, 27.43, 27.91, 28.05, 28.42, 28.66, 28.89],
  [29.4, 29.57, 29.86, 30.03, 30.32, 30.86, 31.15, 31.39],
  [31.81, 32.08, 32.4, 32.72, 32.88, 33.53, 33.69, 33.84, 33.96, 34.08, 34.2, 34.4, 34.75, 34.91, 35.1],
  [35.7, 35.85, 35.99, 36.47, 36.85],
  [37.35, 37.75, 38.3, 38.43, 38.64, 38.85, 39.06],
  [39.43, 39.78, 40.13, 40.42, 40.59],
  [41.13, 41.61, 41.84],
  [42.35, 42.48, 42.61, 42.83, 43.05, 43.35, 43.48]];
const VOICE_END = 43.8, DURATION = 45.8;
