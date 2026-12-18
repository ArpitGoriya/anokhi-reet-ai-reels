// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Shaadi mein sab *dulhan ki behen* ke lehenge ki *tareef* kar rahe the…', 13],
  ['c2', '"Kitna *royal* hai!" "Aisa kaam aajkal *kahan* milta hai?"', 9],
  ['c3', 'Aur main dekh ke *shock* ho gayi.', 7],
  ['c4', 'Kyunki wo lehenga… *meri Mummy* ka tha.', 7],
  ['c5', '*Pachchees saal* pehle Mummy ki *shaadi* ka lehenga.', 8],
  ['c6', 'Saalon se *trunk* mein. Mummy kehti thi, "Ab kaun pehnega aise *purane design?*"', 13],
  ['c7', 'Pichle mahine maine use ek *app* pe *rent* ke liye list kiya tha.', 13],
  ['c8', 'Aur aaj wo ek shaadi ka sabse *royal look* ban gaya tha.', 12],
  ['c9', 'Aapke ghar mein bhi Mummy ka koi *purana lehenga* ya saree hai? *Comment* mein batao!', 15],
  ['c10', 'Maine *chupke se* photo kheenchi… aur *Mummy* ko bheji.', 9],
  ['c11', 'Mummy ka jawab aaya… ek *voice note.*', 7],
  ['c12', '"Kaun bolta tha *purana design?* Ab *dekho!*"', 7],
  ['c13', 'Aur ek message: "Meri *teen aur sarees* bhi trunk mein hain. *Sab daal de.*"', 14],
  ['c14', '*Purana* lehenga… *naya rutba.*', 4],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Apne ya *Mummy ke* outfits *rent* pe dene hain?', 9],
  ['c17', 'Comment karo *RENT.* Aur Mummy ko ye reel *bhejo.*', 9],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 151 of 161 words matched), voice female-ml-take1-tight.mp3.
const STARTS = [0.00, 3.49, 6.59, 8.67, 11.38, 14.45, 18.77, 21.94, 25.35, 29.12, 31.89, 34.07, 36.62, 40.57, 42.60, 44.63, 46.87];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.27, 0.72, 1.0, 1.2, 1.5, 1.64, 1.84, 1.96, 2.24, 2.36, 2.68, 2.82, 2.98],
  [3.1, 3.84, 4.26, 4.8, 5.06, 5.26, 5.54, 5.86, 6.16],
  [6.26, 6.59, 6.64, 7.13, 7.33, 7.69, 7.89],
  [8.14, 8.96, 9.14, 9.6, 9.96, 10.64, 10.8],
  [10.98, 11.76, 12.16, 12.54, 13.02, 13.16, 13.56, 13.7],
  [14.08, 14.86, 15.06, 15.32, 15.8, 15.85, 16.26, 16.38, 16.78, 17.12, 17.52, 17.74, 18.08],
  [18.46, 19.1, 19.42, 19.72, 19.92, 20.06, 20.28, 20.64, 20.74, 20.86, 21.02, 21.22, 21.43],
  [21.94, 21.99, 22.48, 22.62, 22.8, 23.12, 23.3, 23.84, 24.28, 24.46, 24.64, 24.84],
  [25.0, 25.66, 25.82, 25.98, 26.04, 26.28, 26.44, 26.54, 26.92, 27.24, 27.36, 27.66, 28.14, 28.19, 28.52],
  [29.06, 29.36, 29.78, 29.92, 30.2, 30.74, 30.79, 31.16, 31.28],
  [31.89, 31.94, 32.26, 32.62, 33.05, 33.1, 33.5],
  [34.07, 34.12, 34.62, 34.74, 35.1, 35.7, 35.88],
  [36.62, 36.67, 36.72, 37.18, 37.94, 38.14, 38.5, 38.88, 38.98, 39.26, 39.46, 39.76, 39.92, 40.14],
  [40.57, 41.0, 41.36, 41.94],
  [42.6, 42.65, 42.7, 43.14, 44.02],
  [44.63, 44.96, 45.1, 45.38, 45.5, 45.88, 46.08, 46.2, 46.42],
  [46.87, 46.92, 47.4, 48.12, 48.17, 48.54, 48.64, 48.74, 48.98]];
const VOICE_END = 49.3, DURATION = 50.7;
