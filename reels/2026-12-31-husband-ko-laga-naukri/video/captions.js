// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', '*Husband* ko laga main chupke se *naukri* kar rahi hoon…', 10],
  ['c2', 'Kyunki main din bhar phone pe *clients* se baat karti thi!', 11],
  ['c3', 'Aur phir jo hua… *end tak* dekho!', 7],
  ['c4', '"Haan, *size M…* pandrah ko chahiye? Theek hai, *booking* ho jayegi!"', 11],
  ['c5', '*Diary* mein naam, dates… aur har hafte *payment!*', 8],
  ['c6', 'Karan Mummy se bola, "Mummy… Nisha ne *naukri join* kar li! Shayad *sharma* rahi hai batane mein."', 17],
  ['c7', 'Saas boli, "Arre waah! Toh *party* toh banti hai!"', 9],
  ['c8', 'Aur unhone… *poore khaandan* ko bula liya!', 7],
  ['c9', 'Aapke ghar mein bhi koi *bina pooche* poori planning kar leta hai? *Comment* mein batao!', 15],
  ['c10', 'Ghar aayi… cake pe likha tha, *"Congratulations on your new job, Nisha!"*', 12],
  ['c11', 'Karan bola, "Batao na… *kaunsi company?* Hum sab bahut *khush* hain!"', 11],
  ['c12', 'Maine laptop ghumaya… *Clients?* Mere lehenge *rent* karne wale.', 9],
  ['c13', 'Aur company? *Meri almari!*', 4],
  ['c14', 'Karan hans ke bola, "Matlab… teri *almari ka increment* meri company se zyada hai?"', 14],
  ['c15', 'Aur Saas apni *sarees* le aayi. "Party *cancel nahi* hogi! Ab meri sarees bhi *list* karo. Main bhi join karungi!"', 20],
  ['c16', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c17', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c18', 'Aur ye reel… *husband ko bhejo!*', 6],
];

const STARTS = [0, 2.74, 5.42, 8.32, 12.23, 16.0, 21.04, 24.04, 26.64, 30.1, 34.43, 38.13, 42.06, 44.03, 48.47, 54.42, 56.18, 59.33];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.25, 0.63, 0.78, 0.97, 1.16, 1.45, 1.59, 1.88, 2.02, 2.21],
  [2.74, 3.12, 3.32, 3.51, 3.65, 3.94, 4.09, 4.47, 4.62, 4.81, 5.05],
  [5.42, 5.7, 6.07, 6.35, 7.3, 7.52, 7.68],
  [8.32, 8.64, 9.24, 9.95, 10.28, 10.43, 11.12, 11.23, 11.48, 11.72, 11.81],
  [12.23, 12.69, 12.99, 13.37, 14.06, 14.28, 14.51, 15.05],
  [16.0, 16.24, 16.6, 16.78, 17.33, 18.0, 18.24, 18.38, 18.67, 18.91, 19.06, 19.44, 19.65, 19.89, 20.06, 20.18, 20.43],
  [21.04, 21.3, 21.98, 22.33, 22.88, 23.02, 23.29, 23.42, 23.64],
  [24.04, 24.21, 25.09, 25.33, 25.73, 25.87, 26.12],
  [26.64, 26.86, 26.99, 27.17, 27.31, 27.48, 27.7, 27.93, 28.15, 28.55, 28.68, 28.9, 29.34, 29.59, 29.72],
  [30.1, 30.38, 31.06, 31.32, 31.48, 31.74, 32.09, 32.93, 33.08, 33.32, 33.52, 33.77],
  [34.43, 34.7, 35.2, 35.55, 36.0, 36.31, 36.98, 37.11, 37.24, 37.47, 37.69],
  [38.13, 38.48, 38.89, 39.83, 40.46, 40.72, 41.03, 41.29, 41.55],
  [42.06, 42.23, 42.94, 43.25],
  [44.03, 44.26, 44.49, 44.66, 45.1, 45.79, 46.01, 46.32, 46.46, 46.9, 47.12, 47.48, 47.61, 47.97],
  [48.47, 48.66, 48.92, 49.25, 49.83, 50.02, 50.64, 50.91, 51.18, 51.37, 51.65, 51.79, 52.03, 52.47, 52.61, 52.85, 53.3, 53.45, 53.56, 53.74],
  [54.42, 54.6, 54.79, 55.37, 55.71],
  [56.18, 56.42, 56.81, 57.05, 57.2, 57.44, 57.73, 58.19, 58.59, 58.79],
  [59.33, 59.49, 59.66, 60.24, 60.57, 60.69]];
const VOICE_END = 61.21, DURATION = 62.5;
