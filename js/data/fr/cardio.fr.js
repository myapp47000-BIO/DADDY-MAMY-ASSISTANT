/* Maladies cardiovasculaires — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'hypertension',
  name: 'Hypertension artérielle',
  prevalence: 'Touche plus de 65 % des personnes de plus de 60 ans, et la proportion augmente avec l’âge',
  overview: 'La maladie chronique la plus fréquente chez le sujet âgé, surnommée « tueur silencieux » car elle reste souvent asymptomatique jusqu’à la survenue de complications. Elle augmente le risque d’accident vasculaire cérébral, d’insuffisance cardiaque, de maladie rénale et de démence vasculaire, et c’est une affection largement contrôlable.',
  causes: [
    'Artériosclérose des grosses artères et perte d’élasticité avec l’âge (l’hypertension systolique isolée est très fréquente)',
    'Hérédité et facteurs environnementaux : excès de sel, obésité, sédentarité, stress chronique',
    'Hyperactivité du système nerveux sympathique et trouble de la régulation rénale du sodium',
    'Causes secondaires : sténose de l’artère rénale, hyperaldostéronisme primaire, apnées du sommeil, hyperthyroïdie',
    'Médicaments qui élèvent la tension : AINS, corticoïdes, certains antidépresseurs et décongestionnants',
    'Excès d’alcool, boissons énergisantes et café concentré'
  ],
  symptoms: [
    'Souvent totalement asymptomatique — découverte donc fortuite ou lors d’une complication',
    'Céphalées légères ou lourdeur de la nuque surtout au réveil, vertiges, acouphènes',
    'Palpitations ou saignements de nez répétés (épistaxis)',
    'Essoufflement à l’effort ou en position couchée, gonflement des pieds (signes d’insuffisance cardiaque)',
    'Vision trouble ou phosphènes (rétinopathie hypertensive)'
  ],
  diagnosis: [
    'Mesure de la tension au cabinet avec un appareil calibré, après 5 minutes de repos, lors d’au moins deux consultations distinctes',
    'Automesure tensionnelle (7 jours, matin et soir) ou MAPA sur 24 h pour dépister l’hypertension nocturne et l’effet blouse blanche',
    'Mesure en position assise puis debout pour dépister l’hypotension orthostatique fréquente chez le sujet âgé',
    'Fond d’œil, ECG, analyse d’urine, fonction rénale et ionogramme',
    'Recherche d’une cause secondaire en cas de : résistance à trois traitements, élévation brutale sévère ou hypokaliémie inexpliquée'
  ],
  biomarkers: [
    { k: 'Créatinine et DFG (eGFR)', v: 'Évaluation de la fonction rénale avant et après introduction des IEC/ARA2' },
    { k: 'Potassium et sodium', v: 'Surveillance des troubles ioniques, surtout avec diurétiques et bloqueurs' },
    { k: 'Albuminurie/créatininurie', v: 'Dépistage précoce de l’atteinte rénale cible' },
    { k: 'HbA1c et glycémie à jeun', v: 'Évaluation du syndrome métabolique associé' },
    { k: 'TSH', v: 'Éliminer une hyper ou hypothyroïdie' },
    { k: 'Aldostérone/rénine', v: 'En cas de suspicion d’hyperaldostéronisme primaire' }
  ],
  modern: [
    'Modification du mode de vie en premier : sel à moins de 5 g/jour, régime DASH riche en légumes, fruits et produits laitiers faibles en matières grasses',
    'Activité physique aérobie modérée (30 minutes de marche la plupart des jours) selon les capacités, et perte de poids en cas d’obésité',
    'Traitement de première intention : inhibiteurs calciques (amlodipine) et IEC ou ARA2 (périndopril, losartan), avec ajout d’un diurétique thiazidique (indapamide) si besoin',
    'Objectif général inférieur à 140/90 mmHg, avec abaissement supplémentaire à 130/80 si toléré cliniquement, et objectif individualisé en cas de fragilité sévère pour éviter hypotension et chutes',
    'Éviter les diurétiques puissants et les alpha-bloquants chez les sujets âgés à risque de chute',
    'Revoir la liste des médicaments à chaque visite et simplifier les prises (une fois par jour) pour améliorer l’observance'
  ],
  traditional: [
    'Réduire le sodium et augmenter le potassium alimentaire (banane, abricots secs, légumes verts) avec grande prudence chez les insuffisants rénaux ou sous IEC',
    'Hibiscus (bissap) : abaisse légèrement la tension ; à éviter avec diurétiques et anti-inflammatoires',
    'Ail vieilli et extraits standardisés : effet adjuvant léger ; prudence avec les anticoagulants',
    'Betterave grâce aux nitrates naturels, grenade et huile d’olive vierge : amélioration de la fonction endothéliale',
    'Techniques de relaxation : respiration profonde lente, méditation, yoga doux, écoute du Coran ou musique apaisante',
    'Prudence : la réglisse et le ginseng élèvent la tension ; consultez le médecin avant toute plante pour éviter les interactions'
  ],
  prevention: [
    'Mesure tensionnelle régulière et surveillance à domicile avec un appareil fiable en notant les valeurs',
    'Réduire le sel, les conserves, la restauration rapide et les sauces prêtes à l’emploi',
    'Maintenir un poids sain et un tour de taille inférieur à 102 cm chez l’homme et 88 cm chez la femme',
    'Arrêt du tabac et éviter les boissons alcoolisées',
    'Sommeil suffisant (7–8 heures) et gestion saine du stress',
    'Traiter les apnées du sommeil si présentes'
  ],
  recommendations: [
    'Mesurez la tension assis puis debout après une minute pour dépister l’hypotension orthostatique responsable de chutes',
    'Ne mesurez pas la tension juste après le café, le tabac ou un effort ; reposez-vous 5 minutes d’abord',
    'N’arrêtez jamais le traitement de vous-même quand les symptômes s’améliorent : c’est une maladie chronique',
    'Tenez un carnet de mesures à partager avec le médecin à chaque visite',
    'Méfiez-vous des décongestionnants nasaux et des anti-inflammatoires (ibuprofène) qui élèvent la tension et affaiblissent l’effet des médicaments',
    'Prévention des chutes : levez-vous lentement du lit, buvez suffisamment et évitez de vous lever brusquement'
  ],
  redFlags: [
    'Tension 180/120 ou plus avec douleur thoracique, essoufflement, vision trouble ou parole incohérente — urgences immédiates',
    'Faiblesse soudaine d’un membre, déviation de la bouche ou difficulté à parler (suspicion d’AVC)',
    'Hypotension avec vertiges sévères ou malaises répétés',
    'Douleur thoracique oppressante irradiant au bras ou à la mâchoire avec sueurs'
  ],
  keywords: ['tension', 'hypertension', 'tueur silencieux', 'pression artérielle', 'pressure', 'hypertension artérielle']
},
{
  id: 'cad',
  name: 'Maladie coronarienne (angor)',
  prevalence: 'Première cause de décès chez les personnes âgées des deux sexes',
  overview: 'Rétrécissement des artères coronaires qui nourrissent le muscle cardiaque par accumulation de plaques d’athérome, réduisant le débit sanguin et provoquant une ischémie. Chez le sujet âgé, la présentation est souvent atypique : essoufflement ou fatigue plutôt que la douleur thoracique classique.',
  causes: [
    'Athérosclérose : cholestérol élevé, tabac, diabète, hypertension',
    'Vieillissement et perte d’élasticité des artères',
    'Hérédité et antécédents familiaux précoces de maladie cardiaque',
    'Obésité, sédentarité et stress chronique',
    'Facteurs aggravants : anémie, hyperthyroïdie, tachycardie, hypertension non contrôlée'
  ],
  symptoms: [
    'Douleur, serrement ou lourdeur rétrosternale apparaissant à l’effort ou à l’émotion et cédant au repos',
    'Chez le sujet âgé, la douleur peut manquer et laisser place à un essoufflement d’effort, une fatigue inhabituelle ou des nausées',
    'La douleur peut irradier vers l’épaule, le bras, le dos, la mâchoire ou l’épigastre',
    'Angor stable : symptômes prévisibles et répétés ; angor instable : symptômes nouveaux ou d’intensité croissante (urgence)',
    'Signes annonciateurs d’infarctus : douleur intense persistante plus de 20 minutes, sueurs froides, angoisse, nausées'
  ],
  diagnosis: [
    'Électrocardiogramme (peut être normal entre les crises — n’élimine pas le diagnostic)',
    'Épreuve d’effort, échocardiographie de stress ou scintigraphie d’effort pour ceux qui ne peuvent pas faire d’effort',
    'Échocardiographie pour évaluer la fonction ventriculaire gauche et les anomalies structurelles',
    'Angioscanner coronaire ou coronarographie en cas de suspicion',
    'Holter ECG pour dépister l’ischémie silencieuse'
  ],
  biomarkers: [
    { k: 'Troponine hypersensible', v: 'Étalon-or du diagnostic d’infarctus du myocarde aigu' },
    { k: 'Cholestérol total et LDL', v: 'Un LDL élevé est un facteur de risque majeur et traitable' },
    { k: 'HbA1c', v: 'Le diabète double le risque et masque les symptômes' },
    { k: 'Créatinine et DFG', v: 'Évaluation rénale avant produit de contraste et médicaments' },
    { k: 'Hémoglobine', v: 'L’anémie aggrave l’ischémie cardiaque et impose d’en chercher la cause' },
    { k: 'NT-proBNP', v: 'En cas de suspicion d’insuffisance cardiaque associée' }
  ],
  modern: [
    'Aspirine ou clopidogrel comme prévention de base avec bêtabloquants et IEC selon les besoins',
    'Statines à forte intensité pour abaisser le LDL à moins de 70 mg/dL (ou moins de 55 en prévention secondaire à haut risque)',
    'Trinitrine sublinguale pour soulager la crise, et antiangineux (inhibiteurs calciques) si nécessaire',
    'Coronarographie avec stents ou chirurgie (pontage aorto-coronarien) selon la sévérité de l’atteinte et les symptômes',
    'Réadaptation cardiaque adaptée au sujet âgé : programme de marche progressive encadré',
    'Contrôle strict des facteurs de risque : tension, diabète, tabac, poids'
  ],
  traditional: [
    'Régime méditerranéen : huile d’olive, poisson, céréales complètes, légumes et fruits colorés, noix',
    'Oméga-3 (huile de poisson) à dose modérée après avis médical ; prudence avec les anticoagulants',
    'Avoine et fibres solubles pour abaisser le cholestérol, ail vieilli comme adjuvant',
    'Exercices respiratoires et relaxation, éviter les efforts brusques par grand froid',
    'Prudence : le ginkgo et le ginseng peuvent interagir avec l’aspirine et les anticoagulants ; éviter les stimulants et tout ce qui accélère le pouls'
  ],
  prevention: [
    'Arrêt complet du tabac — le plus grand bénéfice préventif en un an',
    'Alimentation pauvre en graisses saturées et trans, riche en fibres',
    'Activité physique régulière 150 minutes par semaine selon la tolérance',
    'Contrôle précis de la tension, du diabète et du cholestérol avec suivi régulier',
    'Maintien d’un poids sain et d’un tour de taille optimal',
    'Éviter le stress intense et l’exposition au froid rigoureux sans protection'
  ],
  recommendations: [
    'Chez le sujet âgé, l’essoufflement ou la fatigue inexpliquée peut être le seul symptôme — ne le négligez pas',
    'Gardez toujours la trinitrine sublinguale sur vous et prenez un comprimé en position assise dès l’apparition de la douleur (risque d’hypotension)',
    'Si la douleur ne cède pas après un comprimé au bout de 5 minutes, appelez immédiatement les secours',
    'N’arrêtez pas l’aspirine ou la statine de vous-même',
    'Maintenez une activité physique quotidienne dans le cadre d’une réadaptation sécurisée',
    'Faites contrôler régulièrement dents et gencives et réduisez les inflammations chroniques'
  ],
  redFlags: [
    'Douleur thoracique intense et oppressante persistant plus de 20 minutes, non soulagée par le repos ou la trinitrine — urgences immédiates',
    'Douleur thoracique avec sueurs froides, nausées et essoufflement sévère',
    'Malaise ou palpitations rapides persistantes avec vertiges',
    'Première apparition d’un angor ou augmentation de son intensité et de sa fréquence (angor instable)'
  ],
  keywords: ['angine', 'angor', 'cœur', 'coronaires', 'infarctus', 'coronary', 'crise cardiaque']
},
{
  id: 'heart-failure',
  name: 'Insuffisance cardiaque chronique',
  prevalence: 'Touche environ 10 % des personnes de plus de 70 ans, et augmente avec la fragilité et les maladies multiples',
  overview: 'Incapacité du cœur à pomper suffisamment de sang pour les besoins de l’organisme, avec accumulation de liquide dans les poumons et les pieds. Chez le sujet âgé, il s’agit souvent d’une insuffisance cardiaque à fraction d’éjection préservée (ICFEP) liée à la rigidité et à l’hypertrophie ventriculaire avec l’hypertension.',
  causes: [
    'Maladie coronarienne et infarctus antérieurs (cause la plus fréquente)',
    'Hypertension artérielle chronique non contrôlée',
    'Valvulopathies dégénératives (rétrécissement aortique surtout chez le sujet âgé)',
    'Fibrillation atriale et troubles du rythme',
    'Cardiomyopathie, diabète, obésité, anémie chronique',
    'Médicaments favorisants : AINS, certains antidiabétiques (pioglitazone), corticoïdes'
  ],
  symptoms: [
    'Essoufflement à l’effort, puis aux activités légères, puis au repos',
    'Orthopnée (arrêt respiratoire nocturne) et besoin de surélever la tête avec plusieurs oreillers',
    'Gonflement des pieds, des chevilles et des jambes (œdèmes) et prise de poids brutale',
    'Fatigue générale, épuisement rapide et perte d’appétit',
    'Palpitations, toux nocturne ou expectorations rosées, ballonnement et anorexie',
    'Chez le sujet âgé, les symptômes peuvent se limiter à une asthénie, une confusion mentale et une baisse de la mobilité'
  ],
  diagnosis: [
    'Examen clinique : turgescence jugulaire, crépitants aux bases, râles pulmonaires, œdèmes périphériques',
    'NT-proBNP ou BNP : des valeurs basses normales éliminent presque l’insuffisance cardiaque',
    'Échocardiographie : examen de référence pour la fraction d’éjection, les valves et la pression pulmonaire',
    'ECG et radiographie de thorax (cardiomégalie, congestion pulmonaire, épanchements)',
    'Bilan sanguin : fonction rénale, ionogramme, hémoglobine, thyroïde, bilan martial'
  ],
  biomarkers: [
    { k: 'NT-proBNP', v: 'Élevé ; aide au diagnostic et au suivi (à interpréter avec prudence chez le sujet âgé et l’insuffisant rénal)' },
    { k: 'Créatinine, DFG et potassium', v: 'Indispensables avant et après IEC/ARA2, diurétiques et anti-aldostérones' },
    { k: 'Hémoglobine et Ferritine/TSAT', v: 'Anémie et carence martiale sont fréquentes et bénéficient d’une supplémentation en fer IV' },
    { k: 'TSH', v: 'Éliminer une dysthyroïdie causale ou aggravante' },
    { k: 'Albumine', v: 'Indicateur de l’état nutritionnel et de la malabsorption' },
    { k: 'HbA1c', v: 'Équilibrer le diabète sans baisser excessivement la glycémie' }
  ],
  modern: [
    'Les quatre piliers de l’insuffisance cardiaque à fraction d’éjection réduite : IEC ou ARA2 ou ARNI, bêtabloquants, anti-aldostérones et inhibiteurs SGLT2',
    'Diurétiques de l’anse (furosémide) pour réduire la congestion à la dose efficace minimale avec pesée quotidienne',
    'Inhibiteurs SGLT2 (dapagliflozine, empagliflozine) utiles aussi dans l’insuffisance cardiaque à fraction préservée',
    'Réduction du sel et des graisses, restriction hydrique en cas d’hyponatrémie ou de congestion réfractaire',
    'Traitement de la cause : revascularisation coronarienne, correction valvulaire par cathéter (TAVI), contrôle du rythme',
    'Dispositifs : stimulateur biventriculaire ou défibrillateur (ICD) selon les indications, télésurveillance du poids et des symptômes'
  ],
  traditional: [
    'Compléments nutritionnels après avis médical : coenzyme Q10 et huile de poisson à doses encadrées (prudence avec les anticoagulants)',
    'Restriction du sel et éviter conserves, fromages salés et sauces',
    'L’aubépine (Hawthorn) peut interagir avec la digoxine et les antihypertenseurs — à éviter sans encadrement',
    'Exercices de respiration lente et gymnastique douce en position assise pour prévenir l’amyotrophie',
    'Éviter les plantes diurétiques puissantes ou les diurétiques végétaux sans connaître leur effet sur les ions et les médicaments'
  ],
  prevention: [
    'Contrôle strict de la tension, du diabète et du cholestérol',
    'Arrêt du tabac et éviter l’alcool',
    'Pesée quotidienne le matin après la miction — une prise de 2 kg en 3 jours est un signe d’alerte précoce',
    'Observance médicamenteuse rigoureuse et visites régulières chez le médecin',
    'Prévention de la grippe et de la pneumonie par la vaccination'
  ],
  recommendations: [
    'Pesez-vous chaque jour et notez votre poids ; une élévation brutale signifie une rétention hydrique',
    'Prenez régulièrement vos médicaments et ne les arrêtez pas quand les symptômes s’améliorent',
    'Réduisez le sel à moins de 2–3 g par jour et évitez les aliments industriels',
    'Évitez les AINS car ils provoquent rétention hydrique et dégradation rénale',
    'Vaccin antigrippal annuel et vaccin antipneumococcique',
    'Consultez rapidement en cas d’aggravation de l’essoufflement, de gonflement des jambes ou de prise de poids rapide'
  ],
  redFlags: [
    'Essoufflement sévère au repos ou impossibilité de dormir allongé — urgences immédiates',
    'Toux avec expectorations rosées et mousseuses',
    'Douleur thoracique avec sueurs ou malaise',
    'Prise de poids rapide de plus de 2 kg en 3 jours avec aggravation des symptômes'
  ],
  keywords: ['insuffisance cardiaque', 'défaillance cardiaque', 'essoufflement', 'jambes gonflées', 'heart failure', 'ICFEP']
},
{
  id: 'afib',
  name: 'Fibrillation atriale',
  prevalence: 'Touche environ 10–15 % des personnes de plus de 75 ans, et augmente avec l’insuffisance cardiaque et le diabète',
  overview: 'Le trouble du rythme le plus fréquent chez le sujet âgé, caractérisé par un pouls irrégulier et parfois rapide. Le danger principal est la formation de caillots dans l’oreillette gauche qui migrent vers le cerveau et provoquent un AVC ; la prévention thrombo-embolique en est donc la pierre angulaire.',
  causes: [
    'Hypertension artérielle chronique (cause la plus fréquente)',
    'Maladie coronarienne, insuffisance cardiaque et dilatation de l’oreillette',
    'Valvulopathies mitrales et maladies thyroïdiennes (hyperthyroïdie)',
    'Apnées du sommeil, obésité, diabète',
    'Alcool, stimulants et stress intense',
    'Vieillissement et fibrose atriale'
  ],
  symptoms: [
    'Palpitations ou battements dans la poitrine, ou sensation que le cœur « saute un battement »',
    'Peut être totalement asymptomatique et découverte fortuitement à l’ECG',
    'Essoufflement et fatigue rapide à l’effort, vertiges ou lipothymies',
    'Parfois angor ou insuffisance cardiaque aiguë',
    'Chez le sujet âgé, peut se manifester par un déclin cognitif ou un délire'
  ],
  diagnosis: [
    'ECG : absence d’ondes P et irrégularité des intervalles RR (diagnostique si la crise est enregistrée)',
    'Holter 24–48 h ou appareil portable pour dépister la fibrillation paroxystique',
    'Échocardiographie pour évaluer la taille de l’oreillette, la fonction ventriculaire, les valves et éliminer un thrombus',
    'Bilans : TSH, ionogramme, hémoglobine, fonction rénale',
    'Évaluation du risque d’AVC (CHA2DS2-VASc) et du risque hémorragique (HAS-BLED) pour choisir l’anticoagulant'
  ],
  biomarkers: [
    { k: 'TSH', v: 'L’hyperthyroïdie est une cause fréquente de fibrillation atriale à éliminer' },
    { k: 'Créatinine et DFG', v: 'Indispensables pour adapter la posologie des anticoagulants directs' },
    { k: 'Cholestérol et LDL', v: 'Évaluation du risque cardio-vasculaire associé' },
    { k: 'Hémoglobine et plaquettes', v: 'Évaluation du risque hémorragique avant anticoagulation' },
    { k: 'BNP/NT-proBNP', v: 'Évaluation d’une insuffisance cardiaque associée' }
  ],
  modern: [
    'Anticoagulants directs (apixaban, rivaroxaban, dabigatran) ou warfarine selon le cas et la fonction rénale en cas de risque élevé (CHA2DS2-VASc ≥ 2 chez l’homme ou ≥ 3 chez la femme)',
    'Contrôle de la fréquence par bêtabloquants, inhibiteurs calciques non dihydropyridiniques ou digoxine selon le cas',
    'Contrôle du rythme : antiarythmiques, cardioversion électrique programmée ou ablation par cathéter selon les indications',
    'Isolement des veines pulmonaires ou fermeture de l’auricule gauche chez des patients sélectionnés',
    'Traitement des causes : contrôle de la tension, de la thyroïde, des apnées du sommeil et sevrage alcoolique',
    'La décision d’anticoaguler repose sur le risque d’AVC et non sur la présence de symptômes'
  ],
  traditional: [
    'Sevrage de l’alcool et des stimulants, réduire le café',
    'Exercices de respiration et relaxation pour apaiser le système nerveux',
    'Magnésium et potassium alimentaires (légumes verts, noix, bananes) avec prudence sous traitement rénal ou ionique',
    'Grande prudence : ne pas utiliser de plantes ou compléments agissant sur la coagulation (ginkgo, ail à forte dose, vitamine E à forte dose, millepertuis) avec les anticoagulants',
    'La phytothérapie ne remplace jamais l’anticoagulant'
  ],
  prevention: [
    'Contrôle de la tension, du poids et du diabète',
    'Traiter les apnées du sommeil, la pneumonie et les facteurs déclenchants',
    'Modération de la caféine et éviter l’alcool',
    'ECG de contrôle régulier surtout en cas de palpitations',
    'Vaccins pour prévenir les infections déclenchantes'
  ],
  recommendations: [
    'N’arrêtez pas l’anticoagulant de vous-même : il protège contre l’AVC',
    'Prévenez le dentiste ou le chirurgien avant tout geste que vous prenez un anticoagulant',
    'Attention aux chutes — l’hémorragie cérébrale sous anticoagulant est grave ; utilisez une canne si besoin',
    'Surveillez les signes de saignement : ecchymoses inhabituelles, saignement des gencives, selles noires, sang dans les urines',
    'Respectez les rendez-vous de contrôle de l’INR si vous êtes sous warfarine',
    'Éviter les antalgiques anti-inflammatoires avec les anticoagulants'
  ],
  redFlags: [
    'Faiblesse soudaine du visage, du bras ou de la jambe avec trouble de la parole (AVC)',
    'Douleur thoracique intense, malaise ou essoufflement aigu',
    'Saignement incontrôlable, selles noires ou vomissements sanglants',
    'Chute avec choc à la tête alors que vous êtes sous anticoagulant — consultez immédiatement les urgences'
  ],
  keywords: ['fibrillation', 'cœur', 'palpitations', 'arythmie', 'atrial fibrillation', 'rythme irrégulier']
},
{
  id: 'stroke',
  name: 'Accident vasculaire cérébral et AIT',
  prevalence: 'Le risque double après 65 ans ; cause majeure de handicap chez le sujet âgé',
  overview: 'Interruption soudaine de la circulation sanguine dans une partie du cerveau, par occlusion artérielle (ischémique, 85 %) ou par hémorragie (15 %). L’accident ischémique transitoire (AIT) est un épisode régressif en moins d’une heure mais un signal fort d’AVC imminent. « Temps perdu = cerveau perdu » : la prise en charge dans les premières heures est décisive.',
  causes: [
    'Athérosclérose et thrombose des artères carotides ou cérébrales',
    'Caillots d’origine cardiaque, surtout en cas de fibrillation atriale et d’infarctus récent',
    'Hypertension artérielle chronique (facteur de risque contrôlable le plus important)',
    'Diabète, hypercholestérolémie et tabagisme',
    'Maladie des petites artères cérébrales (microangiopathie) avec démence vasculaire',
    'Causes hémorragiques : hypertension sévère, anticoagulants, hémorragie cérébrale sur anévrisme'
  ],
  symptoms: [
    'Apparition soudaine d’une faiblesse ou d’un engourdissement du visage, du bras ou de la jambe d’un seul côté',
    'Troubles de la parole : dysarthrie, difficulté de compréhension ou mots embrouillés',
    'Vision trouble ou perte de vision d’un œil ou d’un hémichamp visuel',
    'Vertiges intenses avec trouble de l’équilibre ou démarche ataxique soudaine',
    'Céphalée intense et inhabituelle d’apparition brutale (surtout en cas d’hémorragie) avec nausées et vomissements',
    'Signes annonciateurs d’AIT : faiblesse ou engourdissement transitoire durant quelques minutes puis disparaissant — ne pas les ignorer'
  ],
  diagnosis: [
    'Évaluation en urgence selon le score NIHSS et l’heure de début des symptômes',
    'TDM cérébrale sans produit de contraste immédiate pour éliminer l’hémorragie, puis TDM/IRM avec contraste',
    'Imagerie des artères carotides et cérébrales (Doppler, angioscanner)',
    'ECG et surveillance du rythme (Holter) pour rechercher une fibrillation atriale',
    'Bilans : glycémie, lipides, fonction rénale, coagulation, troponine, HbA1c, TSH',
    'Évaluation de la déglutition avant toute nourriture ou boisson après l’AVC'
  ],
  biomarkers: [
    { k: 'Glycémie et HbA1c', v: 'Hyper ou hypoglycémie miment l’AVC et l’aggravent' },
    { k: 'Lipides LDL et cholestérol', v: 'Guident le traitement par statine après l’AVC' },
    { k: 'Troponine', v: 'Suspicion d’infarctus associé ou de cause cardiaque embolique' },
    { k: 'Créatinine et DFG', v: 'Adaptation des anticoagulants et du produit de contraste' },
    { k: 'NFS et INR/TCA', v: 'Évaluation de l’hémorragie et de la coagulation' },
    { k: 'CRP, homocystéine et vitamine B12', v: 'Facteurs d’aide dans le bilan global' }
  ],
  modern: [
    'Thrombolyse intraveineuse dans les 4,5 premières heures de l’ischémie aiguë',
    'Thrombectomie mécanique par cathéter dans une fenêtre étendue (jusqu’à 6–24 heures dans des cas sélectionnés)',
    'Aspirine dans les 48 heures en cas d’ischémie non thrombolysée, après évaluation du risque hémorragique',
    'Prévention secondaire : antiagrégant ou anticoagulant (en cas de fibrillation atriale), statine forte dose, contrôle de la tension et du diabète',
    'Endartériectomie carotidienne ou stenting en cas de sténose sévère sélectionnée',
    'Rééducation précoce : kinésithérapie, ergothérapie, orthophonie pour la parole et la déglutition, prévention des chutes et des escarres'
  ],
  traditional: [
    'Aucun traitement par les plantes ne remplace la revascularisation en urgence — chaque minute compte',
    'Après stabilisation : régime méditerranéen, réduction du sel, oméga-3 dans l’alimentation',
    'Curcuma, gingembre et olives dans l’alimentation en quantités modérées — prudence avec les anticoagulants',
    'Exercices de respiration, relaxation et exercices cognitifs doux',
    'L’acupuncture peut aider comme thérapie complémentaire de rééducation chez certains patients, sous supervision spécialisée'
  ],
  prevention: [
    'Contrôle précis de la tension — la mesure préventive la plus efficace',
    'Traiter la fibrillation atriale par anticoagulation adaptée',
    'Arrêt du tabac et contrôle du diabète et du cholestérol',
    'Activité physique régulière et poids sain',
    'Éviter l’alcool et les stimulants',
    'Reconnaître les signes de l’AVC (FAST) et appeler immédiatement les secours'
  ],
  recommendations: [
    'Mémorisez la règle FAST : Face (déviation de la bouche), Arm (faiblesse du bras), Speech (trouble de la parole), Time (agissez vite)',
    'N’attendez pas que « ça passe tout seul » — même des symptômes transitoires (AIT) imposent une évaluation urgente',
    'Notez l’heure de début des symptômes : elle conditionne la possibilité de thrombolyse',
    'Après un AVC : tester la déglutition avant de manger et protéger le patient des chutes et des escarres',
    'Respecter le traitement préventif à vie même si les symptômes s’améliorent',
    'Assurer un soutien psychologique et cognitif et préserver l’autonomie'
  ],
  redFlags: [
    'Toute faiblesse soudaine du visage ou des membres, trouble de la parole ou de la vision — urgences immédiates sans attendre',
    'Céphalée très intense d’apparition brutale en coup de tonnerre avec vomissements et raideur de la nuque',
    'Perte de conscience soudaine ou convulsions',
    'Accident ischémique transitoire (AIT) dans les jours précédents — évaluation urgente pour prévenir un AVC imminent'
  ],
  keywords: ['AVC', 'attaque cérébrale', 'paralysie', 'hémiplégie', 'AIT', 'stroke', 'FAST']
},
{
  id: 'pad',
  name: 'Artériopathie oblitérante des membres inférieurs',
  prevalence: 'Touche environ 15–20 % des personnes de plus de 70 ans, souvent non diagnostiquée',
  overview: 'Rétrécissement des artères qui irriguent les membres (surtout les jambes) par athérosclérose, entraînant une ischémie chronique. C’est un marqueur puissant d’athérosclérose coronaire et cérébrale associée, pouvant évoluer vers la nécrose et la gangrène.',
  causes: [
    'Tabagisme (facteur de risque le plus puissant)',
    'Diabète, hypertension et cholestérol',
    'Vieillissement, surtout les hommes après 65 ans et les femmes après 70 ans',
    'Maladie rénale chronique et inflammation chronique',
    'Hyperhomocystéinémie et certains facteurs génétiques'
  ],
  symptoms: [
    'Claudication intermittente : douleur ou crampe de la jambe à la marche cédant après quelques minutes de repos',
    'Chez le sujet âgé, le symptôme peut être une fatigue de la jambe, une faiblesse ou une incapacité à marcher une certaine distance',
    'Pieds froids, pâleur cutanée, perte des poils des jambes et dystrophie des ongles',
    'Douleur nocturne des pieds soulagée en les laissant pendre hors du lit (ischémie critique)',
    'Ulcères du pied qui ne cicatrisent pas, ou gangrène (stade avancé)',
    'Dysfonction érectile chez l’homme, marqueur possible d’athérosclérose pelvienne'
  ],
  diagnosis: [
    'Mesure de l’index de pression systolique cheville/bras (IPS) : inférieur à 0,9 en faveur de la maladie, inférieur à 0,4 ischémie critique',
    'Palpation des pouls périphériques (pédieux, tibiaux postérieurs) et examen de la peau des pieds et des ongles',
    'Doppler des artères des membres et échographie',
    'Angioscanner ou angio-IRM en cas de planification d’une intervention',
    'Évaluation minutieuse du pied diabétique chez les diabétiques'
  ],
  biomarkers: [
    { k: 'HbA1c', v: 'Le diabète est un facteur de risque majeur et multiplie le risque d’amputation' },
    { k: 'Lipides LDL et cholestérol', v: 'Objectif LDL inférieur à 55–70 mg/dL chez les patients à haut risque' },
    { k: 'Créatinine et DFG', v: 'Évaluation rénale et du risque lié au produit de contraste' },
    { k: 'Hémoglobine', v: 'L’anémie aggrave l’ischémie périphérique' },
    { k: 'CRP ultrasensible', v: 'Marqueur d’inflammation systémique liée au risque' }
  ],
  modern: [
    'Programme de marche encadré : 30–45 minutes, 3–5 fois par semaine pour améliorer la distance de claudication',
    'Antiagrégant (aspirine ou clopidogrel) dans les formes symptomatiques ou après intervention',
    'Statine à forte dose, contrôle de la tension et du diabète et arrêt complet du tabac',
    'Revascularisation : angioplastie au ballonnet avec stents ou pontage chirurgical en cas d’ischémie critique',
    'Soins quotidiens des pieds : hydratation, inspection cutanée, chaussures adaptées et traitement des mycoses',
    'Réadaptation vasculaire et programmes de prévention de l’amputation'
  ],
  traditional: [
    'Alimentation végétale riche en fibres et antioxydants (grenade, fruits rouges, huile d’olive, légumes verts)',
    'Le ginkgo biloba peut améliorer légèrement les symptômes ; prudence avec anticoagulants et antiagrégants',
    'Exercices doux des membres et bains tièdes des pieds (éviter l’eau très chaude en cas de perte de sensibilité)',
    'Arrêt du tabac — le tabac rétrécit immédiatement les vaisseaux',
    'Éviter de croiser les jambes et les chaussures trop serrées'
  ],
  prevention: [
    'Arrêt du tabac et contrôle du diabète, de la tension et du cholestérol',
    'Marche quotidienne régulière et maintien d’un poids sain',
    'Régime méditerranéen et réduction des graisses saturées',
    'Soins quotidiens des pieds, surtout chez les diabétiques',
    'Examen régulier des pieds et des pouls périphériques lors des visites de suivi'
  ],
  recommendations: [
    'Examinez vos pieds chaque jour (ou demandez l’aide d’un proche) à la recherche de plaies ou de changements de couleur',
    'Ne marchez pas pieds nus et n’utilisez pas d’eau très chaude ni de compresses chaudes sur les pieds',
    'Ne surélevez pas les jambes en permanence au-dessus du cœur en cas d’ischémie critique — laissez-les légèrement pendantes pour soulager la douleur nocturne',
    'Séchez bien entre les orteils après la toilette',
    'Consultez rapidement en cas d’ulcère, de noircissement ou de douleur de repos du pied',
    'Attention à la coupe des ongles incorrecte ou aux instruments non stériles'
  ],
  redFlags: [
    'Douleur de repos intense du pied soulagée uniquement en le laissant pendre, avec froideur et pâleur',
    'Ulcère qui ne cicatrise pas ou noircissement/gangrène d’un orteil ou d’une partie du pied',
    'Gonflement et rougeur intense de la jambe avec chaleur (phlébite ou érysipèle)',
    'Perte soudaine de sensibilité ou de motricité du membre'
  ],
  keywords: ['artères', 'claudication', 'pied', 'circulation', 'AOMI', 'artériopathie', 'gangrène']
}
);
