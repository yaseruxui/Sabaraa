// Episode 02 v2 «واسطة خير» — timing built from the per-line timestamps of voices/ep02/v2.
// Each cue: [scene, who, file, a, b, gapBefore]. Start times are laid out one after another.
const NV = 'narr_Veda.wav', EG = 'egg_Sola.wav', MG = 'manager_Mako.wav', SP = 'spray_Bodi.wav', FL = 'falafel_Finn.wav', IC = 'ice_Lumi.wav';
const CUES = [
  ['open', 'narr', NV, 0.00, 7.60, 1.2],    // لو فتحت التلاجة ... آه
  ['open', 'narr', NV, 7.80, 12.60, 0.5],   // الهيئة العامة ... شباك تلاتة فقط
  ['open', 'narr', NV, 12.80, 17.89, 0.4],  // اللي بيتعين هنا بيعيش ...
  ['egg', 'narr', NV, 18.25, 29.25, 0.9],   // ودي البيضة ... حارسة باب التلاجة
  ['egg', 'egg', EG, 0.00, 4.41, 0.5],      // اهدي يا بيضة ... إحنا جوه تلاجة
  ['int', 'manager', MG, 0.00, 0.85, 1.2],  // اسمك؟
  ['int', 'egg', EG, 5.30, 8.95, 0.3],      // بيضة بنت دجاجة من مزرعة الأمل
  ['int', 'manager', MG, 1.20, 2.25, 0.4],  // خبرتك؟
  ['int', 'egg', EG, 9.61, 15.09, 0.3],     // بعرف أتحمل البرد ...
  ['int', 'manager', 'manager_good_Mako.wav', 0.06, 3.10, 0.1], // كويس. كويس جداً (re-recorded)
  ['int', 'manager', 'manager_know_Mako.wav', 0.06, 4.95, 1.2], // تمام... بس إنتي تعرفي مين هنا؟ (re-recorded)
  ['int', 'egg', EG, 15.50, 16.50, 0.9],    // أعرف المنهج
  ['int', 'manager', MG, 11.75, 14.35, 0.5],// المنهج مش بيتصل بيا يا حبيبتي
  ['fal', 'narr', NV, 29.95, 35.80, 1.0],   // وهنا دخل الفلافل ...
  ['fal', 'spray', SP, 0.00, 3.65, 0.5],    // ده الواد اللي كلمتك عليه... ابن أختي
  ['fal', 'manager', MG, 15.10, 17.50, 0.4],// أهلاً يا باشمهندس! نورت!
  ['fight', 'egg', EG, 17.20, 19.73, 1.3],  // لحظة! هو ده بيعرف يقفل باب؟
  ['fight', 'falafel', FL, 0.00, 1.28, 0.4],// أنا بعرف أفتحه
  ['fight', 'spray', SP, 3.95, 11.65, 0.6], // يا بنتي ... صلة رحم
  ['fight', 'egg', EG, 20.35, 21.48, 0.4],  // صلة رحم؟!
  ['fight', 'spray', SP, 12.00, 15.55, 0.3],// عايزة تقطعي الرحم؟ عيب عليكي
  ['fight', 'ice', IC, 0.00, 4.66, 0.6],    // هو ممكن نخلص بسرعة؟ ...
  ['truth', 'egg', EG, 22.30, 37.25, 1.4],  // المشكلة مش إنه خد الشغلانة ...
  ['sauna', 'narr', NV, 36.15, 38.90, 1.2],  // بعد أسبوع... التلاجة بقت ساونا
  ['call', 'manager', MG, 18.85, 22.88, 3.0],// ألو؟ يا أستاذة بيضة؟ ...
  ['call', 'egg', 'egg_call_Sola.wav', 0.00, 2.19, 0.4], // بجد؟ عشان شهادتي؟ (re-recorded)
  ['call', 'manager', MG, 23.20, 26.55, 0.6],// لا... عشان طلعتي قريبة ...
  ['end', 'narr', NV, 39.15, 49.00, 2.2],   // وأنا؟ ... قولّي في الكومنتات
];
let t = 0;
const CLIPS = [], SCENES = [];
for (const [scene, who, src, a0, b0, gap] of CUES) {
  const a = Math.max(0, a0 - 0.06), b = b0 + 0.1;
  t += gap;
  if (!SCENES.length || SCENES[SCENES.length - 1][1] !== scene) SCENES.push([Math.max(0, +(t - Math.min(gap, 0.9)).toFixed(2)), scene]);
  CLIPS.push({ scene, who, src, a, b, at: +t.toFixed(2) });
  t += b - a;
}
SCENES[0][0] = 0;
const DUR = +(t + 9).toFixed(2); // end card time after the last line
const SFX = [];
if (typeof module !== 'undefined') module.exports = { CLIPS, SCENES, DUR, SFX };
