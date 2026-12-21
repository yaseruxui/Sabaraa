// Episode 02 «واسطة خير» timeline. Used by audio.js (Node) and injected into ep02.html.
// Narration = voices/ep02/ep02_full_Veda.wav, cut at its long pauses.
const NV = 'ep02_full_Veda.wav', M = 'ep02_manager_Mako_raw.wav', S = 'ep02_spray_Bodi_raw.wav', EQ = 'ep02_endq_Veda.wav';
const CLIPS = [
  { who: 'manager', src: M, a: 0.00, b: 2.62, at: 0.4 },    // تمام... بس إنتي تعرفي مين هنا؟
  { who: 'narr', src: NV, a: 0.00, b: 7.03, at: 3.2 },       // البيضة ذاكرت... ورق العنب
  { who: 'narr', src: NV, a: 7.77, b: 11.21, at: 10.6 },     // بس البيضة ماتعرفش حد...
  { who: 'narr', src: NV, a: 12.08, b: 16.27, at: 14.6 },    // وده الفلافل... خالو
  { who: 'spray', src: S, a: 0.00, b: 3.62, at: 19.2 },     // ده الواد اللي كلمتك عليه... ابن أختي
  { who: 'manager', src: M, a: 4.10, b: 6.40, at: 23.4 },   // أهلًا يا باشمهندس! نوّرت!
  { who: 'narr', src: NV, a: 16.96, b: 20.38, at: 29.6 },    // وخليني أكون صريحة...
  { who: 'narr', src: NV, a: 21.06, b: 25.44, at: 33.4 },    // أنا مرة كنت في طابور...
  { who: 'narr', src: NV, a: 26.29, b: 29.12, at: 38.2 },    // فعملت إيه؟ زي أي مواطنة شريفة
  { who: 'cactus', src: NV, a: 29.94, b: 32.03, at: 41.2 },  // ألو... إنت لسه بتشتغل هنا؟ (همس)
  { who: 'narr', src: NV, a: 33.07, b: 40.40, at: 43.8 },    // في خمس دقايق... مش واخدة بالي
  { who: 'narr', src: NV, a: 40.44, b: 45.80, at: 51.6 },    // أما التلج...
  { who: 'narr', src: NV, a: 45.91, b: 47.20, at: 57.4 },    // مية
  { who: 'narr', src: NV, a: 47.28, b: 52.84, at: 59.6 },    // أنا مش فخورة...
  { who: 'narr', src: NV, a: 53.51, b: 59.57, at: 65.6 },    // بعد شهر... والمدير؟
  { who: 'narr', src: NV, a: 60.48, b: 64.73, at: 71.8 },    // المدير اكتشف...
  { who: 'narr', src: NV, a: 65.62, b: 69.21, at: 79.4 },    // الواسطة ممكن تدخلك الباب...
  { who: 'narr', src: NV, a: 70.13, b: 75.43, at: 83.6 },    // وبالمناسبة... كلمني
  { who: 'spray', src: S, a: 6.30, b: 8.10, at: 89.4 },     // أنا أعرف واحد...
  { who: 'narr', src: EQ, a: 0.00, b: 6.61, at: 94.0 },      // وإنت؟ ... قولّي في الكومنتات
];
// shots: [start, id]
const SHOTS = [
  [0, 'ask'], [3.0, 'cv'], [10.4, 'crack'], [14.4, 'enter'], [19.0, 'wink'], [23.2, 'throw'],
  [26.0, 'title'], [29.2, 'cafe1'], [33.2, 'queue'], [38.0, 'call'], [43.6, 'front'],
  [51.4, 'ice'], [57.2, 'puddle'], [59.4, 'cafe2'], [65.4, 'pc'], [71.6, 'boss'],
  [76.2, 'trash'], [79.2, 'eggwork'], [83.4, 'cafe3'], [89.2, 'whisper'], [93.8, 'end'],
];
const DUR = 104;
const SFX = [['crack', 12.2], ['crack', 13.0], ['whoosh', 14.5], ['thud', 24.6], ['pop', 26.1], ['ding', 26.6],
  ['whoosh', 43.7], ['drip', 54.5], ['drip', 56.0], ['drip', 57.6], ['smoke', 66.2], ['whoosh', 74.0],
  ['pop', 79.4], ['pop', 89.3], ['thud', 91.0], ['pop', 94.0]];
if (typeof module !== 'undefined') module.exports = { CLIPS, SHOTS, DUR, SFX };
