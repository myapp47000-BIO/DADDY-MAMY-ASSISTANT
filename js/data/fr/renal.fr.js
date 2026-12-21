/* Maladies rénales et urogénitales — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'ckd',
  name: 'Maladie rénale chronique',
  prevalence: 'Touche environ 30–40 % des plus de 65 ans à des degrés variables',
  overview: 'Dégradation progressive de la fonction rénale (baisse du débit de filtration glomérulaire eGFR) ou présence de marqueurs d’atteinte rénale (albuminurie) pendant plus de 3 mois. Chez le sujet âgé, elle est souvent liée au diabète, à l’hypertension et à l’athérosclérose ; une légère baisse de l’eGFR avec l’âge n’est pas une maladie en soi mais impose un suivi et une adaptation des médicaments.',
  causes: [
    'Diabète (première cause) et hypertension artérielle (deuxième cause)',
    'Athérosclérose rénale et sténose de l’artère rénale',
    'Médicaments : AINS, certains antibiotiques, produits de contraste, plantes inconnues',
    'Obstruction des voies urinaires : hypertrophie de la prostate, calculs, tumeurs',
    'Maladies rénales primitives : glomérulonéphrites, kystes rénaux, maladies auto-immunes',
    'Déshydratations répétées et infections urinaires récidivantes'
  ],
  symptoms: [
    'Souvent asymptomatique aux stades précoces, découverte par des analyses de routine',
    'Fatigue, apathie et œdèmes autour des yeux et des pieds aux stades avancés',
    'Nycturie (mictions nocturnes fréquentes) et hypertension artérielle',
    'Perte d’appétit, nausées, prurit cutané et crampes musculaires (stades avancés)',
    'Anémie (pâleur), fragilité osseuse et troubles électrolytiques',
    'Formes sévères : dyspnée (œdème pulmonaire) et confusion mentale'
  ],
  diagnosis: [
    'Dosage de la créatinine, calcul de l’eGFR et classification du stade (G1–G5)',
    'Analyse urinaire (protéines, sang) et rapport albumine/créatinine urinaire (UACR)',
    'Répétition des examens après 3 mois pour confirmer le caractère chronique ; contrôle annuel de la fonction rénale chez les diabétiques et hypertendus',
    'Échographie rénale : taille des reins, kystes, obstacle (rétention urinaire), calculs',
    'Recherche de causes curables : obstacle, déshydratation, médicaments, causes immunologiques'
  ],
  biomarkers: [
    { k: 'Créatinine et eGFR', v: 'Évaluation de la fonction, classification du stade et adaptation des doses médicamenteuses' },
    { k: 'Albumine/créatinine urinaire (UACR)', v: 'Détection précoce de l’atteinte rénale et évaluation du risque' },
    { k: 'Potassium, sodium et bicarbonates', v: 'Hyperkaliémie et acidose métabolique sont des complications de l’insuffisance rénale' },
    { k: 'Hémoglobine', v: 'L’anémie rénale (carence en érythropoïétine) est fréquente aux stades avancés' },
    { k: 'Calcium, phosphore et PTH', v: 'Troubles du métabolisme osseux et calcique (CKD-MBD)' },
    { k: 'Bandelette urinaire et densité', v: 'Protéinurie, hématurie, infection, densité' }
  ],
  modern: [
    'Contrôle de la cause principale : diabète (objectif d’HbA1c individualisé 7–8 %) et hypertension (objectif < 130–140/80)',
    'Inhibiteurs de SGLT2 (empagliflozine, dapagliflozine) : néphroprotection dans le diabète et la maladie rénale chronique protéinurique',
    'IEC ou ARA2 en cas de protéinurie (surveillance de la créatinine et du potassium)',
    'Antialdostérones récents (finérénone) dans la néphropathie diabétique sélectionnée, sous supervision spécialisée',
    'Éviter les médicaments néphrotoxiques et adapter les doses de tous les traitements à l’eGFR',
    'Traitement des complications : anémie, hyperkaliémie, acidose, hyperphosphatémie, carence en vitamine D active',
    'Dialyse ou transplantation rénale au stade terminal (G5) après évaluation individuelle — maintien du traitement conservateur chez les sujets âgés fragiles'
  ],
  traditional: [
    'Restriction sodée (moins de 5 g par jour) et apport protéique modéré (0,8 g/kg/jour) sans restriction excessive, surtout chez le sujet âgé',
    'Boire des liquides en quantité adaptée à la prescription individuelle (restriction liquidienne uniquement dans certains cas)',
    'Éviter les plantes inconnues, les antalgiques à base de plantes et les compléments hyperprotéinés — ils peuvent provoquer une insuffisance rénale aiguë',
    'Régime végétal riche en légumes et en fruits (en tenant compte du potassium aux stades avancés)',
    'Éviter le tabac, les boissons énergisantes et les sels de substitution riches en potassium sans encadrement'
  ],
  prevention: [
    'Équilibrer le diabète, l’hypertension et maintenir un poids sain',
    'Dosage annuel de la créatinine et de l’albumine chez les patients à risque (diabète, hypertension, maladies cardiaques)',
    'Éviter les déshydratations répétées et l’abus d’antalgiques et de « médicaments à base de plantes »',
    'Arrêt du tabac et réduction du sel et des protéines animales',
    'Hydratation adaptée, surtout par temps chaud et en cas de fièvre'
  ],
  recommendations: [
    'Avant tout examen avec produit de contraste ou toute chirurgie, prévenir l’équipe de l’existence d’une insuffisance rénale',
    'Ne pas prendre d’antalgiques comme l’ibuprofène ou le diclofénac, même pour des douleurs banales — demander un substitut au médecin',
    'Éviter les plantes de provenance inconnue, les compléments hyperprotéinés et le sel de substitution',
    'Veiller à ce que les doses de tous ses médicaments soient revues en fonction de la fonction rénale avec le médecin ou le pharmacien',
    'Réduire le sel et les aliments riches en potassium (banane, abricot, tomate) aux stades avancés',
    'Respecter les rendez-vous de contrôle de la fonction rénale, du potassium et de l’hémoglobine'
  ],
  redFlags: [
    'Oligurie ou anurie avec œdèmes et fatigue intense',
    'Dyspnée sévère avec gonflement des jambes et impossibilité de s’allonger',
    'Nausées, vomissements et confusion avec prurit intense (urémie — urgence)',
    'Faiblesse musculaire ou trouble du rythme cardiaque (hyperkaliémie probable)'
  ],
  keywords: ['rein', 'insuffisance rénale', 'maladie rénale chronique', 'eGFR', 'CKD', 'protéinurie', 'dialyse', 'créatinine']
},
{
  id: 'uti',
  name: 'Infection urinaire',
  prevalence: 'Touche surtout les femmes (5 à 10 fois plus), en particulier après la ménopause ; plus fréquente en institution',
  overview: 'Infection de la vessie (cystite) ou des reins (pyélonéphrite) provoquée par des germes digestifs (surtout E. coli). Chez le sujet âgé, elle peut se présenter sans fièvre ni brûlures mais par un délire, une chute ou un déclin cognitif ; il faut cependant distinguer l’infection vraie de la bactériurie asymptomatique, qui ne se traite pas.',
  causes: [
    'Escherichia coli (75–90 %), Klebsiella et Proteus',
    'Baisse de l’immunité des voies urinaires et modifications vaginales après la ménopause (femmes)',
    'Hypertrophie de la prostate et rétention urinaire (hommes) et incontinence',
    'Sondage vésical et usage prolongé d’antibiotiques',
    'Diabète, déshydratation, mauvaise hygiène et dénutrition',
    'Calculs, obstacle et rétrécissement de l’urètre'
  ],
  symptoms: [
    'Brûlures mictionnelles, pollakiurie, urgenturie et urines troubles ou malodorantes',
    'Douleur sus-pubienne ou du bas-ventre (cystite)',
    'Pyélonéphrite : fièvre, frissons, douleur lombaire et vomissements',
    'Chez le sujet âgé : délire, chute, torpeur, perte d’appétit et confusion sans signes urinaires évidents',
    'La douleur peut manquer et les symptômes se limiter à un tableau général',
    'Confusion ou agitation inhabituelle, surtout chez le dément'
  ],
  diagnosis: [
    'Bandelette urinaire et examen microscopique : leucocytes, nitrites, hématurie',
    'ECBU avec antibiogramme — surtout en cas d’infection récidivante ou sévère',
    'La bactériurie asymptomatique (bactéries dans les urines sans symptômes) ne se traite pas chez le sujet âgé, sauf grossesse ou chirurgie urologique',
    'Échographie en cas d’infections répétées ou de suspicion de calcul ou de rétention',
    'Évaluation de la cause chez l’homme : examen de la prostate et de la fonction mictionnelle'
  ],
  biomarkers: [
    { k: 'ECBU (examen microscopique et bandelette)', v: 'Leucocytes et nitrites appuient le diagnostic' },
    { k: 'Culture urinaire', v: 'Identification du germe et sensibilité aux antibiotiques' },
    { k: 'Numération et CRP', v: 'Leur élévation avec fièvre oriente vers une pyélonéphrite ou une infection systémique' },
    { k: 'Créatinine et eGFR', v: 'Évaluation de la fonction rénale et adaptation de la dose d’antibiotique' },
    { k: 'Glycémie', v: 'Le diabète est un facteur de risque et d’aggravation' }
  ],
  modern: [
    'Cystite simple : antibiothérapie courte (nitrofurantoïne 5 jours, ou triméthoprime-sulfaméthoxazole 3 jours selon la sensibilité, ou fosfomycine en dose unique)',
    'Pyélonéphrite : antibiotique à diffusion systémique (céphalosporine ou fluoroquinolone) pendant 7–14 jours, avec évaluation de l’hospitalisation',
    'Hospitalisation si : fièvre élevée avec vomissements, hypotension, délire sévère, insuffisance rénale ou échec du traitement oral',
    'Prévention des récidives : apports liquidiens suffisants, miction après les rapports, vidange complète de la vessie, équilibre du diabète',
    'Femmes ménopausées avec infections récidivantes : œstrogènes locaux par voie vaginale (sur ordonnance)',
    'Éviter les sondages urinaires inutiles ; réservoir de courte durée et ablation précoce'
  ],
  traditional: [
    'Boire 1,5–2 L d’eau par jour (sauf contre-indication) pour éliminer les germes',
    'Jus de canneberge : preuves modestes pour la prévention des infections récidivantes chez la femme ; prudence avec les anticoagulants et en cas d’excès',
    'Persil, décoction d’orge et gingembre : diurétiques doux traditionnels en complément pour soutenir l’élimination urinaire',
    'Cataplasmes chauds sur le bas-ventre et éviction des irritants (caféine, épices fortes)',
    'Hygiène d’avant en arrière, sous-vêtements en coton amples et changement fréquent du linge',
    'Prudence : les plantes diurétiques puissantes peuvent irriter les reins et ne remplacent pas l’antibiotique en cas de pyélonéphrite'
  ],
  prevention: [
    'Boire abondamment et ne pas retenir ses urines',
    'Hygiène intime et miction après les rapports',
    'Contrôle du diabète et réduction des sondages au minimum',
    'Traitement de la constipation, prise en charge de l’incontinence chronique et révision des médicaments favorisant la rétention',
    'Miction avant le coucher et vidange complète de la vessie'
  ],
  recommendations: [
    'Chez le sujet âgé présentant un délire ou une nouvelle chute, contrôler les urines et le sang avant de tout attribuer à la démence ou au vieillissement',
    'Ne pas traiter la présence de bactéries dans les urines en l’absence de symptômes — le traitement abusif favorise les résistances bactériennes',
    'Respecter toute la durée de l’antibiotique et boire suffisamment d’eau',
    'Associer du lait ou des probiotiques à l’antibiothérapie pour prévenir diarrhée et mycoses',
    'Refaire l’analyse ou la culture si la fièvre ou les symptômes persistent après 48–72 heures de traitement',
    'Femmes ménopausées : discuter des œstrogènes locaux avec le médecin pour prévenir les récidives'
  ],
  redFlags: [
    'Fièvre élevée avec frissons, douleur lombaire et vomissements (pyélonéphrite — avis urgent/hospitalisation)',
    'Hypotension, tachycardie et confusion sévère (sepsis — urgence)',
    'Impossibilité d’uriner avec douleur sus-pubienne intense (rétention aiguë d’urine)',
    'Sang visible dans les urines avec persistance des symptômes'
  ],
  keywords: ['infection urinaire', 'urines', 'brûlures', 'vessie', 'UTI', 'cystite', 'pyélonéphrite', 'miction', 'lombes']
},
{
  id: 'incontinence',
  name: 'Incontinence urinaire',
  prevalence: 'Touche 30–40 % des sujets âgés, surtout les femmes ; ce n’est pas une fatalité du vieillissement',
  overview: 'Perte involontaire d’urine qui retentit sur l’hygiène et la vie sociale et provoque isolement, dépression, lésions cutanées et chutes. Les types les plus fréquents chez le sujet âgé : incontinence d’effort (femmes), incontinence par urgenturie (hyperactivité vésicale), incontinence par regorgement (rétention) et incontinence fonctionnelle (difficulté d’accès aux toilettes). Elle est souvent multifactorielle et peut s’améliorer par des mesures comportementales.',
  causes: [
    'Faiblesse de la musculature du plancher pelvien et incontinence d’effort (après accouchements et ménopause)',
    'Hyperactivité vésicale et incontinence par urgenturie avec modifications neurologiques ou infections',
    'Obstacle à l’écoulement : hypertrophie de la prostate (hommes) ou prolapsus pelvien (femmes)',
    'Médicaments : diurétiques, anticholinergiques, alpha-bloquants, somnifères et sédatifs',
    'AVC, démence, maladie de Parkinson et lésions médullaires',
    'Infection urinaire, constipation, obésité et maladies rénales',
    'Obstacles environnementaux : long trajet jusqu’aux toilettes, difficulté à déshabiller, mauvaise vue'
  ],
  symptoms: [
    'Incontinence d’effort : fuites lors de la toux, de l’éternuement, du rire ou du port d’une charge',
    'Incontinence par urgenturie : besoin impérieux et soudain impossible à différer, avec fuite avant d’atteindre les toilettes',
    'Incontinence par regorgement : mictions fréquentes de petit volume avec vidange incomplète et sensation de plénitude',
    'Incontinence fonctionnelle/mixte : troubles moteurs et cognitifs, ou association de plusieurs types',
    'Nycturie et troubles du sommeil avec incontinence nocturne',
    'Infections cutanées, irritations, gêne et isolement social'
  ],
  diagnosis: [
    'Calendrier mictionnel (3 jours) : volumes, horaires, boissons et fuites',
    'Analyse d’urine pour éliminer infection et sang, et mesure du résidu post-mictionnel par échographie (rétention > 150–200 mL)',
    'Examen pelvien chez la femme et examen du plancher pelvien, toucher rectal/prostate chez l’homme',
    'Examen neurologique et rectal pour évaluer la constipation et les réflexes',
    'Révision des médicaments et des facteurs de mode de vie (caféine, liquides, constipation)',
    'Bilan urodynamique en cas de diagnostic incertain ou avant chirurgie'
  ],
  biomarkers: [
    { k: 'Analyse et culture d’urine', v: 'Éliminer une infection qui mime ou aggrave l’incontinence' },
    { k: 'Glycémie et HbA1c', v: 'Le diabète provoque pollakiurie et incontinence par urgenturie' },
    { k: 'Calcium et potassium', v: 'L’hypercalcémie et l’hypokaliémie retentissent sur la miction' },
    { k: 'Créatinine et eGFR', v: 'Insuffisance rénale et nycturie polyurique' },
    { k: 'PSA chez l’homme', v: 'Évaluation de l’hypertrophie prostatique en cas de suspicion' }
  ],
  modern: [
    'Mesures comportementales d’abord : rééducation vésicale (report progressif des mictions), exercices du plancher pelvien (Kegel) chez la femme et l’homme, contrôle des liquides et de la caféine',
    'Traitement de la constipation, de l’infection et de la cause médicamenteuse (révision des diurétiques et somnifères)',
    'Incontinence par urgenturie : antimuscariniques (mirabégron, solifénacine — moindre retentissement mnésique), toxine botulique dans la vessie, neuromodulation',
    'Incontinence d’effort : exercices pelviens, dispositifs intravaginaux, chirurgie (bandelette sous-urétrale) dans les cas sélectionnés',
    'Incontinence par regorgement/rétention : autosondage intermittent propre ou traitement de l’obstacle (prostate)',
    'Protections absorbantes adaptées, soins de la peau et mesures de confort',
    'Adaptation des toilettes : proximité, veilleuse, barres d’appui, vêtements faciles à retirer'
  ],
  traditional: [
    'Réduire la caféine, l’alcool, les boissons gazeuses et les édulcorants artificiels (irritants vésicaux)',
    'Exercices du plancher pelvien (Kegel) quotidiens — les plus efficaces dans l’incontinence d’effort et par urgenturie',
    'Répartir les liquides sur la journée et les réduire avant le coucher (sans les supprimer)',
    'Fibres et eau pour traiter la constipation (qui aggrave l’incontinence)',
    'Plantes traditionnelles d’appoint : graines de courge, nigelle et persil — preuves limitées et prudence avec les médicaments',
    'Prudence : la réglisse et les plantes diurétiques peuvent aggraver l’urgenturie et la déshydratation'
  ],
  prevention: [
    'Maintenir un poids sain et renforcer le plancher pelvien, surtout après les accouchements',
    'Traiter tôt la constipation, le diabète et les infections',
    'Revoir les médicaments diurétiques et somnifères',
    'Limiter la caféine, l’alcool et le tabac',
    'Offrir des toilettes sûres et proches et instaurer une routine mictionnelle régulière'
  ],
  recommendations: [
    'Ne pas considérer l’incontinence comme « normale avec l’âge » — elle est traitable et améliorable dans la majorité des cas',
    'Commencer par un calendrier mictionnel de 3 jours pour que le médecin identifie le type d’incontinence avant tout médicament',
    'Éviter les anticholinergiques puissants (oxybutynine) chez le sujet âgé, surtout dément — des molécules plus récentes comme le mirabégron peuvent être utilisées avec prudence',
    'Boire régulièrement en journée sans supprimer totalement les liquides',
    'Sécuriser et éclairer le trajet jusqu’aux toilettes pour éviter les chutes nocturnes',
    'Utiliser des protections adaptées et soigner la peau pour prévenir macération et irritation'
  ],
  redFlags: [
    'Incontinence brutale accompagnée de rétention urinaire ou de douleur intense (rétention aiguë — urgence)',
    'Incontinence avec sang dans les urines, douleur intense ou fièvre',
    'Incontinence avec anesthésie en selle et faiblesse des jambes (syndrome de la queue de cheval — urgence)',
    'Fuites continues jour et nuit sans arrêt avec douleur lombaire (fistule probable)'
  ],
  keywords: ['incontinence', 'miction', 'urines', 'vessie', 'Kegel', 'urgenturie', 'rétention', 'fuites']
},
{
  id: 'bph',
  name: 'Hypertrophie bénigne de la prostate',
  prevalence: 'Touche 50 % des hommes de plus de 60 ans et 90 % des plus de 85 ans (hypertrophie histologique) ; symptômes chez environ un tiers',
  overview: 'Augmentation bénigne, non cancéreuse, du volume de la prostate qui entoure l’urètre chez l’homme âgé ; elle rétrécit l’urètre et provoque des symptômes urinaires bas gênants. Elle n’évolue pas vers le cancer mais partage ses symptômes avec lui, d’où la nécessité d’évaluer systématiquement la prostate.',
  causes: [
    'Modifications hormonales liées à l’âge (activité de la dihydrotestostérone DHT)',
    'Hérédité et facteurs hormonaux (obésité, insulinorésistance)',
    'Prostatite chronique et vieillissement',
    'Association avec la sclérose du col vésical et l’hyperactivité vésicale'
  ],
  symptoms: [
    'Symptômes obstructifs : jet faible et intermittent, retard au démarrage, effort pour uriner',
    'Pollakiurie et nycturie, urgenturie et sensation de vidange incomplète',
    'Incontinence urinaire aux stades avancés (incontinence par regorgement)',
    'Complications : rétention aiguë d’urine, infections urinaires récidivantes, calculs, insuffisance rénale',
    'Sang dans les urines ou douleur mictionnelle (imposent une évaluation)'
  ],
  diagnosis: [
    'Score IPSS de sévérité des symptômes prostatiques et évaluation de l’impact sur la qualité de vie',
    'Toucher rectal pour apprécier le volume prostatique et rechercher des nodules suspects',
    'Analyse d’urine pour éliminer infection et sang, et dosage de la créatinine',
    'PSA selon décision partagée et recherche de cancer en présence de nodule ou d’induration',
    'Échographie : volume prostatique et résidu post-mictionnel',
    'Débitmétrie urinaire (uroflowmétrie) si nécessaire'
  ],
  biomarkers: [
    { k: 'PSA (antigène prostatique spécifique)', v: 'Aide à évaluer le risque et à écarter le cancer ; interprété selon l’âge et le volume prostatique' },
    { k: 'Créatinine et eGFR', v: 'Dépistage d’une insuffisance rénale obstructive due à l’hypertrophie' },
    { k: 'Analyse d’urine', v: 'Éliminer infection, sang et calculs' },
    { k: 'Glycémie et HbA1c', v: 'Le diabète aggrave les symptômes urinaires et les infections' },
    { k: 'Protides totaux et albumine', v: 'Évaluation de l’état général avant chirurgie' }
  ],
  modern: [
    'Mesures comportementales : réduire les liquides le soir, la caféine et l’alcool, double miction, traitement de la constipation et des médicaments favorisants',
    'Alpha-bloquants (tamsulosine, silodosine) pour améliorer rapidement les symptômes, en surveillant hypotension orthostatique et vertiges',
    'Inhibiteurs de la 5-alpha-réductase (finastéride, dutastéride) pour réduire le volume en cas de grosse hypertrophie, avec suivi du PSA (divisé par deux)',
    'Inhibiteurs de la PDE5 (tadalafil) pour améliorer les symptômes urinaires bas associés à une dysfonction érectile',
    'Techniques mini-invasives : thermothérapie prostatique par vapeur/eau (Rezum/UroLift), RTUP ou vaporisation laser',
    'Sondage en cas de rétention aiguë et traitement des complications'
  ],
  traditional: [
    'Graines de courge et extraits standardisés de saw palmetto — preuves modestes ; demander l’avis du médecin',
    'Hijama et acupuncture : bénéfice limité sur les symptômes',
    'Réduire caféine, alcool et épices le soir',
    'Exercices du plancher pelvien, rééducation vésicale et marche régulière',
    'Prudence : certaines plantes élèvent la tension ou interagissent avec les traitements de la prostate et les anticoagulants'
  ],
  prevention: [
    'Maintenir un poids sain et pratiquer une activité physique',
    'Modération de la caféine et de l’alcool le soir',
    'Ne pas retenir ses urines et bien vider la vessie',
    'Traiter la constipation et revoir les médicaments favorisants',
    'Surveillance régulière de la prostate en cas de symptômes ou après 50 ans'
  ],
  recommendations: [
    'Ne pas considérer les symptômes urinaires comme « normaux avec l’âge » — une évaluation précoce prévient les complications',
    'Aller aux toilettes à heures fixes et les éclairer la nuit pour réduire les chutes',
    'Boire pendant la journée et réduire les boissons 2 à 3 heures avant le coucher',
    'Attention aux médicaments contre le rhume, aux anciens antihistaminiques et aux anticholinergiques — ils aggravent la rétention',
    'En cas de sang dans les urines, de douleur ou de fièvre, consulter immédiatement',
    'Discuter du dosage du PSA avec son médecin en décision partagée'
  ],
  redFlags: [
    'Impossibilité d’uriner avec douleur intense du bas-ventre (rétention aiguë — sondage en urgence)',
    'Sang visible dans les urines, ou fièvre et frissons avec douleur lombaire (infection/pyélonéphrite)',
    'Douleur osseuse persistante avec perte de poids (suspicion de cancer prostatique avancé)',
    'Oligurie avec ballonnement abdominal et nausées (insuffisance rénale obstructive)'
  ],
  keywords: ['prostate', 'miction', 'BPH', 'HBP', 'tamsulosine', 'PSA', 'hommes', 'rétention urinaire']
},
{
  id: 'erectile',
  name: 'Dysfonction érectile',
  prevalence: 'Touche environ 50 % des hommes entre 60 et 70 ans et 70 % des plus de 70 ans',
  overview: 'Incapacité à obtenir ou à maintenir une érection suffisante pour un rapport sexuel. Chez le sujet âgé, elle est souvent multifactorielle (vasculaire, neurologique, hormonale, médicamenteuse, psychologique), mais surtout elle constitue un marqueur précoce puissant d’athérosclérose et de maladie cardiovasculaire — « une fenêtre sur la santé du cœur » — et mérite une évaluation complète.',
  causes: [
    'Maladies artérielles (athérosclérose, diabète, hypertension, tabagisme)',
    'Médicaments : bêtabloquants, diurétiques thiazidiques, antidépresseurs ISRS, antiandrogènes',
    'Baisse de la testostérone, dysthyroïdie et hyperprolactinémie',
    'Chirurgie de la prostate et du bassin, lésions nerveuses et AVC',
    'Dépression, anxiété et tensions dans le couple',
    'Alcool, obésité, sédentarité et apnées du sommeil'
  ],
  symptoms: [
    'Difficulté à obtenir une érection ou à la maintenir jusqu’à la fin du rapport',
    'Baisse du désir sexuel (surtout en cas de carence en testostérone)',
    'Disparition des érections matinales spontanées (indice organique)',
    'Érection brève ou rigidité insuffisante',
    'Symptômes associés : dépression, fatigue, perte de désir, symptômes urinaires',
    'Peut être le premier symptôme d’une maladie coronarienne (2 à 5 ans avant)'
  ],
  diagnosis: [
    'Évaluation clinique : histoire sexuelle et médicamenteuse, évaluation cardiovasculaire (diabète, tension, lipides)',
    'Examen : organes génitaux, pouls périphériques et examen neurologique',
    'Bilans : glycémie et HbA1c, bilan lipidique, testostérone matinale, LH/FSH, prolactine, TSH',
    'Examens spécialisés si besoin : Doppler des artères caverneuses, échographie',
    'Évaluation psychologique et conjugale'
  ],
  biomarkers: [
    { k: 'Testostérone totale matinale', v: 'Sa carence est traitable et doit être mesurée au moins deux fois le matin' },
    { k: 'HbA1c et glycémie', v: 'Le diabète est une cause fréquente de dysfonction vasculaire et nerveuse' },
    { k: 'LDL et cholestérol total', v: 'Évaluation du risque artériel' },
    { k: 'TSH et prolactine', v: 'Éliminer une cause endocrinienne' },
    { k: 'PSA avant testostérone', v: 'Indispensable à la surveillance chez l’homme de plus de 50 ans' }
  ],
  modern: [
    'Traitement des causes modifiables : arrêt du tabac, perte de poids, activité physique, contrôle du diabète et de la tension, révision des médicaments (changer un bêtabloquant ? uniquement après avis cardiologique)',
    'Inhibiteurs de la PDE5 (sildénafil, tadalafil) : efficaces mais contre-indiqués avec les nitrés et à utiliser avec prudence avec les alpha-bloquants',
    'Traitement hormonal substitutif en cas de carence en testostérone confirmée par les symptômes et les analyses (surveillance du PSA et de l’hématocrite)',
    'Dispositifs à vide, injections locales ou prothèses péniennes pour les cas résistants',
    'Sexothérapie et thérapie de couple en cas de facteurs psychologiques',
    'Ondes de choc de faible intensité (preuves émergentes)'
  ],
  traditional: [
    'Exercices aérobies, exercices du plancher pelvien et renforcement musculaire améliorent la perfusion et les hormones',
    'Régime méditerranéen riche en légumes, fruits, poissons, oléagineux et huile d’olive',
    'Gingembre, ginseng et maca — preuves limitées ; prudence avec les anticoagulants et les médicaments cardiaques et antihypertenseurs',
    'Sommeil suffisant, traitement des apnées du sommeil et réduction du stress',
    'Arrêt du tabac et modération de l’alcool',
    'Prudence : les « fortifiants sexuels à base de plantes » inconnus peuvent contenir des substances non autorisées dangereuses pour le cœur'
  ],
  prevention: [
    'Préserver la santé cardiovasculaire : tension, glycémie, lipides, arrêt du tabac',
    'Activité physique régulière et maintien d’un poids sain',
    'Sommeil suffisant, santé psychique et renforcement de la relation de couple',
    'Modération de l’alcool et éviter les stimulants',
    'Révision des médicaments responsables avec le médecin'
  ],
  recommendations: [
    'Considérer la dysfonction érectile comme un signal d’alarme pour le cœur et le risque d’AVC — consulter pour une évaluation complète',
    'Ne jamais associer le sildénafil aux nitrés (nitroglycérine) — hypotension grave',
    'Éviter les médicaments et produits « fortifiants » de provenance inconnue, qui peuvent interagir avec ses traitements',
    'Parler franchement au médecin des médicaments pris ; modifier un seul traitement peut résoudre le problème',
    'Prendre soin du désir et de la communication avec le partenaire — la dysfonction n’est pas la fin de l’intimité',
    'Refaire doser la testostérone le matin à deux reprises avant de retenir une carence'
  ],
  redFlags: [
    'Douleur thoracique ou dyspnée lors de l’érection ou après le rapport (avis cardiologique urgent)',
    'Dysfonction érectile brutale après un traumatisme ou une chirurgie avec engourdissement des jambes',
    'Érection douloureuse persistante pendant plus de 4 heures (urgence)',
    'Perte sévère du désir sexuel avec céphalées et troubles visuels (hyperprolactinémie probable)'
  ],
  keywords: ['sexe', 'érection', 'dysfonction érectile', 'hommes', 'ED', 'testostérone', 'sildénafil', 'cœur']
}
);
