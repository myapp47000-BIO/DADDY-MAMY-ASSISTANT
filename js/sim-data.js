/* رفيق المسنّ — بيانات المحاكاة ثلاثية الأبعاد لكل مرض */
window.GERI_SIM_LABELS = {
  heart:      { ar: "القلب", fr: "Cœur" },
  brain:      { ar: "الدماغ", fr: "Cerveau" },
  lungs:      { ar: "الرئتان", fr: "Poumons" },
  stomach:    { ar: "المعدة", fr: "Estomac" },
  pancreas:   { ar: "البنكرياس", fr: "Pancréas" },
  kidneys:    { ar: "الكليتان", fr: "Reins" },
  bladder:    { ar: "المثانة", fr: "Vessie" },
  prostate:   { ar: "البروستات", fr: "Prostate" },
  thyroid:    { ar: "الغدة الدرقية", fr: "Glande thyroïde" },
  intestines: { ar: "الأمعاء", fr: "Intestins" },
  vessels:    { ar: "الأوعية الدموية", fr: "Vaisseaux sanguins" },
  spine:      { ar: "العمود الفقري", fr: "Colonne vertébrale" },
  joints:     { ar: "المفاصل", fr: "Articulations" },
  eyes:       { ar: "العينان", fr: "Yeux" },
  ear:        { ar: "الأذن الداخلية", fr: "Oreille interne" },
  muscle:     { ar: "العضلات", fr: "Muscles" },
  skin:       { ar: "الجلد", fr: "Peau" },
  nerves:     { ar: "الأعصاب الطرفية", fr: "Nerfs périphériques" }
};

