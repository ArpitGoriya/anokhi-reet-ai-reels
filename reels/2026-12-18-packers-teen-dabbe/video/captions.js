// Caption chunks: [id, Roman Hinglish caption (*gold* words), number of script.txt words it covers]
const CHUNKS = [
  ['c1', 'Ghar *shift* kar rahi thi… aur *packers* wale bhaiya ruk gaye.', 11],
  ['c2', '"Madam, ye *teen dabbe* sirf *lehengon* ke?!"', 7],
  ['c3', 'Aur unhone jo *aage bola,* wo sunke main *soch* mein pad gayi.', 12],
  ['c4', '*Kitchen* ka ek dabba. *Books* ka ek dabba.', 8],
  ['c5', 'Aur *lehengon* ke… *teen.*', 4],
  ['c6', 'Bhaiya bole, "Madam, per dabba *charge* hai. Aur ye sab *pehente* ho?"', 12],
  ['c7', 'Maine socha… sach mein? *Pichle saal* kitne pehne?', 8],
  ['c8', 'Jawab: *ek bhi nahi.*', 4],
  ['c9', 'Naye ghar jaane se pehle maine saare lehenge ek *app* pe *rent* pe list kar diye.', 16],
  ['c10', 'Ab wo *almari* mein nahi… *shaadiyon* mein shift hote hain.', 10],
  ['c11', 'Aapke ghar shift karte waqt sabse zyada *dabbe kiske* the? *Comment* mein batao!', 13],
  ['c12', 'Naye ghar mein *ek almari…* aur *jagah hi jagah.*', 9],
  ['c13', 'Aur *Sonu bhaiya* ne jaate jaate poocha,', 7],
  ['c14', '"Madam… meri *wife* ke liye *ek dekh* lena?"', 8],
  ['c15', 'Aur woh app? *Anokhi Reet.*', 5],
  ['c16', 'Apne outfits *rent* par dekar *kamana* hai? Comment karo *RENT.*', 10],
];

// Chunk start times (s): tools/caption_timing.py (faster-whisper, 120 of 144 words matched), voice female-pd-take1-tight.mp3.
const STARTS = [0.00, 3.51, 6.30, 9.43, 11.90, 13.67, 17.58, 20.56, 22.51, 26.57, 29.25, 32.87, 35.91, 37.79, 40.09, 42.07];
// When each script word of a chunk is spoken (drives the word-by-word highlight).
const WORDS = [
  [0.29, 0.34, 0.9, 1.04, 1.22, 1.38, 1.73, 2.24, 2.4, 2.72, 3.0],
  [3.18, 3.86, 4.23, 4.28, 5.16, 5.46, 5.86],
  [6.3, 6.35, 6.74, 6.88, 7.2, 7.48, 7.88, 8.2, 8.36, 8.64, 8.76, 8.9],
  [9.04, 9.43, 9.88, 10.12, 10.4, 11.04, 11.16, 11.28],
  [11.6, 11.9, 12.48, 12.9],
  [13.3, 13.67, 14.5, 14.82, 15.22, 15.48, 15.82, 16.24, 16.29, 16.34, 16.68, 17.06],
  [17.58, 17.63, 17.95, 18.48, 18.53, 19.29, 19.72, 19.98],
  [20.56, 21.02, 21.68, 21.88],
  [22.48, 22.53, 23.06, 23.34, 23.46, 23.7, 24.1, 24.52, 24.82, 25.0, 25.22, 25.34, 25.6, 25.72, 25.94, 26.06],
  [26.24, 26.57, 26.62, 27.22, 27.34, 27.88, 28.24, 28.34, 28.58, 28.7],
  [29.25, 29.3, 29.59, 29.83, 30.03, 30.27, 30.47, 30.79, 31.03, 31.27, 31.4, 31.81, 32.18],
  [32.68, 33.2, 33.38, 33.54, 33.9, 34.62, 34.67, 35.12, 35.22],
  [35.81, 35.86, 36.36, 36.58, 36.66, 36.94, 37.14],
  [37.44, 38.47, 38.52, 39.0, 39.18, 39.3, 39.42, 39.58],
  [40.09, 40.14, 40.19, 40.64, 41.46],
  [42.0, 42.38, 42.74, 42.94, 43.1, 43.28, 43.64, 44.06, 44.11, 44.5]];
const VOICE_END = 44.95, DURATION = 46.3;
