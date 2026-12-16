/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["StepUp: STEP Test Simulator","ستب أب: محاكي اختبار STEP"],
lead:["Practise in conditions that feel like the real STEP (Standardized Test of English Proficiency): four weighted sections, a countdown timer, a question map with flags, listening clips read aloud, and a scaled score out of 100 with a review of every answer.","تدرّب في أجواء تشبه اختبار ستب الحقيقي (اختبار كفايات اللغة الإنجليزية): أربعة أقسام بأوزانها، ومؤقت تنازلي، وخريطة أسئلة مع إشارات للمراجعة، ومقاطع استماع تُقرأ صوتياً، ودرجة من ١٠٠ مع مراجعة لكل إجابة."],
sR:["Reading comprehension","فهم المقروء"],sS:["Structure (grammar)","التراكيب النحوية"],sL:["Listening comprehension","فهم المسموع"],sC:["Compositional analysis","التحليل الكتابي"],
rules:["Every attempt is a NEW test: passages, listening clips and questions are drawn at random from a large original bank, and grammar and error-finding sentences are generated fresh each time (over 27,000 different items). Quick mock: 40 questions in 60 minutes. Full STEP length: 100 questions (40 reading · 30 structure · 20 listening · 10 compositional) in 3 hours. Listening clips play twice only.","كل محاولة = اختبار جديد: تُسحب القطع ومقاطع الاستماع والأسئلة عشوائياً من بنك أسئلة أصلي كبير، وتُولَّد جمل القواعد واكتشاف الخطأ من جديد في كل مرة (أكثر من ٢٧ ألف سؤال مختلف). الاختبار السريع: ٤٠ سؤالاً في ٦٠ دقيقة. الاختبار الكامل بطول ستب: ١٠٠ سؤال (٤٠ قراءة · ٣٠ تراكيب · ٢٠ استماع · ١٠ تحليل كتابي) في ٣ ساعات. مقاطع الاستماع تُشغّل مرتين فقط."],
start:["Quick mock · 40 Q ⏱","اختبار سريع · ٤٠ سؤال ⏱"],full:["Full STEP · 100 Q 🎯","اختبار كامل · ١٠٠ سؤال 🎯"],home:["Home","الرئيسية"],prac:["Practice mode (instant feedback)","وضع التدريب (تصحيح فوري)"],
disc:["Independent practice tool with original questions in the STEP format. Not affiliated with Qiyas / ETEC.","أداة تدريب مستقلة بأسئلة أصلية على نمط ستب، وغير تابعة لقياس أو هيئة تقويم التعليم والتدريب."],
prev:["← Previous","السابق"],next:["Next →","التالي"],flag:["⚑ Flag","⚑ علامة"],map:["Question map","خريطة الأسئلة"],finish:["Submit test","إنهاء وتسليم"],
play:["▶ Play audio","▶ تشغيل الصوت"],plays:["plays left","مرات متبقية"],noAudio:["Audio not supported in this browser; the transcript is shown instead.","المتصفح لا يدعم الصوت؛ يظهر النص بدلاً منه."],
res:["Your result","نتيجتك"],outOf:["scaled score / 100","الدرجة الموزونة / ١٠٠"],tips:["How to improve","كيف تتحسن"],review:["Review answers","مراجعة الإجابات"],again:["New test (new questions)","اختبار جديد (أسئلة جديدة)"],
L1:["Beginner (below 50)","مبتدئ (أقل من ٥٠)"],L2:["Intermediate (50–64)","متوسط (٥٠–٦٤)"],L3:["Upper-intermediate (65–79)","فوق المتوسط (٦٥–٧٩)"],L4:["Advanced (80+)","متقدم (٨٠ فأكثر)"],
tR:["Reading: skim for the main idea first, then scan for numbers and keywords.","القراءة: اقرأ قراءة سريعة للفكرة العامة أولاً، ثم ابحث عن الأرقام والكلمات المفتاحية."],
tS:["Structure: revise conditionals, passive voice, subject–verb agreement and gerunds.","التراكيب: راجع الجمل الشرطية والمبني للمجهول وتوافق الفعل مع الفاعل وصيغة ‎-ing."],
tL:["Listening: read the questions before playing the clip and note numbers and places.","الاستماع: اقرأ الأسئلة قبل تشغيل المقطع وسجّل الأرقام والأماكن."],
tC:["Compositional: check agreement, verb forms and uncountable nouns in each underlined part.","التحليل الكتابي: افحص التوافق وصيغ الأفعال والأسماء غير المعدودة في كل جزء مسطّر."],
tOK:["Great balance, keep practising under time pressure.","توازن ممتاز، استمر بالتدرّب تحت ضغط الوقت."],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
