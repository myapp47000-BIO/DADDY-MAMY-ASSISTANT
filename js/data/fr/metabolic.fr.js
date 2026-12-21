/* Glandes et métabolisme — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'diabetes2',
  name: 'Diabète sucré de type 2',
  prevalence: 'Touche environ 25–30 % des plus de 65 ans, et près de la moitié sont non diagnostiqués',
  overview: 'Trouble métabolique chronique caractérisé par une insulinorésistance et une baisse progressive de la sécrétion d’insuline, lié à l’obésité et à l’hérédité. Chez le sujet âgé, il est souvent associé à des maladies cardio-vasculaires et rénales ; l’essentiel est d’éviter l’hypoglycémie, qui provoque chutes, malaises et déclin cognitif.',
  causes: [
    'Insulinorésistance liée à l’obésité (surtout abdominale) et à la sédentarité',
    'Hérédité et antécédents familiaux',
    'Vieillissement, fonte de la masse musculaire et augmentation de la graisse viscérale',
    'Facteurs favorisants : corticoïdes, certains médicaments (antipsychotiques), apnées du sommeil, syndrome des ovaires polykystiques antérieur',
    'Alimentation riche en sucres, graisses et boissons sucrées'
  ],
  symptoms: [
    'Souvent asymptomatique et découvert par un bilan de routine',
    'Soif intense, polyurie et polydipsie surtout la nuit',
    'Perte de poids inexpliquée avec appétit accru ou l’inverse',
    'Fatigue, épuisement, asthénie et vision trouble transitoire',
    'Infections récurrentes : urinaires, mycoses cutanées et génitales, plaies à cicatrisation lente',
    'Signes de complications : fourmillements des pieds, douleur thoracique, vision trouble, protéinurie'
  ],
  diagnosis: [
    'Hémoglobine glyquée HbA1c ≥ 6,5 % (critère diagnostique principal)',
    'Glycémie à jeun ≥ 126 mg/dL (7,0 mmol/L) à deux reprises',
    'Hyperglycémie provoquée par voie orale à 2 heures ≥ 200 mg/dL',
    'Glycémie aléatoire ≥ 200 mg/dL avec symptômes évidents',
    'Bilan complet au diagnostic : fonction rénale, lipides, tension, examen des pieds, fond d’œil, albuminurie'
  ],
  biomarkers: [
    { k: 'HbA1c', v: 'Diagnostic et suivi ; objectif chez la plupart des seniors en bonne santé 7–7,5 %, et 8–8,5 % en cas de fragilité pour éviter l’hypoglycémie' },
    { k: 'Glycémies à jeun et matinale', v: 'Sécurité et prévention des hypoglycémies, surtout sous insuline' },
    { k: 'Ratio albumine/créatinine urinaire (UACR)', v: 'Dépistage précoce de la néphropathie diabétique' },
    { k: 'Créatinine et DFG', v: 'Adaptation des posologies (surtout metformine et iSGLT2)' },
    { k: 'Lipides LDL', v: 'Objectif inférieur à 70 mg/dL (parfois moins de 55) en prévention cardio-vasculaire' },
    { k: 'Vitamine B12', v: 'Surveillance de sa carence sous metformine au long cours' }
  ],
  modern: [
    'Metformine en première intention sauf insuffisance rénale sévère (DFG ≥ 30), avec surveillance de la B12',
    'Inhibiteurs SGLT2 (empagliflozine, dapagliflozine) : protection cardio-rénale, surtout avec insuffisance cardiaque ou rénale',
    'Analogues du GLP-1 (sémaglutide) en cas d’obésité et de maladie cardiovasculaire',
    'Autres traitements : inhibiteurs DPP-4, sulfamides (éviter le glibenclamide à longue durée d’action chez le sujet âgé à cause du risque d’hypoglycémie), pioglitazone avec prudence',
    'Insuline en cas d’échec des traitements oraux ou d’hypoglycémie sévère — avec objectifs simplifiés et lecteurs de glycémie adaptés',
    'Objectifs individualisés : éviter le surtraitement (une HbA1c < 7 % peut ne pas convenir en cas de fragilité sévère), éducation et prévention de l’hypoglycémie'
  ],
  traditional: [
    'Régime méditerranéen et pauvre en glucides raffinés, avec un diététicien',
    'Cannelle — légère amélioration de la glycémie à jeun ; prudence avec anticoagulants et médicaments hépatiques',
    'Fenugrec — peut abaisser la glycémie ; attention aux interactions avec les antidiabétiques et au risque d’hypoglycémie',
    'Thé vert, curcuma, brocoli, légumineuses et fibres — aide alimentaire modérée',
    '15–20 minutes de marche après les repas améliorent nettement la glycémie postprandiale',
    'Prudence : ginseng et berbérine abaissent la glycémie et peuvent provoquer des hypoglycémies avec les médicaments ; consultez le médecin'
  ],
  prevention: [
    'Poids sain et activité physique de 150 minutes par semaine',
    'Réduire sucres, boissons sucrées et glucides raffinés',
    'Dépistage de la glycémie tous les 1–3 ans après 45 ans ou en présence de facteurs de risque',
    'Contrôle de la tension et des lipides et arrêt du tabac',
    'Sommeil suffisant et traitement des apnées du sommeil'
  ],
  recommendations: [
    'Choisissez des objectifs glycémiques réalistes et simplifiés ; l’hypoglycémie est plus dangereuse que l’hyperglycémie chez le sujet âgé',
    'Expliquez au patient et à sa famille les signes d’hypoglycémie (tremblements, sueurs, vertiges, confusion) et son traitement immédiat (15 g de sucre)',
    'Examenez les pieds à chaque visite et apprenez au patient l’auto-examen quotidien',
    'Examen des yeux annuel (rétinopathie) et dépistage annuel de la maladie rénale par l’albuminurie',
    'Éviter les sulfamides à longue durée d’action et la polymédication inutile',
    'Les vaccins antigrippal et antipneumococcique sont importants chez le diabétique'
  ],
  redFlags: [
    'Hypoglycémie sévère avec perte de connaissance ou convulsions (donner immédiatement du glucose et appeler les secours)',
    'Signes d’hyperglycémie aiguë : soif intense, vomissements, respiration profonde et rapide, confusion (urgence vitale)',
    'Plaie ou ulcère du pied avec rougeur, chaleur et pus (risque d’infection et d’amputation)',
    'Douleur thoracique ou essoufflement brutal (le diabète masque la douleur cardiaque)'
  ],
  keywords: ['diabète', 'sucre', 'glycémie', 'HbA1c', 'insuline', 'hypoglycémie', 'metformine']
},
{
  id: 'hypothyroid',
  name: 'Hypothyroïdie',
  prevalence: 'Touche environ 10 % des sujets âgés, avec une prédominance féminine (5–8 fois)',
  overview: 'Déficit de sécrétion des hormones thyroïdiennes (T4/T3) par une glande thyroïde paresseuse, dont la cause la plus fréquente est la thyroïdite auto-immune de Hashimoto. Chez le sujet âgé, les symptômes sont discrets et atypiques, se confondant avec le vieillissement ou la dépression ; d’où l’intérêt de doser la TSH en cas de doute.',
  causes: [
    'Thyroïdite auto-immune (Hashimoto) — la plus fréquente',
    'Antécédent d’iode radioactif, de chirurgie thyroïdienne ou de traitement d’hyperthyroïdie',
    'Médicaments : amiodarone, lithium, certains immunomodulateurs',
    'Carence sévère en iode (rare dans les régions où le sel est iodé)',
    'Hypothyroïdie infraclinique : TSH élevée avec T4 normale — fréquente chez le sujet âgé'
  ],
  symptoms: [
    'Fatigue, somnolence, hypersomnie et manque d’énergie disproportionné à l’effort',
    'Légère prise de poids, intolérance au froid, peau sèche et chute des cheveux',
    'Constipation, bradycardie, léger gonflement périorbitaire et langue pâteuse',
    'Ralentissement de la pensée, dépression, troubles de la mémoire et de la concentration',
    'Chez le sujet âgé, peut se présenter comme une « pseudo-démence » ou une baisse de l’humeur',
    'Myalgies, douleurs articulaires et raideurs'
  ],
  diagnosis: [
    'TSH et T4 libre en premier ; dans l’hypothyroïdie primaire la TSH est élevée et la T4 basse',
    'Anticorps anti-peroxydase (Anti-TPO) pour le diagnostic de Hashimoto',
    'Échographie thyroïdienne en cas de goitre ou de nodules',
    'Hypothyroïdie infraclinique : TSH élevée avec T4 normale — traitée si TSH > 10, symptômes ou anticorps positifs',
    'Revue des médicaments inducteurs (amiodarone)'
  ],
  biomarkers: [
    { k: 'TSH', v: 'Indicateur premier et essentiel ; objectif habituel 0,5–2,5 ou 3 mUI/L chez le sujet âgé' },
    { k: 'T4 libre (FT4)', v: 'Confirmation du diagnostic et suivi du traitement' },
    { k: 'Anti-TPO', v: 'Diagnostic de la cause auto-immune' },
    { k: 'Cholestérol et lipides', v: 'L’hypothyroïdie élève le cholestérol, qui se normalise après traitement' },
    { k: 'Hémoglobine', v: 'L’hypothyroïdie peut causer une anémie' },
    { k: 'Créatine kinase CPK', v: 'Peut être élevée en cas de myopathie thyroïdienne' }
  ],
  modern: [
    'Lévothyroxine (L-T4) à jeun 30–60 minutes avant le petit-déjeuner (ou au coucher 3 heures après le dernier repas)',
    'Débuter par une dose faible chez le sujet âgé et cardiopathe : 12,5–25 µg puis augmentation progressive toutes les 6–8 semaines',
    'Dose complète d’environ 1,6 µg/kg/jour chez l’adulte, réduite chez le sujet âgé (1–1,2) et en cas d’insuffisance cardiaque ou coronarienne',
    'Contrôle de la TSH 6–8 semaines après chaque ajustement puis tous les 6–12 mois une fois stabilisé',
    'Éviter le surdosage (hyperthyroïdie iatrogène) qui favorise fibrillation atriale et ostéoporose',
    'Espacer la lévothyroxine de 4 heures du fer, du calcium et des inhibiteurs de la pompe à protons'
  ],
  traditional: [
    'Alimentation modérément riche en iode (sel iodé, poissons de mer) — sans excès, un excès d’iode pouvant aggraver Hashimoto',
    'Sélénium (une ou deux noix du Brésil par jour) — données limitées sur l’amélioration de Hashimoto ; prudence avec les fortes doses',
    'Zinc et vitamine D en cas de carence',
    'Éviter les extraits thyroïdiens animaux à posologie non contrôlée',
    'Relaxation, sommeil suffisant et marche pour améliorer les symptômes associés'
  ],
  prevention: [
    'Pas de prévention certaine de Hashimoto ; suivi régulier en cas d’antécédents familiaux ou de maladies auto-immunes',
    'Utilisation modérée du sel iodé',
    'Surveillance de la TSH chez les patients sous amiodarone ou lithium',
    'Dosage de la TSH chez le sujet âgé présentant fatigue, dépression ou déclin cognitif inexpliqué'
  ],
  recommendations: [
    'Ne pas traiter par lévothyroxine pour une élévation minime de la TSH sans symptômes après 80 ans — demandez l’avis du médecin',
    'Respecter la prise du médicament à jeun et attendre 30–60 minutes avant de manger',
    'N’augmentez pas la dose de vous-même : risque de palpitations et d’ostéoporose',
    'Signalez au médecin tout nouveau médicament (fer, calcium, antiacide) pour ajuster les horaires',
    'Surveillez les symptômes : amélioration de l’énergie, de l’humeur, de la constipation et de l’intolérance au froid après quelques semaines',
    'Chez le sujet âgé cardiopathe, commencer par une petite dose et sous surveillance'
  ],
  redFlags: [
    'Coma avec hypothermie sévère et pouls très lent (coma myxœdémateux — urgence vitale)',
    'Douleur thoracique ou palpitations intenses avec tachycardie (surdosage en lévothyroxine)',
    'Baisse de conscience ou confusion aiguë',
    'Œdème important du visage et du cou avec difficulté à respirer ou à avaler (goitre ou masse thyroïdienne)'
  ],
  keywords: ['thyroïde', 'lenteur', 'TSH', 'Hashimoto', 'hypothyroïdie', 'lévothyroxine', 'fatigue']
},
{
  id: 'osteoporosis',
  name: 'Ostéoporose',
  prevalence: 'Touche 1 femme sur 3 et 1 homme sur 5 après 50 ans ; les fractures augmentent exponentiellement avec l’âge',
  overview: 'Diminution de la masse osseuse et dégradation de sa microarchitecture, augmentant la fragilité osseuse avec fractures spontanées ou pour un traumatisme minime. Les fractures de la hanche, des vertèbres et du poignet sont fréquentes ; la fracture de hanche est surtout associée à une mortalité et une dépendance élevées dans l’année suivante, d’où la nécessité d’une prévention et d’un traitement précoces.',
  causes: [
    'Ménopause et carence œstrogénique (femmes), baisse de la testostérone (hommes)',
    'Vieillissement et ralentissement de la formation osseuse',
    'Carence en calcium et vitamine D, sédentarité, tabac et alcool',
    'Corticoïdes au long cours, inhibiteurs de la pompe à protons prolongés et autres médicaments',
    'Maladies : hypothyroïdie, hyperparathyroïdie, diabète, polyarthrite rhumatoïde, insuffisance rénale',
    'Poids très faible, maigreur et chutes répétées'
  ],
  symptoms: [
    'Silencieuse jusqu’à la fracture — « le voleur silencieux »',
    'Douleur dorsale brutale avec perte de taille après une fracture vertébrale (tassement)',
    'Cyphose dorsale (bosse) et perte de taille (plus de 3 cm)',
    'Fracture après un traumatisme minime ou une chute de la hauteur debout : poignet, hanche, vertèbre, côte',
    'Chez l’homme comme chez la femme, des fractures répétées témoignent d’une ostéoporose sévère'
  ],
  diagnosis: [
    'Densitométrie osseuse DEXA : T-score ≤ -2,5 confirme l’ostéoporose ; entre -1 et -2,5 = ostéopénie',
    'Outil FRAX pour estimer le risque de fracture à 10 ans, surtout en présence de facteurs de risque',
    'Radiographie du rachis en cas de fracture vertébrale ou de perte de taille inexpliquée',
    'Bilans pour éliminer les causes secondaires : calcium et phosphore, vitamine D, PTH, TSH, fonction rénale et hépatique, albumine',
    'Évaluation du risque de chute et des facteurs neuromusculaires'
  ],
  biomarkers: [
    { k: 'Vitamine D (25-OH)', v: 'Objectif ≥ 30 ng/mL pour améliorer l’absorption du calcium' },
    { k: 'Calcium et phosphore', v: 'Éliminer les troubles du métabolisme osseux' },
    { k: 'PTH (parathormone)', v: 'L’hyperparathyroïdie est une cause secondaire fréquente' },
    { k: 'TSH', v: 'L’hyperthyroïdie accélère la perte osseuse' },
    { k: 'Créatinine et DFG', v: 'L’insuffisance rénale modifie le plan thérapeutique' },
    { k: 'Marqueurs de formation et de résorption osseuse (CTX, P1NP)', v: 'Suivi de la réponse au traitement dans des cas sélectionnés' }
  ],
  modern: [
    'Bisphosphonates (alendronate, acide zolédronique) : première ligne préventive et curative selon des règles précises',
    'Dénosumab tous les 6 mois pour les patients à haut risque ou intolérants aux bisphosphonates',
    'Traitements ostéoformateurs (tériparatide, romosozumab) dans l’ostéoporose sévère et les fractures répétées',
    'Calcium alimentaire 1000–1200 mg/jour et vitamine D 800–1000 UI/jour après évaluation',
    'Prévention des chutes : exercices d’équilibre et de résistance, revue des médicaments, amélioration de l’éclairage et de l’habitat',
    'Traitement de la douleur après fracture vertébrale (antalgiques, cimentoplastie si nécessaire)'
  ],
  traditional: [
    'Aliments riches en calcium : lait et produits laitiers, sardines en conserve, sésame, amandes, légumes verts foncés',
    'Exposition au soleil 15–20 minutes par jour sur les bras et le visage (sans brûlure) pour synthétiser la vitamine D',
    'Exercices en charge : marche, montée d’escaliers, renforcement léger avec poids ou élastiques',
    'Brocoli, chou, chou-fleur (vitamine K) et potassium dans l’alimentation',
    'Éviter le tabac, l’excès d’alcool et les sodas',
    'Méfiance envers les plantes « fortifiant les os » non standardisées, qui peuvent contenir hormones ou métaux lourds'
  ],
  prevention: [
    'Apport suffisant en calcium alimentaire et en vitamine D tout au long de la vie',
    'Activité physique régulière depuis le jeune âge et maintenue à la vieillesse',
    'Prévention des chutes : retirer les obstacles, bon éclairage, chaussures antidérapantes',
    'Arrêt du tabac et réduction de l’alcool',
    'DEXA chez les femmes après 65 ans et les hommes après 70 ans, ou plus tôt en présence de facteurs de risque',
    'Revue des médicaments qui augmentent la perte osseuse ou le risque de chute'
  ],
  recommendations: [
    'Chez le sujet âgé, la maladie peut n’être découverte qu’après la fracture — la DEXA est indispensable',
    'Les bisphosphonates se prennent avec un grand verre d’eau à jeun en restant assis 30 minutes',
    'Ne pas arrêter le dénosumab sans alternative planifiée (risque de fractures rebond)',
    'Prenez soin de vos dents avant ou pendant le traitement et signalez-le à votre dentiste',
    'Renforcez vos muscles par des exercices simples à domicile et entraînez votre équilibre (station debout sur un pied)',
    'Veillez à un bon éclairage et à des passages dégagés au domicile pour prévenir les chutes'
  ],
  redFlags: [
    'Douleur dorsale intense et soudaine après une chute ou un mouvement simple (fracture vertébrale)',
    'Impossibilité de se lever après une chute (fracture de hanche probable — urgences immédiates)',
    'Fracture répétée sans cause claire malgré le traitement — réévaluation',
    'Douleur osseuse intense et localisée avec gonflement inexpliqué'
  ],
  keywords: ['ostéoporose', 'os', 'fracture', 'hanche', 'rachis', 'DEXA', 'calcium']
},
{
  id: 'gout',
  name: 'Goutte (maladie des rois)',
  prevalence: 'Touche environ 5–10 % des hommes âgés, moins les femmes avant la ménopause',
  overview: 'Arthrite aiguë due au dépôt de cristaux d’urate monosodique dans les articulations et les tissus, secondaire à une hyperuricémie. Le gros orteil est le plus touché ; chez le sujet âgé, elle atteint souvent plusieurs articulations ou le poignet et le genou, et peut se confondre avec l’arthrose.',
  causes: [
    'Production excessive d’acide urique ou défaut d’élimination rénale',
    'Aliments riches en purines (viandes rouges, abats, fruits de mer), fructose, alcool et bière',
    'Diurétiques thiazidiques, aspirine à faible dose et diurétiques de l’anse',
    'Insuffisance rénale chronique, hypothyroïdie, obésité et insulinorésistance',
    'Hérédité, polymédication et déshydratation'
  ],
  symptoms: [
    'Crise aiguë brutale nocturne : douleur intense, rougeur, gonflement et chaleur d’une seule articulation (le gros orteil habituellement)',
    'Hypersensibilité cutanée telle que le simple contact du drap est douloureux',
    'Chez le sujet âgé, atteinte possible du genou, du poignet ou de plusieurs articulations',
    'Gonflement chronique et nodules fermes (tophi) au niveau des oreilles et des articulations dans la maladie chronique',
    'Lithiase urinaire et coliques néphrétiques en cas d’hyperuricémie chronique',
    'Les crises cèdent souvent en 7–14 jours sans traitement et récidivent avec le temps'
  ],
  diagnosis: [
    'Ponction articulaire et examen au microscope polarisant : cristaux en aiguille à biréfringence négative (étalon-or)',
    'Uricémie (peut être normale pendant la crise aiguë)',
    'Différenciation avec l’arthrite septique (ponction articulaire indispensable en cas de doute)',
    'Radiographie articulaire : érosions « en morsure de rat » et tophi, ou échographie (signe du double contour)',
    'Évaluation rénale (fonction, urines) et recherche de causes secondaires'
  ],
  biomarkers: [
    { k: 'Uricémie', v: 'Objectif thérapeutique inférieur à 6 mg/dL (et moins de 5 dans les formes sévères)' },
    { k: 'Créatinine et DFG', v: 'Indispensables pour adapter les doses et évaluer l’excrétion' },
    { k: 'CRP, VS et numération', v: 'Confirmation et suivi de l’inflammation' },
    { k: 'Lipides et glycémie', v: 'Le syndrome métabolique est fréquemment associé' },
    { k: 'Uricurie des 24 heures', v: 'Évaluation d’une hyperexcrétion lors de la planification d’un traitement hypouricémiant' }
  ],
  modern: [
    'Crise aiguë : AINS à courte durée (avec prudence en cas d’atteinte rénale ou cardiaque), colchicine à faible dose ou corticoïdes (oraux/articulaires)',
    'Traitement hypouricémiant au long cours en cas de crises répétées, tophi ou lithiase : allopurinol (premier choix) ou fébuxostat',
    'Débuter l’allopurinol à faible dose 50–100 mg avec prévention par colchicine 3–6 mois pour éviter les récidives précoces',
    'Adapter les diurétiques thiazidiques si possible et les remplacer par le losartan si besoin',
    'Objectifs : uricémie < 6 mg/dL, prévention des crises et des lésions articulaires',
    'Éducation diététique et médicamenteuse et observance du traitement au long cours'
  ],
  traditional: [
    'Boire abondamment (2–3 L par jour), sauf contre-indication cardiaque ou rénale',
    'Cerises (acides ou douces) — données prometteuses sur la réduction des crises (petites études)',
    'Réduire viandes rouges, abats, fruits de mer, bière et fructose',
    'Produits laitiers faibles en matières grasses, café et légumes pourraient réduire le risque',
    'Compresses froides et non chaudes sur l’articulation enflammée, repos et surélévation du membre',
    'Prudence : thé vert, pruneaux, céleri et plantes « dépuratives » peuvent interagir avec les médicaments ou surcharger les reins'
  ],
  prevention: [
    'Poids sain et réduction des sucres, surtout du fructose et des boissons sucrées',
    'Modération des viandes rouges, abats et fruits de mer',
    'Arrêt de l’alcool, surtout de la bière',
    'Boire suffisamment de liquides chaque jour',
    'Revoir avec le médecin les médicaments (diurétiques, aspirine à faible dose)',
    'Surveillance de l’uricémie dans les maladies chroniques'
  ],
  recommendations: [
    'Ne pas arrêter l’allopurinol pendant une crise aiguë — la poursuite est nécessaire pour prévenir les récidives',
    'Commencer l’allopurinol à faible dose et l’augmenter progressivement avec un dosage de l’uricémie toutes les 2–5 semaines',
    'En cas d’insuffisance rénale, utiliser une dose faible adaptée et ne pas prendre d’AINS sans avis médical',
    'Boire régulièrement de l’eau répartie sur la journée',
    'Repos, surélévation du membre et compresses froides pendant la crise',
    'En cas de crises répétées, de tophi ou de lithiase, le traitement hypouricémiant est à vie'
  ],
  redFlags: [
    'Articulation rouge, chaude et gonflée avec fièvre élevée (arthrite septique possible — urgence)',
    'Douleur lombaire intense avec sang dans les urines et fièvre (lithiase compliquée d’infection)',
    'Douleur abdominale intense ou vomissements après la prise d’anti-inflammatoires',
    'Faiblesse ou engourdissement d’un membre avec douleur articulaire intense'
  ],
  keywords: ['goutte', 'acide urique', 'douleur du pied', 'gout', 'allopurinol', 'gros orteil']
},
{
  id: 'vitamin-d',
  name: 'Carence en vitamine D',
  prevalence: 'Concernerait 50–80 % des sujets âgés, surtout ceux vivant à domicile ou en institution',
  overview: 'Carence très fréquente chez le sujet âgé en raison du faible ensoleillement, de la baisse de la synthèse cutanée et des apports insuffisants. Son retentissement ne se limite pas à l’os (ostéoporose, fractures) : il atteint aussi les muscles (sarcopénie, chutes), l’immunité et l’humeur.',
  causes: [
    'Faible exposition au soleil (voile, intérieur, vêtements longs)',
    'Baisse de la synthèse cutanée de vitamine D avec l’âge',
    'Apports alimentaires insuffisants, malabsorption et obésité',
    'Maladies rénales et hépatiques chroniques et défaut de conversion en forme active',
    'Médicaments antiépileptiques et corticoïdes'
  ],
  symptoms: [
    'Souvent sans symptômes évidents et constitue une « épidémie silencieuse »',
    'Douleur osseuse diffuse, faiblesse musculaire proximale et difficulté à monter les escaliers ou à se lever d’une chaise',
    'Augmentation du risque de chutes et de fractures',
    'Fatigue chronique, troubles de l’humeur, dépression, immunité affaiblie et infections récurrentes',
    'Carence sévère : ostéomalacie avec déformations et douleurs intenses'
  ],
  diagnosis: [
    'Dosage de la 25-hydroxyvitamine D sanguine : carence < 20 ng/mL, insuffisance 20–29, suffisance ≥ 30',
    'Calcium, phosphore et PTH (la PTH s’élève en cas de carence)',
    'Phosphatases alcalines (ALP) et fonction rénale et hépatique',
    'Imagerie en cas de suspicion d’ostéomalacie (stries de Looser possibles)',
    'Densitométrie osseuse DEXA dans le bilan global'
  ],
  biomarkers: [
    { k: '25-OH vitamine D', v: 'Le meilleur indicateur ; objectif ≥ 30 ng/mL (75 nmol/L)' },
    { k: 'PTH', v: 'S’élève en réponse compensatrice à la carence en calcium et vitamine D' },
    { k: 'Calcium corrigé par l’albumine', v: 'Peut être normal ou abaissé' },
    { k: 'Phosphore et ALP', v: 'Élevés dans l’ostéomalacie active' },
    { k: 'Créatinine et DFG', v: 'L’insuffisance rénale impose des formes médicamenteuses particulières' }
  ],
  modern: [
    'Vitamine D3 (cholécalciférol) 800–2000 UI par jour pour la plupart des seniors',
    'Forte dose d’attaque (ex. 50 000 UI par semaine pendant 8 semaines) dans les carences sévères puis dose d’entretien',
    'Calcium alimentaire 1000–1200 mg par jour, de préférence par l’alimentation',
    'Formes actives (calcitriol) chez les insuffisants rénaux chroniques sous supervision spécialisée',
    'Contrôle de la 25-OH 3 mois après le début du traitement',
    'Surveillance du risque d’hypercalcémie avec les fortes doses prolongées (rare mais possible)'
  ],
  traditional: [
    'Exposition au soleil 15–30 minutes par jour aux heures non brûlantes (avant midi ou après l’après-midi) sur les bras et le visage',
    'Aliments : poissons gras (saumon, sardine, maquereau), jaune d’œuf, champignons exposés au soleil, lait enrichi',
    'L’huile de foie de morue est une source naturelle mais à ne pas consommer en excès en raison de sa teneur en vitamine A',
    'La marche au grand air en journée associe les bénéfices du soleil, du mouvement et des muscles',
    'Ne pas utiliser de « pilules de soleil » ni de lit de bronzage comme substitut aux compléments sans encadrement'
  ],
  prevention: [
    'Complément quotidien de 800–1000 UI pour toute personne de plus de 65 ans ou peu exposée au soleil',
    'Encourager la sortie quotidienne au soleil et au grand air',
    'Alimentation variée riche en calcium et vitamine D',
    'Traiter l’obésité et la malabsorption en cas de suspicion',
    'Contrôle annuel du taux de vitamine D chez le sujet âgé, surtout en hiver'
  ],
  recommendations: [
    'La vitamine D prise avec des repas gras améliore l’absorption',
    'Ne pas dépasser les fortes doses prolongées (plus de 4000 UI/jour) sans encadrement',
    'Associer le complément à un exercice de résistance léger pour améliorer la force musculaire et réduire les chutes',
    'Surveiller les signes neurologiques d’hypercalcémie (nausées, constipation, confusion)',
    'Poursuivre le traitement au moins 8–12 semaines avant de recontrôler',
    'Les patients ostéoporotiques nécessitent une évaluation osseuse complète et pas seulement la vitamine D'
  ],
  redFlags: [
    'Douleur osseuse intense avec déformations ou crampes musculaires (carence sévère ou ostéomalacie)',
    'Fatigue intense avec amaigrissement, vomissements, constipation et confusion (hypercalcémie)',
    'Chute soudaine et trouble de la marche',
    'Douleur dorsale immédiate après un effort minime (fracture vertébrale possible)'
  ],
  keywords: ['vitamine D', 'soleil', 'calcium', 'vitamin D', 'os', 'fatigue', 'immunité']
}
);
