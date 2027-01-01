// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
// Times set by hand from the pauses in the voice.
const CHUNKS = [
  ['c1', '*Bhai ki shaadi…* kal! Aur mere lehenge ka *blouse…* fit hi *nahi* hua!', 13],
  ['c2', '*Darzi* ko phone kiya. Bole, "*Kal* dekhte hain."', 8],
  ['c3', 'Kal?! Kal toh *shaadi* hai!', 5],
  ['c4', 'Mummy boli, "Maine kaha tha, pehle *trial* le le!"', 9],
  ['c5', 'Aapke saath bhi kabhi, *darzi* ne last minute pe *dhokha* diya hai? *Comment* karo!', 14],
  ['c6', 'Raat ko ek *app* pe dekha… ek *peach* lehenga, *mere size* ka!', 12],
  ['c7', 'Subah *trial* liya… *perfect fit!*', 5],
  ['c8', 'Shaadi mein sab bole, "Wah, *kitna achha* fit hai!"', 9],
  ['c8b', 'Bas *main hi* jaanti thi, *poori kahani!*', 7],
  ['c9', 'Aur woh *purana* lehenga? Blouse *theek* karwaya,', 7],
  ['c9b', 'aur *list* kar diya. Kisi aur ke *size* ka hai… unke *kaam* aayega!', 13],
  ['c10', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c11', 'Outfit chahiye, ya apna *list* karna hai?', 7],
  ['c12', 'Plans *₹49* se shuru!', 5],
  ['c13', 'Comment karo *RENT.*', 3],
  ['c14', 'Aur ye reel us *dost* ko bhejo, jiska *darzi* bhi aisa hai!', 12],
];

const STARTS = [0, 5.07, 7.52, 9.42, 12.28, 15.93, 20.13, 22.34, 25.38, 27.59, 30.05, 33.36, 35.14, 37.25, 39.32, 40.36];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.31, 0.59, 0.8, 1.35, 1.83, 2.04, 2.4, 2.82, 3.03, 3.92, 4.11, 4.25, 4.48],
  [5.07, 5.34, 5.46, 5.69, 6.14, 6.61, 6.75, 6.96],
  [7.52, 8.1, 8.29, 8.49, 8.81],
  [9.42, 9.74, 10.25, 10.6, 10.8, 11.0, 11.24, 11.54, 11.69],
  [12.28, 12.52, 12.71, 12.85, 13.08, 13.42, 13.56, 13.79, 14.13, 14.27, 14.5, 14.74, 15.27, 15.57],
  [15.93, 16.16, 16.33, 16.51, 16.74, 16.91, 17.71, 17.9, 18.27, 18.99, 19.27, 19.55],
  [20.13, 20.35, 20.6, 21.3, 21.79],
  [22.34, 22.61, 22.82, 22.98, 23.61, 24.29, 24.54, 24.8, 24.97],
  [25.38, 25.57, 25.82, 26.01, 26.39, 26.8, 27.05],
  [27.59, 27.74, 27.89, 28.23, 28.88, 29.24, 29.44],
  [30.05, 30.17, 30.37, 30.48, 31.06, 31.26, 31.38, 31.5, 31.7, 31.82, 32.29, 32.53, 32.73],
  [33.36, 33.5, 33.65, 34.25, 34.64],
  [35.14, 35.55, 36.12, 36.24, 36.44, 36.65, 36.85],
  [37.25, 37.64, 38.04, 38.37, 38.57],
  [39.32, 39.67, 39.84],
  [40.36, 40.51, 40.65, 40.9, 41.05, 41.34, 41.49, 41.96, 42.21, 42.51, 42.63, 42.8]];
const VOICE_END = 43, DURATION = 45;
