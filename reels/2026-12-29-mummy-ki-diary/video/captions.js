// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', 'Meri Mummy ke paas ek *diary* hai… jisme likha hai, maine *kaunsa outfit* kis shaadi mein pehna!', 17],
  ['c2', '*Peela sharara,* Mausi ki beti ki haldi.', 7],
  ['c3', '*Laal lehenga,* Chachu ki shaadi.', 5],
  ['c4', '*Peach suit,* Bua ke bete ki sagai.', 7],
  ['c5', 'Taaki main kabhi same rishtedaaron ke saamne *repeat* na karun.', 10],
  ['c6', 'Aapki *Mummy* bhi aisa *hisaab* rakhti hain? *Comment* mein batao!', 10],
  ['c7', 'Phir ek din Mummy ne *diary* khol ke kaha…', 9],
  ['c8', '"Riya, teri almari ka *har outfit* kisi na kisi ne dekh liya hai. Ab ek bhi *naya* nahi bacha!"', 19],
  ['c9', 'Diary ka *aakhri panna* bhar gaya tha.', 7],
  ['c10', 'Maine socha… jo outfits hamare rishtedaaron ne dekh liye, woh *kisi aur ke liye toh naye hain!*', 17],
  ['c11', 'Maine saare *ek app* pe *list* kar diye.', 8],
  ['c12', 'Aur *ek mahine baad,* Mummy ne diary mein ek *naya column* banaya…', 12],
  ['c13', '*"Kamaai!"* Peela sharara, *booked.* Laal lehenga, *booked.*', 7],
  ['c14', 'Mummy boli, "Ab ye diary repeat ka nahi… *kamaai ka hisaab* rakhegi!"', 12],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Apne outfits *rent* pe dekar kamana hai? Comment karo *RENT.*', 10],
  ['c17', 'Aur ye reel… *Mummy ko bhejo!*', 6],
];

const STARTS = [0, 6.13, 8.39, 10.34, 12.49, 15.74, 18.54, 20.83, 26.05, 28.67, 33.53, 35.92, 39.4, 43.09, 47.05, 49.03, 52.37];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.32, 0.65, 1.06, 1.26, 1.53, 1.73, 2.13, 2.85, 3.17, 3.4, 3.82, 4.13, 4.44, 4.8, 5.01, 5.26, 5.47],
  [6.13, 6.45, 6.95, 7.19, 7.34, 7.58, 7.72],
  [8.39, 8.67, 9.2, 9.48, 9.65],
  [10.34, 10.72, 11.24, 11.41, 11.54, 11.75, 11.88],
  [12.49, 12.75, 12.96, 13.18, 13.44, 14.07, 14.23, 14.55, 14.92, 15.07],
  [15.74, 15.96, 16.23, 16.36, 16.53, 16.8, 17.02, 17.59, 17.86, 17.99],
  [18.54, 18.73, 18.88, 19.07, 19.36, 19.51, 19.8, 20.0, 20.14],
  [20.83, 21.4, 21.67, 22.04, 22.21, 22.37, 22.74, 23.01, 23.17, 23.44, 23.6, 23.82, 24.09, 24.45, 24.61, 24.76, 24.92, 25.13, 25.39],
  [26.05, 26.46, 26.67, 27.15, 27.56, 27.76, 28.04],
  [28.67, 28.94, 29.63, 29.78, 30.17, 30.46, 31.05, 31.2, 31.39, 31.93, 32.08, 32.32, 32.47, 32.62, 32.81, 32.96, 33.11],
  [33.53, 33.89, 34.19, 34.37, 34.61, 34.79, 35.09, 35.27],
  [35.92, 36.13, 36.33, 36.75, 37.33, 37.6, 37.74, 38.01, 38.19, 38.33, 38.51, 38.82],
  [39.4, 40.25, 40.54, 40.94, 41.71, 41.93, 42.31],
  [43.09, 43.37, 44.0, 44.18, 44.31, 44.58, 44.9, 45.03, 45.65, 45.89, 46.03, 46.31],
  [47.05, 47.21, 47.36, 47.96, 48.31],
  [49.03, 49.27, 49.67, 49.91, 50.06, 50.3, 50.59, 51.14, 51.54, 51.73],
  [52.37, 52.47, 52.57, 53.16, 53.42, 53.55]];
const VOICE_END = 54.07, DURATION = 55.3;
