// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Shaadi ke baad sasural aayi… aur mujhe mili *sirf ek almari!*', 11],
  ['c2', 'Aur mere saath aaye… *chhe suitcase,* bees *outfits!*', 8],
  ['c3', 'Karan bola, "Meri *teen shirts* bhi yahin rehti hain… thodi *jagah* chhod dena."', 13],
  ['c4', 'Maine lehenge *thoonse…* par almari ka darwaza *band hi nahi* hua!', 11],
  ['c5', 'Saas hanske boli, "Bahu, ye *almari* hai ya *godown?*"', 9],
  ['c6', 'Shaadi ke baad aapke saath kitne *suitcase* gaye the? *Comment* mein batao!', 12],
  ['c7', 'Phir maine *gina…* bees mein se *pandrah* outfits sirf *ek baar* pehne the!', 13],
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

const STARTS = [0, 4.47, 8.58, 12.69, 16.59, 20.32, 23.79, 28.35, 31.21, 34.77, 38.03, 41.5, 43.57, 45.68, 47.22, 48.86, 50.23];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.22, 0.53, 0.71, 0.96, 1.39, 2.08, 2.29, 2.64, 2.99, 3.47, 3.68],
  [4.47, 4.66, 4.97, 5.22, 5.95, 6.19, 7.16, 7.49],
  [8.58, 8.89, 9.4, 9.69, 9.88, 10.22, 10.37, 10.61, 10.85, 11.33, 11.61, 11.79, 12.02],
  [12.69, 13.09, 13.5, 14.2, 14.37, 14.78, 14.95, 15.41, 15.64, 15.81, 16.1],
  [16.59, 16.91, 17.39, 18.05, 18.45, 18.65, 19.12, 19.32, 19.53],
  [20.32, 20.6, 20.77, 20.99, 21.27, 21.5, 21.83, 22.34, 22.51, 22.93, 23.21, 23.35],
  [23.79, 24.01, 24.35, 25.12, 25.39, 25.65, 25.99, 26.34, 26.75, 27.24, 27.41, 27.63, 27.91],
  [28.35, 28.5, 28.81, 28.96, 29.17, 29.45, 29.61, 29.89, 30.05, 30.27, 30.54, 30.71],
  [31.21, 31.38, 31.85, 32.14, 32.31, 32.6, 33.17, 33.32, 33.68, 33.88, 34.08, 34.23, 34.39],
  [34.77, 35.02, 35.6, 36.15, 36.28, 36.5, 36.67, 36.97, 37.1, 37.23, 37.4, 37.57],
  [38.03, 38.28, 38.53, 38.71, 39.02, 39.45, 40.0, 40.17, 40.68, 40.91],
  [41.5, 42.27, 42.53, 42.69, 42.96, 43.12],
  [43.57, 43.78, 43.98, 44.61, 45.02],
  [45.68, 45.8, 45.93, 46.13, 46.46, 46.67],
  [47.22, 47.55, 47.89, 48.17, 48.34],
  [48.86, 49.37, 49.63],
  [50.23, 50.38, 50.54, 50.8, 50.95, 51.31, 51.62, 51.77]];
const VOICE_END = 52.1, DURATION = 54.0;
