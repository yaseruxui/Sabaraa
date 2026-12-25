// Reel «اتعملي لاي أوف»: the cactus tells it herself (approved by Yaser 26 Dec; last line + «واشتركوا في القناة»;
// first line changed to «يوم الخميس» and the new-year line added, his words).
// [id, scene, text, gap before the line (s), fixed length (s) or 0 = estimate from the words]
const LINES = [
  ['l1', 'office', 'يوم الخميس آخر يوم ليّا في الشغل... اتعملي لاي أوف.', 0.3, 0],
  ['l1b', 'newyear', 'الكل هيبدأ سنة جديدة سعيدة... وأنا هبقى حزينة.', 0.45, 0],
  ['l2', 'street', 'لمّيت حاجتي في كرتونة... وروّحت.', 0.45, 0],
  ['l3', 'dream', 'كان عندي حلم صغير: قناة اسمها صبارة.', 0.45, 0],
  ['l4', 'night', 'برسم وبحرّك وبكتب لحد الفجر...', 0.4, 0],
  ['l5', 'gang', 'والشلة دي هي كل اللي فاضل لي.', 0.45, 0],
  ['l6', 'close', 'القناة دي آخر فرصة ليّا في الحياة.', 0.55, 0],
  ['l7', 'cta', 'لو حاسين إن صبارة تستاهل تكمّل... تابعوني واشتركوا في القناة.', 0.6, 0],
];
if (typeof module !== 'undefined') module.exports = { LINES };