window.GERI_SIM = {
  /* ================= CARDIO ================= */
  "hypertension": {
    organs: ["heart", "vessels"], pulse: { bpm: 84, breath: 18 },
    captionAr: "ارتفاع مقاومة جدران الشرايين يجعل القلب يضخّ بقوة أكبر ليتغلب على الحمل المتزايد، فيرتفع الضغط داخل الأوعية ويُجهد القلب والكلى والدماغ على المدى الطويل.",
    captionFr: "L'augmentation de la résistance des parois artérielles oblige le cœur à pomper plus fort pour vaincre cette charge : la pression monte dans les vaisseaux et sollicite durablement le cœur, les reins et le cerveau.",
    vitals: [
      { ar: "ضغط الدم", fr: "Pression artérielle", v: "158/92", unitAr: "ملم زئبق", unitFr: "mmHg", kind: "pulse", bpm: 84, tone: "red" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "84", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 84, tone: "red" },
      { ar: "معدل التنفس", fr: "Fréquence respiratoire", v: "18", unitAr: "نفس/د", unitFr: "cycles/min", kind: "breath", bpm: 18, tone: "cyan" }
    ]
  },
  "cad": {
    organs: ["heart", "vessels"], pulse: { bpm: 88, breath: 18 },
    spots: [{ pos: [0.03, 0.615, 0.075], organ: "heart", ar: "تضيّق الشرايين التاجية", fr: "Rétrécissement coronarien" }],
    captionAr: "تضيّق الشرايين التاجية يقلّل تدفق الدم والأكسجين إلى عضلة القلب، وعند الجهد يزداد الطلب فيظهر ألم الصدر (الذبحة)، وقد تتوقف العضلة عن العمل عند انسداد كامل.",
    captionFr: "Le rétrécissement des artères coronaires réduit le débit sanguin et l'apport d'oxygène au muscle cardiaque ; à l'effort, la demande augmente, la douleur thoracique (angor) apparaît, et le muscle peut cesser de fonctionner en cas d'occlusion complète.",
    vitals: [
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "88", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 88, tone: "red" },
      { ar: "ضغط الدم", fr: "Pression artérielle", v: "146/88", unitAr: "ملم زئبق", unitFr: "mmHg", kind: "pulse", bpm: 88, tone: "amber" },
      { ar: "شدة ألم الصدر", fr: "Intensité de la douleur thoracique", v: "6/10", unitAr: "", unitFr: "", kind: "level", level: 0.6, tone: "amber" }
    ]
  },
  "heart-failure": {
    organs: ["heart", "lungs"], pulse: { bpm: 98, breath: 24 },
    captionAr: "ضعف عضلة القلب يقلّل كمية الدم المقذوفة، فيتراكم الدم والسوائل خلف القلب في الرئتين (ضيق نفس) وفي الأطراف (وذمة)، ويتسارع القلب والتنفس تعويضياً.",
    captionFr: "La faiblesse du muscle cardiaque réduit le volume de sang éjecté : le sang et les liquides stagnent en amont dans les poumons (essoufflement) et dans les membres (œdèmes), tandis que le cœur et la respiration s'accélèrent en compensation.",
    vitals: [
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "98", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 98, tone: "red" },
      { ar: "تشبع الأكسجين", fr: "Saturation en oxygène", v: "91 %", unitAr: "", unitFr: "", kind: "level", level: 0.91, tone: "amber" },
      { ar: "معدل التنفس", fr: "Fréquence respiratoire", v: "24", unitAr: "نفس/د", unitFr: "cycles/min", kind: "breath", bpm: 24, tone: "cyan" }
    ]
  },
  "afib": {
    organs: ["heart"], pulse: { bpm: 132, irregular: true, breath: 18 },
    captionAr: "إشارات كهربائية فوضوية في الأذينين تجعل القلب ينبض بسرعة وغير بانتظام، فيختل تدفق الدم وقد تتشكل خثرات تهدد بالسكتة الدماغية.",
    captionFr: "Des signaux électriques désordonnés dans les oreillettes rendent le cœur rapide et irrégulier : le flux sanguin devient turbulent et des caillots peuvent se former, avec un risque d'AVC.",
    vitals: [
      { ar: "نبض القلب (غير منتظم)", fr: "Fréquence cardiaque (irrégulière)", v: "132", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 132, irregular: true, tone: "red" },
      { ar: "ضغط الدم", fr: "Pression artérielle", v: "128/84", unitAr: "ملم زئبق", unitFr: "mmHg", kind: "pulse", bpm: 132, tone: "amber" },
      { ar: "تشبع الأكسجين", fr: "Saturation en oxygène", v: "96 %", unitAr: "", unitFr: "", kind: "level", level: 0.96, tone: "teal" }
    ]
  },
  "stroke": {
    organs: ["brain", "vessels"], pulse: { bpm: 92, breath: 18 },
    spots: [{ pos: [0.035, 0.67, 0.03], organ: "brain", ar: "شريان عنقي مسدود", fr: "Artère cervicale obstruée" }],
    captionAr: "انسداد شريان دماغي أو انفجاره يحرم منطقة من الدماغ من الأكسجين، فتتوقف وظائفها (الحركة، الكلام، الوجه) بشكل مفاجئ، والوقت عامل حاسم.",
    captionFr: "L'occlusion ou la rupture d'une artère cérébrale prive une région du cerveau d'oxygène : ses fonctions (motricité, parole, visage) s'interrompent brutalement, et le temps est un facteur décisif.",
    vitals: [
      { ar: "ضغط الدم", fr: "Pression artérielle", v: "178/98", unitAr: "ملم زئبق", unitFr: "mmHg", kind: "pulse", bpm: 92, tone: "red" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "92", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 92, tone: "red" },
      { ar: "قوة الطرف المصاب", fr: "Force du côté atteint", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "amber" }
    ]
  },
  "pad": {
    organs: ["vessels"], pulse: { bpm: 82, breath: 18 },
    spots: [{ pos: [0.097, -0.62, 0.035], organ: "vessels", ar: "شريان الساق متضيّق", fr: "Artère de la jambe rétrécie" }],
    captionAr: "تراكم اللويحات في شرايين الساقين يضيّق مجرى الدم، فيصل أقل من الأكسجين إلى العضلات عند المشي مسبباً ألماً يتوقف عند الراحة.",
    captionFr: "L'accumulation de plaques dans les artères des jambes rétrécit la circulation : moins d'oxygène atteint les muscles à la marche, provoquant une douleur qui cède au repos.",
    vitals: [
      { ar: "مؤشر الكاحل-العضد (ABI)", fr: "Index cheville-bras (IPS)", v: "0.55", unitAr: "", unitFr: "", kind: "level", level: 0.55, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "82", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 82, tone: "red" },
      { ar: "ألم الساق عند المشي", fr: "Douleur du mollet à la marche", v: "6/10", unitAr: "", unitFr: "", kind: "level", level: 0.6, tone: "amber" }
    ]
  },

  /* ================= NEURO ================= */
  "alzheimer": {
    organs: ["brain"], pulse: { bpm: 76, breath: 16 },
    captionAr: "تراكم بروتينات غير طبيعية وضمور تدريجي في مناطق الذاكرة والارتباط يقطع التواصل بين الخلايا العصبية، فتضمر الذاكرة القريبة والقدرة على التخطيط والتنظيم.",
    captionFr: "L'accumulation de protéines anormales et une atrophie progressive des zones de la mémoire et d'association perturbent la communication entre neurones : la mémoire récente et les capacités d'organisation s'altèrent.",
    vitals: [
      { ar: "الذاكرة قصيرة المدى", fr: "Mémoire à court terme", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "violet" },
      { ar: "الوظائف التنفيذية", fr: "Fonctions exécutives", v: "45 %", unitAr: "", unitFr: "", kind: "level", level: 0.45, tone: "violet" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "76", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 76, tone: "teal" }
    ]
  },
  "parkinson": {
    organs: ["brain"], pulse: { bpm: 70, breath: 16 },
    spots: [{ pos: [0.325, 0.045, 0.06], organ: "brain", ar: "رجفة اليد", fr: "Tremblement de la main" }],
    captionAr: "نقص الدوبامين في دماغ الحركة يخلّ بالتحكم بالعضلات، فتظهر الرجفة أثناء الراحة وبطء الحركة وتيبّس العضلات ومشية قصيرة الخطوات.",
    captionFr: "Le déficit en dopamine dans le cerveau moteur perturbe le contrôle des muscles : tremblement au repos, lenteur des mouvements, rigidité et marche à petits pas.",
    vitals: [
      { ar: "شدة الرجفة", fr: "Intensité du tremblement", v: "7/10", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "violet" },
      { ar: "بطء الحركة", fr: "Lenteur des mouvements", v: "65 %", unitAr: "", unitFr: "", kind: "level", level: 0.65, tone: "violet" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "70", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 70, tone: "teal" }
    ]
  },
  "depression": {
    organs: ["brain"], pulse: { bpm: 66, breath: 15 },
    captionAr: "اختلال توازن النواقل العصبية (السيروتونين والنورأدرينالين) ومسارات المزاج في الدماغ يخفض الطاقة والمتعة والنوم، وقد يظهر حزناً أو فقدان اهتمام أو شكاوى جسدية.",
    captionFr: "Le déséquilibre des neurotransmetteurs (sérotonine, noradrénaline) et des circuits de l'humeur altère l'énergie, le plaisir et le sommeil ; chez le senior, il se présente souvent par des plaintes somatiques ou un retrait.",
    vitals: [
      { ar: "المزاج", fr: "Humeur", v: "30 %", unitAr: "", unitFr: "", kind: "level", level: 0.3, tone: "violet" },
      { ar: "الطاقة والنشاط", fr: "Énergie et activité", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "violet" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "66", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 66, tone: "teal" }
    ]
  },
  "insomnia": {
    organs: ["brain"], pulse: { bpm: 62, breath: 14 },
    captionAr: "اضطراب إيقاع النوم واليقظة في الدماغ يقلّل النوم العميق ويسبب استيقاظاً متكرراً، فينهار النشاط والتركيز والمناعة ويتأثر المزاج.",
    captionFr: "La perturbation des cycles veille-sommeil réduit le sommeil profond et provoque des réveils fréquents : la vigilance, la concentration, l'immunité et l'humeur s'en ressentent.",
    vitals: [
      { ar: "كفاءة النوم", fr: "Efficacité du sommeil", v: "55 %", unitAr: "", unitFr: "", kind: "level", level: 0.55, tone: "violet" },
      { ar: "مدة النوم", fr: "Durée du sommeil", v: "4.5", unitAr: "ساعة", unitFr: "h", kind: "level", level: 0.38, tone: "violet" },
      { ar: "الاستيقاظ الليلي", fr: "Réveils nocturnes", v: "3", unitAr: "مرات", unitFr: "fois", kind: "level", level: 0.6, tone: "amber" }
    ]
  },
  "delirium": {
    organs: ["brain"], pulse: { bpm: 104, breath: 20 },
    captionAr: "خلل حاد وعابر في وظائف الدماغ (غالباً بسبب عدوى أو دواء أو جفاف) يظهر خلال ساعات أو أيام: تشوش، تقلب الانتباه، وهلوسات، ويستدعي تقييماً طبياً عاجلاً.",
    captionFr: "Un dysfonctionnement aigu et réversible du cerveau (souvent dû à une infection, un médicament ou une déshydratation) s'installe en heures ou en jours : confusion, fluctuation de l'attention, hallucinations — urgence médicale.",
    vitals: [
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "104", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 104, tone: "red" },
      { ar: "تشبع الأكسجين", fr: "Saturation en oxygène", v: "93 %", unitAr: "", unitFr: "", kind: "level", level: 0.93, tone: "amber" },
      { ar: "الانتباه والتركيز", fr: "Attention et concentration", v: "25 %", unitAr: "", unitFr: "", kind: "level", level: 0.25, tone: "red" }
    ]
  },
  "neuropathy": {
    organs: ["spine"], pulse: { bpm: 78, breath: 16 },
    spots: [{ pos: [0.06, -0.84, 0.045], organ: "nerves", ar: "أعصاب الأطراف السفلى", fr: "Nerfs des membres inférieurs" }],
    captionAr: "تلف الألياف العصبية الطرفية (غالباً بسبب السكري) يسبب تنميلاً وحرقاناً في القدمين وفقدان الإحساس، فيصبح الجلد عرضة للجروح والقرح دون شعور.",
    captionFr: "L'atteinte des fibres nerveuses périphériques (souvent liée au diabète) provoque fourmillements, brûlures et perte de sensibilité des pieds : la peau devient vulnérable aux plaies et ulcères indolores.",
    vitals: [
      { ar: "الإحساس بالقدمين", fr: "Sensibilité des pieds", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "violet" },
      { ar: "الألم الحارق الليلي", fr: "Brûlures nocturnes", v: "6/10", unitAr: "", unitFr: "", kind: "level", level: 0.6, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "78", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 78, tone: "teal" }
    ]
  },

  /* ================= METABOLIC ================= */
  "diabetes2": {
    organs: ["pancreas", "vessels"], pulse: { bpm: 78, breath: 16 },
    captionAr: "مقاومة الخلايا للإنسولين وإفراز البنكرياس غير الكافي يرفعان الغلوكوز في الدم، فيُتلف تدريجياً الأوعية الدموية والأعصاب والكلى والعينين.",
    captionFr: "L'insulinorésistance et une sécrétion pancréatique insuffisante élèvent la glycémie : les vaisseaux, les nerfs, les reins et les yeux s'abîment progressivement.",
    vitals: [
      { ar: "الغلوكوز الصباحي", fr: "Glycémie à jeun", v: "168", unitAr: "ملغ/دل", unitFr: "mg/dL", kind: "level", level: 0.84, tone: "amber" },
      { ar: "الهيموغلوبين السكري HbA1c", fr: "Hémoglobine glyquée HbA1c", v: "8.2 %", unitAr: "", unitFr: "", kind: "level", level: 0.82, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "78", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 78, tone: "teal" }
    ]
  },
  "hypothyroid": {
    organs: ["thyroid"], pulse: { bpm: 52, breath: 14 },
    captionAr: "قصور الغدة الدرقية يخفض هرموني T3 وT4 المسؤولين عن تنظيم استهلاك الطاقة، فيبطؤ القلب والهضم والاستقلاب ويظهر خمول وبرودة وزيادة وزن.",
    captionFr: "L'hypothyroïdie réduit les hormones T3 et T4 qui régulent la dépense énergétique : le cœur, la digestion et le métabolisme ralentissent, avec fatigue, frilosité et prise de poids.",
    vitals: [
      { ar: "نبض القلب (بطء)", fr: "Fréquence cardiaque (lente)", v: "52", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 52, tone: "violet" },
      { ar: "الخمول والبطء", fr: "Ralentissement général", v: "7/10", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "violet" },
      { ar: "معدل الاستقلاب", fr: "Métabolisme", v: "40 %", unitAr: "", unitFr: "", kind: "level", level: 0.4, tone: "violet" }
    ]
  },
  "osteoporosis": {
    organs: ["spine", "joints"], pulse: { bpm: 74, breath: 16 },
    captionAr: "اختلال توازن بناء العظم وهدمه يقلّل الكتلة العظمية ويزيد هشاشة العظام، خاصة الفقرات وعنق الفخذ والرسغ، فتكفي كدمة بسيطة أو سقوط من الوقوف لكسر.",
    captionFr: "Le déséquilibre entre formation et résorption osseuse réduit la masse osseuse et fragilise les os, surtout les vertèbres, le col du fémur et le poignet : une simple chute de sa hauteur peut suffire à provoquer une fracture.",
    vitals: [
      { ar: "كثافة العظم (T-score)", fr: "Densité osseuse (T-score)", v: "−2.9", unitAr: "", unitFr: "", kind: "level", level: 0.22, tone: "amber" },
      { ar: "خطر الكسر", fr: "Risque de fracture", v: "70 %", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "red" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "74", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 74, tone: "teal" }
    ]
  },
  "gout": {
    organs: [], pulse: { bpm: 78, breath: 16 },
    spots: [{ pos: [0.06, -0.965, 0.085], organ: "joints", ar: "مفصل إبهام القدم", fr: "Articulation du gros orteil" }],
    captionAr: "ارتفاع حمض اليوريك في الدم يؤدي إلى ترسب بلوراته في المفاصل، فتشتعل فيها نوبة ألم حاد وتورم واحمرار، وغالباً تبدأ بإبهام القدم.",
    captionFr: "L'excès d'acide urique sanguin fait cristalliser ses sels dans les articulations : une crise inflammatoire aiguë s'y déclare (douleur, gonflement, rougeur), souvent au gros orteil d'abord.",
    vitals: [
      { ar: "حمض اليوريك", fr: "Acide urique", v: "9.4", unitAr: "ملغ/دل", unitFr: "mg/dL", kind: "level", level: 0.78, tone: "amber" },
      { ar: "ألم المفصل", fr: "Douleur articulaire", v: "8/10", unitAr: "", unitFr: "", kind: "level", level: 0.8, tone: "red" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "78", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 78, tone: "teal" }
    ]
  },
  "vitamin-d": {
    organs: ["spine", "joints"], pulse: { bpm: 72, breath: 16 },
    captionAr: "نقص فيتامين د يقلّل امتصاص الكالسيوم من الأمعاء، فيسحب الجسم حاجته من العظم وتضعف وظيفة العضلات، مما يزيد هشاشة العظام وآلامها وخطر السقوط.",
    captionFr: "La carence en vitamine D réduit l'absorption intestinale du calcium : l'organisme puise dans l'os et la fonction musculaire faiblit, ce qui favorise l'ostéoporose, les douleurs diffuses et les chutes.",
    vitals: [
      { ar: "فيتامين د", fr: "Vitamine D", v: "11", unitAr: "نانوغرام/مل", unitFr: "ng/mL", kind: "level", level: 0.18, tone: "amber" },
      { ar: "قوة العضلات", fr: "Force musculaire", v: "55 %", unitAr: "", unitFr: "", kind: "level", level: 0.55, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "72", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 72, tone: "teal" }
    ]
  },

  /* ================= MSK ================= */
  "osteoarthritis": {
    organs: ["joints"], pulse: { bpm: 74, breath: 16 },
    spots: [{ pos: [0.095, -0.46, 0.06], organ: "joints", ar: "غضروف الركبة", fr: "Cartilage du genou" }],
    captionAr: "تآكل الغضروف المفصلي مع العمر والضغط المتكرر يسبب احتكاك العظم بالعظم، فيظهر ألم ميكانيكي يزداد مع الحركة والتيبس الصباحي القصير.",
    captionFr: "L'usure du cartilage articulaire liée à l'âge et aux contraintes répétées entraîne un frottement os contre os : douleur mécanique aggravée par le mouvement et raideur matinale brève.",
    vitals: [
      { ar: "ألم المفصل", fr: "Douleur articulaire", v: "6/10", unitAr: "", unitFr: "", kind: "level", level: 0.6, tone: "amber" },
      { ar: "مدى الحركة", fr: "Amplitude articulaire", v: "55 %", unitAr: "", unitFr: "", kind: "level", level: 0.55, tone: "blue" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "74", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 74, tone: "teal" }
    ]
  },
  "rheumatoid": {
    organs: ["joints"], pulse: { bpm: 82, breath: 16 },
    spots: [{ pos: [0.325, 0.06, 0.03], organ: "joints", ar: "التهاب مفاصل اليد", fr: "Synovite des mains" }],
    captionAr: "هجوم مناعي ذاتي يستهدف الغشاء الزلالي في المفاصل، فيحدث التهاب مزمن متماثل وتورم وتآكل للمفاصل وتيبس صباحي طويل قد يصيب الرئة والعين أيضاً.",
    captionFr: "Une attaque auto-immune vise la membrane synoviale des articulations : inflammation chronique symétrique, gonflement, érosion articulaire et raideur matinale prolongée, avec atteinte possible des poumons et des yeux.",
    vitals: [
      { ar: "ألم المفاصل", fr: "Douleur articulaire", v: "7/10", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "red" },
      { ar: "تيبس الصباح", fr: "Raideur matinale", v: "60", unitAr: "دقيقة", unitFr: "min", kind: "level", level: 0.65, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "82", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 82, tone: "teal" }
    ]
  },
  "sarcopenia": {
    organs: [], pulse: { bpm: 70, breath: 16 },
    spots: [
      { pos: [0.09, -0.22, 0.075], organ: "muscle", ar: "كتلة عضلات الفخذ", fr: "Masse musculaire des cuisses" },
      { pos: [-0.27, 0.52, 0.035], organ: "muscle", ar: "عضلات الذراع", fr: "Muscles du bras" }
    ],
    captionAr: "فقدان تدريجي لكتلة العضلات وقوتها مع التقدم بالعمر يقلل القدرة الوظيفية وسرعة المشي، ويرتبط بالسقوط والوهن وضعف التحكم بالسكري.",
    captionFr: "La perte progressive de masse et de force musculaires avec l'âge réduit les capacités fonctionnelles et la vitesse de marche, et favorise chutes, fragilité et moins bon contrôle du diabète.",
    vitals: [
      { ar: "قوة القبضة", fr: "Force de préhension", v: "18", unitAr: "كغ", unitFr: "kg", kind: "level", level: 0.3, tone: "blue" },
      { ar: "الكتلة العضلية", fr: "Masse musculaire", v: "45 %", unitAr: "", unitFr: "", kind: "level", level: 0.45, tone: "blue" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "70", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 70, tone: "teal" }
    ]
  },
  "falls": {
    organs: ["brain", "ear"], pulse: { bpm: 78, breath: 18 },
    spots: [{ pos: [0.095, -0.3, 0.075], organ: "muscle", ar: "ضعف عضلات الساقين", fr: "Faiblesse des jambes" }],
    captionAr: "تفاعل ضعف العضلات والتوازن وهبوط الضغط عند الوقوف والرؤية والأدوية المهدئة مع مخاطر البيئة (البلاط، الإضاءة، العوائق) يجعل السقوط حدثاً متعدد الأسباب وشديد الخطورة.",
    captionFr: "L'association d'une faiblesse musculaire, de troubles de l'équilibre, d'une hypotension orthostatique, de troubles visuels et de médicaments sédatifs, avec les risques de l'environnement (sol, éclairage, obstacles), fait de la chute un événement multifactoriel redoutable.",
    vitals: [
      { ar: "التوازن", fr: "Équilibre", v: "40 %", unitAr: "", unitFr: "", kind: "level", level: 0.4, tone: "violet" },
      { ar: "خطر السقوط", fr: "Risque de chute", v: "75 %", unitAr: "", unitFr: "", kind: "level", level: 0.75, tone: "red" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "78", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 78, tone: "teal" }
    ]
  },
  "low-back-pain": {
    organs: ["spine"], pulse: { bpm: 74, breath: 16 },
    captionAr: "تآكل الفقرات والغضاريف وإجهاد العضلات والأربطة على العمود الفقري القطني، مع قلة الحركة والوضعيات الخاطئة، يسبب ألماً مزمناً يقيّد الحركة.",
    captionFr: "L'usure des vertèbres et des disques, la tension des muscles et des ligaments de la colonne lombaire, aggravées par la sédentarité et les mauvaises postures, provoquent une douleur chronique qui limite les mouvements.",
    vitals: [
      { ar: "ألم أسفل الظهر", fr: "Douleur lombaire", v: "6/10", unitAr: "", unitFr: "", kind: "level", level: 0.6, tone: "amber" },
      { ar: "مدى الانثناء", fr: "Amplitude de flexion", v: "50 %", unitAr: "", unitFr: "", kind: "level", level: 0.5, tone: "blue" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "74", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 74, tone: "teal" }
    ]
  },

  /* ================= RESP ================= */
  "copd": {
    organs: ["lungs"], pulse: { bpm: 98, breath: 26 },
    captionAr: "التهاب مزمن وتضيّق في القصبات وتدمير للحويصلات الرئوية (النفاخ) يحبسان الهواء داخل الرئتين، فيصعب إخراجه ويضيق النفس خاصة مع الجهد.",
    captionFr: "L'inflammation chronique et le rétrécissement des bronches, avec destruction des alvéoles (emphysème), piègent l'air dans les poumons : il devient difficile d'expirer et l'essoufflement s'aggrave à l'effort.",
    vitals: [
      { ar: "تشبع الأكسجين", fr: "Saturation en oxygène", v: "90 %", unitAr: "", unitFr: "", kind: "level", level: 0.9, tone: "amber" },
      { ar: "معدل التنفس", fr: "Fréquence respiratoire", v: "26", unitAr: "نفس/د", unitFr: "cycles/min", kind: "breath", bpm: 26, tone: "cyan" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "98", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 98, tone: "red" }
    ]
  },
  "pneumonia": {
    organs: ["lungs"], pulse: { bpm: 100, breath: 28 },
    spots: [{ pos: [-0.075, 0.55, 0.065], organ: "lungs", ar: "التهاب في الحويصلات الرئوية", fr: "Foyer alvéolaire infecté" }],
    captionAr: "وصول جراثيم إلى الحويصلات الرئوية يشعل التهاباً ويملؤها بالسوائل والقيح، فيتأثر تبادل الغازات وترتفع الحرارة ويتسارع التنفس والقلب.",
    captionFr: "Des germes atteignent les alvéoles pulmonaires et déclenchent une inflammation avec remplissage par du liquide et du pus : les échanges gazeux s'altèrent, la fièvre monte, la respiration et le cœur s'accélèrent.",
    vitals: [
      { ar: "الحرارة", fr: "Température", v: "38.9", unitAr: "°م", unitFr: "°C", kind: "level", level: 0.86, tone: "red" },
      { ar: "تشبع الأكسجين", fr: "Saturation en oxygène", v: "89 %", unitAr: "", unitFr: "", kind: "level", level: 0.89, tone: "red" },
      { ar: "معدل التنفس", fr: "Fréquence respiratoire", v: "28", unitAr: "نفس/د", unitFr: "cycles/min", kind: "breath", bpm: 28, tone: "cyan" }
    ]
  },
  "sleep-apnea": {
    organs: ["lungs", "brain"], pulse: { bpm: 84, breath: 14 },
    spots: [{ pos: [0, 0.775, 0.05], organ: "lungs", ar: "انسداد المجرى الهوائي", fr: "Obstruction des voies aériennes" }],
    captionAr: "ارتخاء عضلات البلعوم أثناء النوم يغلق المجرى الهوائي مراراً، فينقطع التنفس ثوانيَ ثم يستيقظ الدماغ جزئياً ليعيده، فيتقطع النوم ويهبط الأكسجين.",
    captionFr: "Le relâchement des muscles du pharynx pendant le sommeil ferme à répétition les voies aériennes : la respiration s'arrête quelques secondes, le cerveau se réveille brièvement pour la reprendre — sommeil fragmenté et chutes d'oxygène.",
    vitals: [
      { ar: "توقف التنفس (AHI)", fr: "Index d'apnées (IAH)", v: "22", unitAr: "حدث/ساعة", unitFr: "évén./h", kind: "level", level: 0.73, tone: "amber" },
      { ar: "تشبع الأكسجين", fr: "Saturation en oxygène", v: "86 %", unitAr: "", unitFr: "", kind: "level", level: 0.86, tone: "red" },
      { ar: "معدل التنفس", fr: "Fréquence respiratoire", v: "14", unitAr: "نفس/د", unitFr: "cycles/min", kind: "breath", bpm: 14, tone: "cyan" }
    ]
  },

  /* ================= GI ================= */
  "constipation": {
    organs: ["intestines"], pulse: { bpm: 72, breath: 16 },
    captionAr: "بطء حركة الأمعاء الغليظة مع قلة الألياف والسوائل والحركة وبعض الأدوية يجعل البراز جافاً وقاسياً، فيتأخر التغوط ويسبب انتفاخاً وانزعاجاً.",
    captionFr: "Le ralentissement du transit colique, favorisé par le manque de fibres, de liquides, d'activité physique et par certains médicaments, dessèche et durcit les selles : exonération retardée, ballonnements et gêne.",
    vitals: [
      { ar: "تكرار التغوط", fr: "Fréquence des selles", v: "1", unitAr: "مرة/أسبوع", unitFr: "fois/semaine", kind: "level", level: 0.18, tone: "amber" },
      { ar: "انتفاخ البطن", fr: "Ballonnement", v: "5/10", unitAr: "", unitFr: "", kind: "level", level: 0.5, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "72", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 72, tone: "teal" }
    ]
  },
  "gerd": {
    organs: ["stomach"], pulse: { bpm: 76, breath: 16 },
    spots: [{ pos: [0.012, 0.585, 0.045], organ: "stomach", ar: "المريء", fr: "Œsophage" }],
    captionAr: "ضعف العضلة العاصرة السفلية للمريء يسمح بارتجاع حمض المعدة إلى المريء، فيسبب حرقة خلف القص تزداد بعد الطعام وعند الاستلقاء.",
    captionFr: "La faiblesse du sphincter inférieur de l'œsophage laisse remonter l'acide gastrique dans l'œsophage : brûlures rétrosternales majorées après les repas et en position couchée.",
    vitals: [
      { ar: "حرقة الصدر", fr: "Brûlures rétrosternales", v: "7/10", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "amber" },
      { ar: "الحموضة الليلية", fr: "Reflux nocturne", v: "6/10", unitAr: "", unitFr: "", kind: "level", level: 0.6, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "76", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 76, tone: "teal" }
    ]
  },
  "peptic-ulcer": {
    organs: ["stomach"], pulse: { bpm: 80, breath: 16 },
    spots: [{ pos: [0.05, 0.47, 0.075], organ: "stomach", ar: "قرحة المعدة", fr: "Ulcère gastrique" }],
    captionAr: "اختلال التوازن بين حمض المعدة والطبقة الواقية للمخاطة (غالباً بفعل جرثومة المعدة أو مضادات الالتهاب) يحفر قرحة في جدار المعدة أو الإثنا عشر تسبب ألماً حارقاً وقد تنزف.",
    captionFr: "Le déséquilibre entre l'acide gastrique et la barrière muqueuse (souvent dû à Helicobacter pylori ou aux AINS) creuse un ulcère dans la paroi de l'estomac ou du duodénum : douleur cuisante, avec risque d'hémorragie.",
    vitals: [
      { ar: "ألم أعلى البطن", fr: "Douleur épigastrique", v: "7/10", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "amber" },
      { ar: "الغثيان والحرقة", fr: "Nausées et brûlures", v: "5/10", unitAr: "", unitFr: "", kind: "level", level: 0.5, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "80", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 80, tone: "teal" }
    ]
  },
  "malnutrition": {
    organs: ["stomach", "intestines"], pulse: { bpm: 64, breath: 16 },
    captionAr: "نقص المدخول الغذائي وسوء الامتصاص والالتهاب المزمن يستنزفان مخزون البروتين والطاقة، فيضمر العضل وتضعف المناعة ويتباطأ الشفاء وتزداد الهشاشة.",
    captionFr: "La diminution des apports, la malabsorption et l'inflammation chronique épuisent les réserves de protéines et d'énergie : fonte musculaire, baisse de l'immunité, cicatrisation ralentie et fragilité accrue.",
    vitals: [
      { ar: "مؤشر كتلة الجسم", fr: "Indice de masse corporelle", v: "17.5", unitAr: "كغ/م²", unitFr: "kg/m²", kind: "level", level: 0.3, tone: "amber" },
      { ar: "الألبومين", fr: "Albumine", v: "2.9", unitAr: "غ/دل", unitFr: "g/dL", kind: "level", level: 0.32, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "64", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 64, tone: "teal" }
    ]
  },
  "dehydration": {
    organs: ["kidneys", "vessels"], pulse: { bpm: 104, breath: 20 },
    captionAr: "فقدان السوائل أو قلة شرب الماء (لضعف الإحساس بالعطش) يقلل حجم الدم فيتسارع القلب ويهبط الضغط عند الوقوف، وتقلّ كفاءة الكلى ويزداد التشوش.",
    captionFr: "La perte de liquides ou un apport hydrique insuffisant (soif émoussée) réduit le volume sanguin : le cœur s'accélère, la pression chute au lever, les reins filtrent moins bien et la confusion augmente.",
    vitals: [
      { ar: "درجة الترطيب", fr: "Niveau d'hydratation", v: "30 %", unitAr: "", unitFr: "", kind: "level", level: 0.3, tone: "red" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "104", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 104, tone: "red" },
      { ar: "ضغط الدم", fr: "Pression artérielle", v: "92/58", unitAr: "ملم زئبق", unitFr: "mmHg", kind: "pulse", bpm: 104, tone: "amber" }
    ]
  },

  /* ================= RENAL ================= */
  "ckd": {
    organs: ["kidneys"], pulse: { bpm: 78, breath: 16 },
    captionAr: "تلف تدريجي لوحدات الكلى (غالباً بسبب السكري وارتفاع الضغط) يقلل ترشيح الدم، فتنخفض كفاءة الكلى وتتراكم الفضلات ويرتفع الضغط وتختل الأملاح وقد يحدث فقر دم.",
    captionFr: "L'atteinte progressive des néphrons (souvent liée au diabète et à l'hypertension) réduit la filtration du sang : déchets accumulés, pression artérielle plus élevée, désordres hydro-électrolytiques et anémie.",
    vitals: [
      { ar: "معدل الترشيح الكبيبي eGFR", fr: "Débit de filtration glomérulaire (DFG)", v: "28", unitAr: "مل/د/1.73م²", unitFr: "mL/min/1,73 m²", kind: "level", level: 0.28, tone: "red" },
      { ar: "الكرياتينين", fr: "Créatinine", v: "2.8", unitAr: "ملغ/دل", unitFr: "mg/dL", kind: "level", level: 0.75, tone: "amber" },
      { ar: "ضغط الدم", fr: "Pression artérielle", v: "156/94", unitAr: "ملم زئبق", unitFr: "mmHg", kind: "pulse", bpm: 78, tone: "red" }
    ]
  },
  "uti": {
    organs: ["bladder"], pulse: { bpm: 92, breath: 18 },
    spots: [{ pos: [0, 0.175, 0.06], organ: "bladder", ar: "التهاب المثانة", fr: "Inflammation de la vessie" }],
    captionAr: "صعود الجراثيم من منطقة الحوض عبر الإحليل إلى المثانة يهيّج جدارها، فيسبب حرقة وتبولاً متكرراً وعكراً، وقد يصعد إلى الكلى خاصة عند المسنين.",
    captionFr: "La remontée de germes de la région périnéale par l'urètre irrite la paroi vésicale : brûlures, envies fréquentes, urines troubles, avec risque de diffusion aux reins, surtout chez le senior.",
    vitals: [
      { ar: "الحرارة", fr: "Température", v: "38.2", unitAr: "°م", unitFr: "°C", kind: "level", level: 0.84, tone: "red" },
      { ar: "حرقة البول", fr: "Brûlures mictionnelles", v: "7/10", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "92", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 92, tone: "red" }
    ]
  },
  "incontinence": {
    organs: ["bladder"], pulse: { bpm: 76, breath: 16 },
    captionAr: "ضعف عضلات قاع الحوض وفرط نشاط المثانة أو انسداد المخرج (عند الرجال) يجعل التحكم بالتبول صعباً، فتحدث تسربات عند الضحك أو السعال أو قبل الوصول إلى الحمام.",
    captionFr: "La faiblesse du plancher pelvien, une vessie hyperactive ou un obstacle à l'évacuation (chez l'homme) compromettent le contrôle urinaire : fuites à l'effort, au rire ou avant d'atteindre les toilettes.",
    vitals: [
      { ar: "التحكم بالبول", fr: "Contrôle urinaire", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "amber" },
      { ar: "التبول الليلي", fr: "Lever nocturne", v: "4", unitAr: "مرات", unitFr: "fois", kind: "level", level: 0.6, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "76", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 76, tone: "teal" }
    ]
  },
  "bph": {
    organs: ["prostate", "bladder"], pulse: { bpm: 76, breath: 16 },
    captionAr: "تضخم البروستات الحميد يضغط على الإحليل أسفل المثانة فيعيق تدفق البول، فتتعب المثانة تدريجياً ويظهر تبول ليلي متكرر وتقطيع وضعف في مجرى البول.",
    captionFr: "L'hypertrophie bénigne de la prostate comprime l'urètre sous la vessie et gêne l'écoulement de l'urine : la vessie se fatigue, avec nycturie, jet faible et discontinu.",
    vitals: [
      { ar: "قوة مجرى البول", fr: "Débit urinaire", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "amber" },
      { ar: "حجم البروستات", fr: "Volume prostatique", v: "45", unitAr: "سم³", unitFr: "cm³", kind: "level", level: 0.68, tone: "amber" },
      { ar: "التبول الليلي", fr: "Nycturie", v: "4", unitAr: "مرات", unitFr: "fois", kind: "level", level: 0.6, tone: "amber" }
    ]
  },
  "erectile": {
    organs: ["vessels"], pulse: { bpm: 74, breath: 16 },
    spots: [{ pos: [0, 0.015, 0.08], organ: "vessels", ar: "الأوعية الدموية للعضو", fr: "Vaisseaux érectiles" }],
    captionAr: "الانتصاب عملية وعائية عصبية: تضيّق الشرايين وأمراض الأوعية الصغيرة وخلل الأعصاب أو الهرمونات وبعض الأدوية تمنع امتلاء الجسم الكهفي بالدم الكافي.",
    captionFr: "L'érection est un phénomène vasculaire et nerveux : le rétrécissement artériel, l'atteinte des petites artères, des nerfs ou des hormones et certains médicaments empêchent le remplissage suffisant des corps caverneux.",
    vitals: [
      { ar: "جودة الانتصاب", fr: "Qualité de l'érection", v: "2/5", unitAr: "", unitFr: "", kind: "level", level: 0.4, tone: "amber" },
      { ar: "التدفق الدموي", fr: "Afflux sanguin", v: "45 %", unitAr: "", unitFr: "", kind: "level", level: 0.45, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "74", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 74, tone: "teal" }
    ]
  },

  /* ================= SENSES ================= */
  "cataract": {
    organs: ["eyes"], pulse: { bpm: 72, breath: 16 },
    captionAr: "تكتّل بروتينات عدسة العين مع العمر يفقدها شفافيتها، فيتشتت الضوء ويضباب النظر وتزداد الحساسية للوهج وتضعف الرؤية الليلية.",
    captionFr: "L'agrégation des protéines du cristallin avec l'âge lui fait perdre sa transparence : la lumière se diffuse, la vision se voile, l'éblouissement augmente et la vision nocturne baisse.",
    vitals: [
      { ar: "وضوح الرؤية", fr: "Acuité visuelle", v: "40 %", unitAr: "", unitFr: "", kind: "level", level: 0.4, tone: "violet" },
      { ar: "الحساسية للوهج", fr: "Éblouissement", v: "7/10", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "amber" },
      { ar: "الرؤية الليلية", fr: "Vision nocturne", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "violet" }
    ]
  },
  "glaucoma": {
    organs: ["eyes"], pulse: { bpm: 74, breath: 16 },
    captionAr: "ارتفاع ضغط العين يضغط تدريجياً على العصب البصري فيتلف أليافه بصمت، فيضيق المجال البصري من الأطراف دون ألم حتى مراحل متقدمة.",
    captionFr: "L'élévation de la pression intraoculaire comprime progressivement le nerf optique et détruit ses fibres en silence : le champ visuel se rétrécit par la périphérie, sans douleur, jusqu'à un stade avancé.",
    vitals: [
      { ar: "ضغط العين", fr: "Pression intraoculaire", v: "28", unitAr: "ملم زئبق", unitFr: "mmHg", kind: "level", level: 0.78, tone: "red" },
      { ar: "المجال البصري", fr: "Champ visuel", v: "65 %", unitAr: "", unitFr: "", kind: "level", level: 0.65, tone: "violet" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "74", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 74, tone: "teal" }
    ]
  },
  "amd": {
    organs: ["eyes"], pulse: { bpm: 74, breath: 16 },
    captionAr: "ضمور منطقة البقعة المركزية في الشبكية (مع ترسبات و/أو أوعية غير طبيعية) يضرب الرؤية المركزية اللازمة للقراءة وتمييز الوجوه، مع بقاء الرؤية الجانبية.",
    captionFr: "La dégénérescence de la macula (dépôts et/ou vaisseaux anormaux) atteint la vision centrale nécessaire à la lecture et à la reconnaissance des visages, tandis que la vision périphérique est conservée.",
    vitals: [
      { ar: "الرؤية المركزية", fr: "Vision centrale", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "red" },
      { ar: "الرؤية المحيطية", fr: "Vision périphérique", v: "85 %", unitAr: "", unitFr: "", kind: "level", level: 0.85, tone: "teal" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "74", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 74, tone: "teal" }
    ]
  },
  "hearing-loss": {
    organs: ["ear"], pulse: { bpm: 72, breath: 16 },
    captionAr: "تلف خلايا الشعر الحسية في الأذن الداخلية مع العمر يقلّل حساسية الترددات العالية أولاً، فيصعب فهم الكلام خاصة مع الضجيج ويرتفع خطر العزلة والخرف.",
    captionFr: "La dégénérescence des cellules ciliées de l'oreille interne avec l'âge réduit d'abord la sensibilité aux fréquences aiguës : comprendre la parole devient difficile, surtout dans le bruit, avec un risque accru d'isolement et de déclin cognitif.",
    vitals: [
      { ar: "حدة السمع", fr: "Acuité auditive", v: "45 %", unitAr: "", unitFr: "", kind: "level", level: 0.45, tone: "violet" },
      { ar: "فهم الكلام في الضجيج", fr: "Intelligibilité dans le bruit", v: "30 %", unitAr: "", unitFr: "", kind: "level", level: 0.3, tone: "violet" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "72", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 72, tone: "teal" }
    ]
  },
  "vertigo": {
    organs: ["ear", "brain"], pulse: { bpm: 80, breath: 16 },
    captionAr: "انفصال بلورات الكالسيوم الصغيرة داخل القنوات الهلالية للأذن الداخلية يرسل إشارات توازن خاطئة إلى الدماغ، فتظهر نوبات دوار دورانية قصيرة مرتبطة بتحريك الرأس.",
    captionFr: "Le déplacement de petits cristaux de calcium dans les canaux semi-circulaires de l'oreille interne envoie au cerveau des signaux d'équilibre erronés : vertiges rotatoires brefs déclenchés par les mouvements de tête.",
    vitals: [
      { ar: "التوازن", fr: "Équilibre", v: "30 %", unitAr: "", unitFr: "", kind: "level", level: 0.3, tone: "violet" },
      { ar: "شدة الدوار", fr: "Intensité du vertige", v: "7/10", unitAr: "", unitFr: "", kind: "level", level: 0.7, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "80", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 80, tone: "teal" }
    ]
  },

  /* ================= GERIATRIC ================= */
  "pressure-ulcers": {
    organs: [], pulse: { bpm: 84, breath: 18 },
    spots: [
      { pos: [0, 0.115, -0.105], organ: "skin", ar: "قرحة العجز (أسفل الظهر)", fr: "Escarre sacrée" },
      { pos: [0.095, -0.975, -0.045], organ: "skin", ar: "قرحة الكعب", fr: "Escarre du talon" }
    ],
    captionAr: "الضغط المستمر على الجلد فوق النتوءات العظمية (العجز، الورك، الكعب) مع قلة الحركة وسوء التغذية يقطع تروية الجلد، فتتكون قرحة قد تتعمق وتلتهب.",
    captionFr: "La pression prolongée sur la peau au-dessus des reliefs osseux (sacrum, hanche, talon), associée à l'immobilité et à la dénutrition, interrompt la perfusion cutanée : une escarre se creuse et peut s'infecter.",
    vitals: [
      { ar: "سلامة الجلد", fr: "État de la peau", v: "30 %", unitAr: "", unitFr: "", kind: "level", level: 0.3, tone: "red" },
      { ar: "التئام القرحة", fr: "Cicatrisation de l'escarre", v: "35 %", unitAr: "", unitFr: "", kind: "level", level: 0.35, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "84", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 84, tone: "teal" }
    ]
  },
  "shingles": {
    organs: ["spine"], pulse: { bpm: 88, breath: 18 },
    spots: [
      { pos: [0.085, 0.43, 0.085], organ: "skin", ar: "طفح جلدي على مسار العصب", fr: "Éruption sur le trajet nerveux" },
      { pos: [-0.105, 0.37, 0.05], organ: "skin", ar: "", fr: "" },
      { pos: [0.11, 0.33, 0.045], organ: "skin", ar: "", fr: "" }
    ],
    captionAr: "إعادة تنشيط فيروس الحماق (الجديري المائي) الكامن في العصب بعد سنوات يسبب التهاباً عصبياً مؤلماً يتبعه طفح حويصلي مؤلم على جانب واحد من الجسم.",
    captionFr: "La réactivation du virus de la varicelle, resté latent dans un ganglion nerveux, provoque une inflammation nerveuse douloureuse suivie d'une éruption vésiculeuse unilatérale.",
    vitals: [
      { ar: "ألم الأعصاب", fr: "Douleur neuropathique", v: "8/10", unitAr: "", unitFr: "", kind: "level", level: 0.8, tone: "red" },
      { ar: "شدة الطفح الجلدي", fr: "Intensité de l'éruption", v: "6/10", unitAr: "", unitFr: "", kind: "level", level: 0.6, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "88", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 88, tone: "teal" }
    ]
  },
  "anemia": {
    organs: ["vessels"], pulse: { bpm: 96, breath: 20 },
    captionAr: "نقص عدد الكريات الحمراء أو الهيموغلوبين (غالباً بسبب نقص الحديد أو النزف الخفي أو الأمراض المزمنة) يقلل حمل الأكسجين للأنسجة، فيتسارع القلب ويظهر شحوب وإرهاق وضيق نفس.",
    captionFr: "La baisse des globules rouges ou de l'hémoglobine (souvent carence en fer, saignement occulte ou maladie chronique) réduit le transport de l'oxygène : le cœur s'accélère, pâleur, fatigue et essoufflement apparaissent.",
    vitals: [
      { ar: "الهيموغلوبين", fr: "Hémoglobine", v: "9.2", unitAr: "غ/دل", unitFr: "g/dL", kind: "level", level: 0.55, tone: "amber" },
      { ar: "تشبع الأكسجين", fr: "Saturation en oxygène", v: "93 %", unitAr: "", unitFr: "", kind: "level", level: 0.93, tone: "amber" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "96", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 96, tone: "red" }
    ]
  },
  "polypharmacy": {
    organs: ["stomach"], pulse: { bpm: 76, breath: 16 },
    captionAr: "تناول خمسة أدوية أو أكثر في الوقت نفسه يزيد خطر التفاعلات الدوائية والآثار الجانبية (هبوط ضغط، نزف، تشوش، سقوط)، خاصة مع تغيّر استقلاب الكبد والكلى مع العمر.",
    captionFr: "Prendre cinq médicaments ou plus simultanément augmente le risque d'interactions et d'effets indésirables (hypotension, saignements, confusion, chutes), d'autant que le foie et les reins vieillissants modifient le métabolisme des médicaments.",
    vitals: [
      { ar: "عدد الأدوية اليومية", fr: "Nombre de médicaments", v: "9", unitAr: "دواء", unitFr: "médicaments", kind: "level", level: 0.9, tone: "amber" },
      { ar: "خطر التفاعلات الدوائية", fr: "Risque d'interactions", v: "75 %", unitAr: "", unitFr: "", kind: "level", level: 0.75, tone: "red" },
      { ar: "الالتزام بالعلاج", fr: "Observance thérapeutique", v: "55 %", unitAr: "", unitFr: "", kind: "level", level: 0.55, tone: "teal" }
    ]
  },
  "frailty": {
    organs: ["brain"], pulse: { bpm: 68, breath: 18 },
    spots: [{ pos: [0.09, -0.22, 0.075], organ: "muscle", ar: "ضعف العضلات", fr: "Faiblesse musculaire" }],
    captionAr: "هشاشة متعددة الأجهزة: ضعف العضلات والطاقة والمقاومة للضغوط مع التهاب مزمن منخفض الدرجة، تجعل المسنّ عرضة للسقوط والكسر والهذيان وفقدان الاستقلالية عند أي مرض بسيط.",
    captionFr: "Une vulnérabilité multi-systémique : faiblesse musculaire, baisse d'énergie et de réserves, inflammation chronique de bas grade — exposant le senior aux chutes, fractures, confusion et perte d'autonomie au moindre stress.",
    vitals: [
      { ar: "قوة القبضة", fr: "Force de préhension", v: "16", unitAr: "كغ", unitFr: "kg", kind: "level", level: 0.27, tone: "amber" },
      { ar: "سرعة المشي", fr: "Vitesse de marche", v: "0.6", unitAr: "م/ث", unitFr: "m/s", kind: "level", level: 0.3, tone: "amber" },
      { ar: "النشاط البدني", fr: "Activité physique", v: "30 %", unitAr: "", unitFr: "", kind: "level", level: 0.3, tone: "violet" }
    ]
  },
  "cancer-screening": {
    organs: ["intestines"], pulse: { bpm: 72, breath: 16 },
    spots: [
      { pos: [-0.075, 0.585, 0.07], organ: "lungs", ar: "الرئة", fr: "Poumon" },
      { pos: [0.05, 0.22, 0.075], organ: "intestines", ar: "القولون", fr: "Côlon" },
      { pos: [0, 0.11, 0.06], organ: "prostate", ar: "البروستات", fr: "Prostate" }
    ],
    captionAr: "الفحص الدوري المبكر (القولون، الثدي، عنق الرحم، الرئة، البروستات حسب العمر والخطورة) يكشف الأورام قبل انتشارها، حين يكون العلاج أبسط وفرص الشفاء أعلى.",
    captionFr: "Le dépistage précoce et régulier (côlon, sein, col de l'utérus, poumon, prostate selon l'âge et le risque) détecte les cancers avant leur extension, quand le traitement est plus simple et les chances de guérison meilleures.",
    vitals: [
      { ar: "الالتزام بالفحص الدوري", fr: "Participation au dépistage", v: "60 %", unitAr: "", unitFr: "", kind: "level", level: 0.6, tone: "teal" },
      { ar: "الكشف في مرحلة مبكرة", fr: "Détection à un stade précoce", v: "80 %", unitAr: "", unitFr: "", kind: "level", level: 0.8, tone: "teal" },
      { ar: "نبض القلب", fr: "Fréquence cardiaque", v: "72", unitAr: "نبضة/د", unitFr: "bpm", kind: "ecg", bpm: 72, tone: "teal" }
    ]
  }
};
