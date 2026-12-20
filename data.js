export const defaultProgram = [
  { id: "back-a", name: "خلفي A", english: "Posterior A", day: 6, focus: "الظهر العريض والأرداف", exercises: [
    { id: "lat_pulldown", ar: "سحب علوي", en: "Lat Pulldown", sets: 3, min: 8, max: 12 },
    { id: "glute_bridge", ar: "جسر الأرداف", en: "Glute Bridge", sets: 3, min: 8, max: 12 },
    { id: "chest_supported_row", ar: "سحب بدعم الصدر", en: "Chest-Supported Row", sets: 2, min: 8, max: 12, tip: "قبضة عريضة والكوع للخارج، ليكون الشغل على أعلى ومنتصف الظهر وليس تكرارًا للسحب العلوي." },
    { id: "leg_curl", ar: "ثني الرجل جالس", en: "Seated Leg Curl", sets: 3, min: 10, max: 15 },
    { id: "reverse_pec", ar: "رفرفة خلفية جهاز", en: "Reverse Pec Deck", sets: 2, min: 12, max: 20 },
    { id: "triceps_pushdown", ar: "تراي كيبل للأسفل", en: "Triceps Pushdown", sets: 2, min: 10, max: 15 },
    { id: "standing_calf", ar: "رفع السمانة واقف", en: "Standing Calf Raise", sets: 2, min: 10, max: 15, tip: "انزل ببطء ولمدى مريح. إذا أوجعك الكاحل، استبدله بالسمانة جالس." }
  ] },
  { id: "front-a", name: "أمامي A", english: "Anterior A", day: 0, focus: "الصدر والفخذ الأمامي", exercises: [
    { id: "chest_press", ar: "ضغط صدر", en: "Chest Press", sets: 3, min: 8, max: 12 },
    { id: "leg_press", ar: "دفع الأرجل", en: "Leg Press", sets: 4, min: 10, max: 15 },
    { id: "pec_fly", ar: "فراشة الصدر (جهاز)", en: "Pec Fly Machine", sets: 3, min: 10, max: 15, tip: "افتح لمدى مريح فقط، ولا ترجع الكوع خلف مستوى الكتف." },
    { id: "lateral_raise", ar: "رفرفة جانبية كيبل", en: "Cable Lateral Raise", sets: 3, min: 12, max: 20, tip: "لا ترفع فوق مستوى الكتف، وتوقف قبل أي ألم." },
    { id: "biceps_curl", ar: "باي كيبل", en: "Cable Biceps Curl", sets: 2, min: 10, max: 15 },
    { id: "ab_crunch_machine", ar: "كرنش البطن (جهاز)", en: "Abdominal Crunch Machine", sets: 3, min: 12, max: 15 }
  ] },
  { id: "back-b", name: "خلفي B", english: "Posterior B", day: 2, focus: "السحب الجالس والخلفية", exercises: [
    { id: "seated_row", ar: "سحب أمامي جالس ضيّق", en: "Close-Grip Seated Cable Row", sets: 3, min: 8, max: 12 },
    { id: "leg_curl", ar: "ثني الرجل جالس", en: "Seated Leg Curl", sets: 3, min: 10, max: 15 },
    { id: "lat_pulldown", ar: "سحب علوي", en: "Lat Pulldown", sets: 2, min: 8, max: 12 },
    { id: "face_pull", ar: "فيس بول", en: "Face Pull", sets: 3, min: 15, max: 20, tip: "وزن خفيف، واسحب نحو الوجه مع لف اليدين للخارج. الهدف دعم الكتف وليس الوزن." },
    { id: "back_extension", ar: "تمديد الظهر", en: "Back Extension", sets: 2, min: 10, max: 15, tip: "لأسفل الظهر والأرداف. لا تبالغ بالتقوس للخلف، وتجاوزه إذا كان ظهرك يوجعك." },
    { id: "triceps_overhead", ar: "تمديد ترايسبس فوق الرأس كيبل", en: "Overhead Cable Triceps Extension", sets: 2, min: 10, max: 15, tip: "إذا أوجعك الكتف بهذه الوضعية، استبدله بالتراي كيبل للأسفل." },
    { id: "seated_calf", ar: "سمانة جالس", en: "Seated Calf Raise", sets: 2, min: 12, max: 15 }
  ] },
  { id: "front-b", name: "أمامي B", english: "Anterior B", day: 4, focus: "الصدر المائل والفخذ الأمامي", exercises: [
    { id: "incline_press", ar: "ضغط صدر مائل", en: "Incline Chest Press", sets: 4, min: 8, max: 12 },
    { id: "leg_extension", ar: "تمديد الفخذ", en: "Leg Extension", sets: 4, min: 10, max: 15 },
    { id: "lateral_raise", ar: "رفرفة جانبية كيبل", en: "Cable Lateral Raise", sets: 3, min: 12, max: 20, tip: "لا ترفع فوق مستوى الكتف، وتوقف قبل أي ألم." },
    { id: "hip_adductor", ar: "ضم الفخذ", en: "Hip Adductor", sets: 2, min: 12, max: 15 },
    { id: "hip_abductor", ar: "فتح الفخذ", en: "Hip Abductor", sets: 2, min: 12, max: 20 },
    { id: "hammer_curl", ar: "هامر بالحبل", en: "Rope Hammer Curl", sets: 2, min: 10, max: 15 },
    { id: "pallof_press", ar: "ضغط بالوف للكور", en: "Cable Pallof Press", sets: 2, min: 10, max: 12, tip: "10–12 عدة لكل جهة. حافظ على ظهر محايد وتنفس بشكل طبيعي، وسجّل وزن الكيبل." }
  ] }
];

// Actual previous observations are references, not invented completed sessions.
// The date and machine remain visible to avoid comparing different equipment.
export const references = {
  chest_press:{date:'2026-11-03', entries:[[45,12],[45,10],[45,8]]},
  shoulder_press:{date:'2026-11-03', entries:[[19,9],[19,10]]},
  pec_fly:{date:'2026-11-03', entries:[[52,12],[52,11],[52,11]]},
  lat_pulldown:{date:'2026-11-04', entries:[[59,11],[59,10],[59,9]]},
  seated_row:{date:'2026-11-04', entries:[[59,12],[59,12],[59,12]]},
  lateral_raise:{date:'2026-11-03', entries:[[33,20],[33,18],[33,18]]},
  face_pull:{date:'2026-11-04', entries:[[17,15],[17,15],[17,15]]},
  biceps_curl:{date:'2026-11-04', entries:[[23,10],[23,8]]},
  incline_press:{date:'2026-11-03', entries:[[40,9],[40,9],[40,9]]},
  chest_supported_row:{date:'2026-11-04', entries:[[54.3,12],[54.3,11],[54.3,10]]},
  straight_arm:{date:'2026-11-04', entries:[[30,10],[27.5,11],[27.5,11]]},
  hammer_curl:{date:'2026-11-04', entries:[[20,11],[20,9],[20,8]]},
  leg_press:{date:'2026-11-05', entries:[[93,12],[93,12],[93,11]]},
  leg_extension:{date:'2026-11-05', entries:[[59,12],[59,10],[59,10]]},
  leg_curl:{date:'2026-11-05', entries:[[59,13],[59,12],[59,11]]},
  hip_adductor:{date:'2026-11-05', entries:[[59,15],[59,12]]},
  hip_abductor:{date:'2026-11-05', entries:[[59,15],[59,12]]},
  glute_machine:{date:'2026-11-05', entries:[[80,12],[80,10],[80,8]]}
};
export const weekdays = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
