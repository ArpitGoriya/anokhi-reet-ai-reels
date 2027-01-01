// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Shaadi ke baad sasural aayi… aur mujhe mili *sirf ek almari!*', 11],
  ['c2', 'Aur mere saath aaye… *chhe suitcase,* chaalis *outfits!*', 8],
  ['c3', 'Karan bola, "Meri *teen shirts* bhi yahin rehti hain… thodi *jagah* chhod dena."', 13],
  ['c4', 'Maine lehenge *thoonse…* par almari ka darwaza *band hi nahi* hua!', 11],
  ['c5', 'Saas hanske boli, "Bahu, ye *almari* hai ya *godown?*"', 9],
  ['c6', 'Shaadi ke baad aapke saath kitne *suitcase* gaye the? *Comment* mein batao!', 12],
  ['c7', 'Phir maine *gina…* chaalis mein se *pachchees* outfits sirf *ek baar* pehne the!', 13],
  ['c8', 'Toh maine ek *app* pe sab *rent* ke liye *list* kar diye.', 12],
  ['c9', 'Ab outfits *rent* pe jaate hain… aur almari mein *jagah* bhi ho gayi!', 13],
  ['c10', 'Karan bola, "*Dekha?* Ab meri *teen shirts* ko bhi jagah mil gayi!"', 12],
  ['c11', 'Tabhi Saas ne apni *almari* kholi… aur *sarees* gir padi!', 10],
  ['c12', '"Bahu… meri bhi *list* kar de!"', 6],
  ['c13', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c14', '*Aap bhi* apne outfits *list* karo…', 6],
  ['c15', 'Plans *₹49* se shuru!', 5],
  ['c16', 'Comment karo *RENT.*', 3],
  ['c17', 'Aur ye reel *nayi dulhan* dost ko *bhejo!*', 8],
];

const STARTS = [0, 4.12, 7.97, 11.66, 15.4, 18.69, 21.82, 26.23, 28.87, 31.84, 35.14, 38.71, 40.44, 42.4, 44.06, 45.7, 46.75];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.25, 0.55, 0.73, 0.97, 1.39, 1.85, 2.01, 2.29, 2.56, 3.11, 3.29],
  [4.12, 4.27, 4.53, 4.73, 5.26, 5.53, 6.59, 7.0],
  [7.97, 8.16, 8.75, 9.0, 9.16, 9.45, 9.58, 9.78, 9.99, 10.51, 10.73, 10.88, 11.06],
  [11.66, 12.01, 12.36, 13.24, 13.38, 13.72, 13.87, 14.25, 14.44, 14.59, 14.83],
  [15.4, 15.61, 15.94, 16.48, 16.84, 17.02, 17.45, 17.63, 17.81],
  [18.69, 18.92, 19.06, 19.25, 19.48, 19.67, 19.95, 20.36, 20.5, 20.89, 21.15, 21.28],
  [21.82, 21.96, 22.18, 22.8, 23.2, 23.47, 24.02, 24.42, 25.03, 25.29, 25.4, 25.54, 25.72],
  [26.23, 26.38, 26.69, 26.84, 27.05, 27.2, 27.35, 27.61, 27.76, 27.97, 28.22, 28.37],
  [28.87, 28.99, 29.32, 29.53, 29.65, 29.85, 30.38, 30.5, 30.78, 30.93, 31.09, 31.21, 31.33],
  [31.84, 32.02, 32.49, 33.23, 33.35, 33.56, 33.72, 34.0, 34.13, 34.25, 34.41, 34.58],
  [35.14, 35.37, 35.59, 35.76, 36.04, 36.44, 37.16, 37.32, 37.78, 37.99],
  [38.71, 39.33, 39.55, 39.68, 39.91, 40.04],
  [40.44, 40.64, 40.84, 41.46, 41.88],
  [42.4, 42.54, 42.68, 42.92, 43.29, 43.53],
  [44.06, 44.36, 44.66, 44.9, 45.05],
  [45.7, 46.09, 46.29],
  [46.75, 46.91, 47.07, 47.34, 47.5, 47.88, 48.2, 48.36]];
const VOICE_END = 48.7, DURATION = 50.6;
