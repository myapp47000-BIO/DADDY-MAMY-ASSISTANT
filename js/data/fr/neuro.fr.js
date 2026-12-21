/* Cerveau, nerfs et santé mentale — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'alzheimer',
  name: 'Maladie d’Alzheimer et démences',
  prevalence: 'Touche environ 10 % des plus de 65 ans et 30 % des plus de 85 ans ; les femmes sont plus touchées en raison de leur longévité',
  overview: 'La démence est un syndrome clinique associant un déclin acquis de la mémoire, de la pensée et de la capacité à réaliser les activités quotidiennes ; la maladie d’Alzheimer en est la cause la plus fréquente (60–70 %). La démence vasculaire vient ensuite, puis la démence à corps de Lewy et la démence mixte. Ce n’est pas une partie normale du vieillissement.',
  causes: [
    'Alzheimer : accumulation de plaques bêta-amyloïdes et d’enchevêtrements tau dans le cerveau',
    'Démence vasculaire : petits infarctus répétés ou maladie des petites artères cérébrales',
    'Démence à corps de Lewy et maladie de Parkinson avec démence',
    'Facteurs de risque : âge, hérédité (APOE ε4), hypertension et diabète, tabac, faible activité intellectuelle et physique',
    'Causes traitables à éliminer : carence en B12 et thyroïdienne, dépression, médicaments, hydrocéphalie à pression normale, hématome sous-dural'
  ],
  symptoms: [
    'Oubli répété des événements récents avec souvenir relativement conservé du passé lointain au début',
    'Difficulté à trouver ses mots, à accomplir les tâches familières et à s’orienter dans des lieux habituels',
    'Dégradation du jugement, difficulté à résoudre les problèmes et à gérer l’argent et les médicaments',
    'Changement de personnalité, repli sur soi, dépression ou agitation et comportements inadaptés',
    'Déclin progressif dans les activités quotidiennes (habillage, toilette, gestion des médicaments)',
    'Symptômes tardifs : troubles de la marche et de la déglutition, incontinence urinaire, hallucinations'
  ],
  diagnosis: [
    'Évaluation cognitive structurée : MMSE ou MoCA avec test de l’horloge et épreuves de mémoire et de langage',
    'Évaluation des activités quotidiennes (ADL/IADL) et échelle fonctionnelle cognitive et neurologique',
    'Élimination des causes traitables par bilan sanguin : B12, folates, TSH, calcium, bilan hépatique et rénal, glycémie',
    'IRM cérébrale pour évaluer l’atrophie et éliminer les causes structurelles',
    'Évaluation psychologique de la dépression, de l’anxiété et du délire, et entretien avec un proche',
    'Examens complémentaires si suspicion : TEP cérébrale, analyse du liquide céphalo-rachidien (marqueurs amyloïde et tau)'
  ],
  biomarkers: [
    { k: 'Vitamine B12 et folates', v: 'Leur carence cause une démence curable' },
    { k: 'TSH', v: 'L’hypothyroïdie est une cause fréquente de troubles cognitifs' },
    { k: 'Calcium et sodium', v: 'Les troubles ioniques causent confusion et délire' },
    { k: 'HbA1c', v: 'Le diabète est un facteur de risque de démence vasculaire' },
    { k: 'Cholestérol et lipides', v: 'Prise en charge des facteurs de risque vasculaires' },
    { k: 'Marqueurs du LCR (Amyloïde/Tau)', v: 'Biomarqueurs récents pour un diagnostic précis dans des cas sélectionnés' }
  ],
  modern: [
    'Anticholinestérasiques (donépézil, rivastigmine, galantamine) pour la démence légère à modérée — bénéfice modeste et transitoire',
    'Mémantine pour la démence modérée à sévère, associable aux anticholinestérasiques',
    'Traitements récents modificateurs de la maladie (anti-amyloïdes comme le lécanémab) pour les patients Alzheimer précoces confirmés par biomarqueurs — sous contrôle de centres spécialisés',
    'Traitement des symptômes comportementaux : interventions non médicamenteuses d’abord, antipsychotiques à dose minimale et durée la plus courte en cas de danger',
    'Stimulation cognitive, thérapie par les activités, ergothérapie et aménagement sécuritaire du domicile',
    'Soutien et éducation de l’aidant, plan de soins anticipé et directives anticipées'
  ],
  traditional: [
    'Régime méditerranéen riche en légumes, fruits, huile d’olive et oméga-3 (le régime MIND semble prometteur en prévention)',
    'Activités intellectuelles : lecture, mots croisés, mémorisation du Coran, apprentissage d’une nouvelle compétence — elles stimulent la réserve cognitive',
    'Activité physique régulière, marche quotidienne et exercices aérobies doux',
    'Pratiques spirituelles, méditation, relaxation et réduction de l’isolement social',
    'Compléments comme vitamine D et B12 uniquement en cas de carence ; ginkgo et curcuma aux études contradictoires, à ne pas considérer comme fiables',
    'L’acupuncture et le massage crânien doux peuvent améliorer l’humeur et le sommeil comme thérapie complémentaire'
  ],
  prevention: [
    'Contrôle de la tension, du diabète et du cholestérol à l’âge moyen',
    'Activité physique, intellectuelle et sociale régulière',
    'Arrêt du tabac et modération de l’alcool',
    'Traiter la déficience auditive et utiliser des appareils auditifs — protège de l’isolement et réduit le risque',
    'Sommeil suffisant, traitement des apnées du sommeil et de la dépression',
    'Régime méditerranéen ou MIND'
  ],
  recommendations: [
    'Maintenez une routine stable et des repères visuels au domicile (date, horaire des médicaments, étiquettes des chambres)',
    'Évitez les médicaments anticholinergiques (anciens antihistaminiques, antispasmodiques urinaires) car ils accélèrent le déclin',
    'Revoir régulièrement la liste des médicaments avec le médecin (la polymédication cause de la confusion)',
    'Ne corrigez pas brutalement les souvenirs du patient ; orientez-le avec douceur et rassurez-le',
    'Planifiez tôt les questions financières, la tutelle et les directives médicales anticipées',
    'Prenez soin de la santé psychique et physique de l’aidant et demandez un soutien communautaire'
  ],
  redFlags: [
    'Déclin cognitif brutal en quelques heures à quelques jours (suspicion de délire, d’AVC ou d’infection) — évaluation urgente',
    'Hallucinations, agitation sévère, agressivité ou idées d’auto-agression',
    'Nouveaux signes neurologiques focaux : faiblesse d’un membre, trouble de la parole, déséquilibre',
    'Céphalée nouvelle, vomissements ou convulsions'
  ],
  keywords: ['démence', 'oubli', 'mémoire', 'Alzheimer', 'dementia', 'troubles cognitifs']
},
{
  id: 'parkinson',
  name: 'Maladie de Parkinson',
  prevalence: 'Touche environ 1–2 % des plus de 65 ans et augmente après 80 ans',
  overview: 'Maladie neurodégénérative chronique due à la perte des neurones dopaminergiques des noyaux gris centraux dans la substance noire. Elle associe quatre signes moteurs majeurs : lenteur du mouvement, tremblement, rigidité et trouble de l’équilibre. S’y ajoutent des symptômes non moteurs négligés comme la constipation, la dépression et les troubles du sommeil.',
  causes: [
    'Dégénérescence des neurones de la substance noire et perte de dopamine',
    'Facteurs génétiques (10–15 % de formes familiales) et expositions environnementales (pesticides, métaux lourds)',
    'L’âge est le principal facteur de risque',
    'Un parkinsonisme secondaire peut être dû aux médicaments (antipsychotiques, antiémétiques) — à éliminer'
  ],
  symptoms: [
    'Lenteur du mouvement (bradykinésie), écriture de plus en plus petite et fatigue rapide',
    'Tremblement de repos de la main, majoré au repos et atténué par le mouvement (4–6 Hz)',
    'Rigidité musculaire, lourdeur des membres et douleur de l’épaule (parfois avant le diagnostic)',
    'Marche à petits pas traînants, troubles de l’équilibre et risque de chute',
    'Visage figé, voix faible, hypersialorrhée, bredouillement',
    'Symptômes non moteurs : constipation, perte de l’odorat, trouble du comportement en sommeil paradoxal, dépression, hypotension orthostatique, incontinence urinaire'
  ],
  diagnosis: [
    'Diagnostic clinique : bradykinésie + tremblement ou rigidité, avec bonne réponse à la lévodopa',
    'Élimination des causes secondaires : médicaments, infarctus multiples, hydrocéphalie, toxiques',
    'Examens d’appoint : scintigraphie (DaTscan) dans les formes atypiques',
    'Évaluation globale : motricité (UPDRS), équilibre, déglutition, cognition, humeur, activités quotidiennes'
  ],
  biomarkers: [
    { k: 'Diagnostic biologique par exclusion', v: 'Aucun marqueur sanguin diagnostique ; les bilans servent à éliminer les alternatives' },
    { k: 'TSH et vitamine B12', v: 'Éliminer d’autres causes de tremblement et de lenteur' },
    { k: 'Créatinine et fonction rénale', v: 'Pour adapter les posologies médicamenteuses' },
    { k: 'Tension artérielle assis et debout', v: 'Dépistage de l’hypotension orthostatique associée' }
  ],
  modern: [
    'Lévodopa/carbidopa (avec inhibiteur de la COMT en cas de fluctuations) — traitement le plus efficace des symptômes moteurs',
    'Agonistes dopaminergiques (pramipexole, ropinirole), surtout aux stades précoces',
    'Inhibiteurs de la MAO-B (rasagiline) et anticholinergiques (avec prudence chez le sujet âgé)',
    'Traitements avancés : stimulation cérébrale profonde (DBS), pompe à lévodopa entérale chez des patients sélectionnés',
    'Traitement des symptômes non moteurs : laxatifs pour la constipation, antidépresseurs, contrôle de l’hypotension orthostatique',
    'Rééducation : kinésithérapie, ergothérapie, orthophonie pour la parole et la déglutition, programme de marche pour prévenir les chutes'
  ],
  traditional: [
    'Tai-chi, yoga et danse douce — bonnes preuves d’amélioration de l’équilibre et de la marche',
    'Alimentation riche en fibres et en eau contre la constipation, et réduction des protéines près de la prise de lévodopa en cas de fluctuations',
    'Curcuma, gingembre et thé vert comme antioxydants d’appoint (prudence avec les anticoagulants)',
    'Exercices vocaux et exercices du visage pour améliorer l’expression et la voix',
    'L’acupuncture et le massage peuvent améliorer douleur et rigidité comme thérapie complémentaire'
  ],
  prevention: [
    'Aucune prévention certaine, mais une activité physique régulière pourrait réduire le risque et ralentir la progression',
    'Éviter l’exposition aux pesticides et aux neurotoxiques',
    'Contrôler les facteurs de risque vasculaires et protéger la tête des traumatismes',
    'Surveillance régulière de la dépression, de la constipation et des troubles du sommeil au stade précoce'
  ],
  recommendations: [
    'Éviter autant que possible les médicaments qui aggravent les symptômes (antipsychotiques classiques, métoclopramide)',
    'Ne pas arrêter brutalement la lévodopa, ce qui peut provoquer une crise grave (syndrome malin des neuroleptiques)',
    'Utiliser une canne ou un déambulateur adapté et aménager le domicile (retirer les tapis, éclairage nocturne) pour prévenir les chutes',
    'Prendre les médicaments à horaires fixes par rapport aux repas, surtout la lévodopa',
    'Faire évaluer les troubles de la déglutition par un orthophoniste pour éviter fausse route et pneumonie',
    'Encourager la marche, la mobilité quotidienne et la vie sociale'
  ],
  redFlags: [
    'Chutes répétées ou traumatisme crânien',
    'Troubles sévères de la déglutition, fausse route ou perte de poids rapide',
    'Hallucinations ou confusion mentale aiguë (surtout lors d’un ajustement du traitement)',
    'Hypotension sévère avec malaise'
  ],
  keywords: ['Parkinson', 'tremblement', 'lenteur', 'tremor', 'akinésie', 'rigidité']
},
{
  id: 'depression',
  name: 'Dépression du sujet âgé',
  prevalence: 'Touche environ 7 % des seniors vivant à domicile et jusqu’à 30 % en institution',
  overview: 'Ce n’est ni une partie normale du vieillissement ni un « manque de foi ». Elle se présente souvent par des symptômes somatiques (douleur, constipation, perte d’appétit, insomnie) plutôt que par une tristesse exprimée, et s’accompagne d’une morbidité et d’une mortalité accrues et d’une perte d’autonomie. Elle est très efficacement traitable.',
  causes: [
    'Facteurs biologiques : modifications neurochimiques, hormonales et dégénératives',
    'Deuil ou perte (séparation, décès du conjoint ou d’amis) et isolement social',
    'Maladies chroniques, douleur chronique, handicap et perte d’autonomie',
    'Médicaments favorisants : corticoïdes, certains antihypertenseurs, antiparkinsoniens, hypnotiques',
    'Hypothyroïdie, carence en B12 et vitamine D, anémie',
    'AVC récents (dépression post-AVC) et démence débutante'
  ],
  symptoms: [
    'Humeur triste ou vide affectif, pessimisme et pleurs sans raison la majeure partie de la journée depuis plus de deux semaines',
    'Perte d’intérêt et de plaisir pour toutes les activités antérieures (anhédonie)',
    'Symptômes somatiques : douleur inexpliquée, perte d’appétit et de poids, constipation, fatigue, insomnie ou hypersomnie',
    'Plaintes de mémoire et de concentration pouvant mimer une démence (pseudo-démence)',
    'Anxiété et agitation, culpabilité, faible estime de soi, négligence de l’hygiène et des médicaments',
    'Idées de mort et de suicide — doivent être recherchées directement et sans hésitation'
  ],
  diagnosis: [
    'Échelles de dépistage : GDS-15 ou PHQ-9 avec questions directes sur le suicide',
    'Élimination des causes organiques : TSH, B12, vitamine D, hémoglobine, calcium, bilan hépatique et rénal, glycémie',
    'Revue de tous les médicaments (corticoïdes, bêtabloquants, hypnotiques peuvent induire des symptômes dépressifs)',
    'Évaluation cognitive pour distinguer dépression et démence (qui peuvent coexister)',
    'Évaluation du risque suicidaire et de violence et plan de sécurité'
  ],
  biomarkers: [
    { k: 'TSH', v: 'L’hypothyroïdie est un faux ami fréquent de la dépression' },
    { k: 'Vitamine B12 et vitamine D', v: 'Leur carence est associée à la dépression et au déclin cognitif' },
    { k: 'Hémoglobine et ferritine', v: 'L’anémie cause fatigue et dépression' },
    { k: 'Calcium et sodium', v: 'Les troubles ioniques peuvent se manifester par des symptômes psychiques' },
    { k: 'HbA1c', v: 'Le déséquilibre du diabète accompagne la dépression' }
  ],
  modern: [
    'Psychothérapie : thérapie cognitivo-comportementale, thérapie de soutien et thérapie interpersonnelle — aussi efficace que les médicaments dans les formes légères à modérées',
    'Antidépresseurs ISRS (sertraline, escitalopram) à dose de départ réduite de moitié chez le sujet âgé, avec surveillance de l’hyponatrémie',
    'Éviter les antidépresseurs tricycliques (amitriptyline) en raison de leur toxicité anticholinergique et de leur instabilité rythmique',
    'Traitement combiné médicament + psychothérapie + activation comportementale (planification d’activités plaisantes) : meilleurs résultats',
    'Stimulation magnétique transcrânienne ou électroconvulsivothérapie dans les formes résistantes ou graves',
    'Traitement de la douleur et de l’insomnie associées et prise en charge de l’isolement social'
  ],
  traditional: [
    'Le mouvement et les exercices aérobies modérés ont un effet antidépresseur confirmé',
    'Vitamine D et oméga-3 en cas de carence ; le millepertuis est théoriquement efficace mais interagit fortement avec les médicaments cardiaques, antihypertenseurs et anticoagulants — à éviter chez le sujet âgé',
    'Liens sociaux et religieux, groupes de soutien et activités bénévoles',
    'Exercices de respiration, méditation et pleine conscience',
    'Luminothérapie matinale pour améliorer l’humeur et le sommeil'
  ],
  prevention: [
    'Entretenir les liens sociaux, les activités bénévoles et les loisirs',
    'Activité physique régulière et sommeil sain',
    'Contrôle des maladies chroniques et de la douleur et traitement de la perte auditive',
    'Surveillance de l’humeur après un deuil ou une maladie grave et intervention précoce',
    'Éviter l’alcool, les hypnotiques et les sédatifs'
  ],
  recommendations: [
    'Demandez directement au patient s’il a des idées d’auto-agression — la question n’augmente pas le risque, elle ouvre la porte à l’intervention',
    'Débuter les antidépresseurs à demi-dose habituelle du sujet âgé et augmenter lentement en surveillant la natrémie (hyponatrémie)',
    'Surveiller le début du traitement : le risque suicidaire peut augmenter dans les premières semaines',
    'Impliquer la famille dans le plan de soins et surveiller l’observance et l’activité quotidienne',
    'Encourager la reconstruction d’une routine quotidienne porteuse de sens (marche, visites, loisir)',
    'Un patient qui refuse le traitement ou menace de se faire du mal nécessite une évaluation urgente'
  ],
  redFlags: [
    'Idées suicidaires, plan ou tentative d’auto-agression — urgence psychiatrique immédiate',
    'Refus de manger et de boire avec perte de poids rapide',
    'Agitation sévère ou psychose (hallucinations, délires) ou comportement dangereux',
    'Dépression avec perte de conscience ou déclin cognitif brutal (suspicion de délire ou d’AVC)'
  ],
  keywords: ['dépression', 'tristesse', 'humeur', 'suicide', 'solitude', 'vide affectif']
},
{
  id: 'insomnia',
  name: 'Insomnie et troubles du sommeil',
  prevalence: 'Concernerait 30–50 % des sujets âgés, et augmente avec les maladies chroniques',
  overview: 'Trouble chronique de l’endormissement, du maintien ou de la qualité du sommeil avec retentissement diurne. Chez le sujet âgé, l’architecture du sommeil se modifie naturellement (sommeil plus léger, réveils fréquents, sommeil plus précoce), mais l’insomnie clinique n’est pas une fatalité liée à l’âge et bénéficie d’un traitement comportemental efficace avant tout médicament.',
  causes: [
    'Modifications physiologiques du sommeil (diminution du sommeil profond)',
    'Douleur chronique, arthrose, insuffisance cardiaque, reflux, pollakiurie, apnées du sommeil',
    'Médicaments : diurétiques, bêtabloquants, corticoïdes, antidépresseurs, stimulants',
    'Anxiété, dépression, solitude et deuil',
    'Mauvaise hygiène du sommeil : longue sieste, caféine le soir, écrans, horaires irréguliers',
    'Troubles primaires du sommeil : syndrome des jambes sans repos, trouble du comportement en sommeil paradoxal'
  ],
  symptoms: [
    'Difficulté à s’endormir de plus de 30 minutes',
    'Réveils nocturnes répétés ou réveil très précoce avec impossibilité de se rendormir',
    'Sommeil non réparateur, fatigue, somnolence et difficulté de concentration diurne',
    'Inquiétude et tension liées au manque de sommeil et pensées accélérées la nuit',
    'Ronflements, pauses respiratoires ou mouvements involontaires des jambes (orientent vers une autre cause à évaluer)'
  ],
  diagnosis: [
    'Agenda du sommeil sur deux semaines : horaires de coucher, de lever, siestes et caféine',
    'Questionnaires : index de sévérité de l’insomnie (ISI) et échelle d’Epworth de somnolence diurne',
    'Éliminer les causes secondaires : douleur, dépression, troubles urinaires, apnées du sommeil, jambes sans repos',
    'Polysomnographie en cas de suspicion d’apnées du sommeil ou de troubles moteurs',
    'Revue des médicaments (hypnotiques et excitants)'
  ],
  biomarkers: [
    { k: 'TSH', v: 'L’hyperthyroïdie cause insomnie et palpitations' },
    { k: 'Hémoglobine et ferritine', v: 'La carence en fer est liée au syndrome des jambes sans repos' },
    { k: 'Vitamine D et vitamine B12', v: 'Leur carence est associée aux troubles du sommeil et de l’humeur' },
    { k: 'HbA1c', v: 'L’insomnie perturbe l’équilibre du diabète et inversement' },
    { k: 'Calcium', v: 'L’hypercalcémie cause confusion et troubles du sommeil' }
  ],
  modern: [
    'La thérapie cognitivo-comportementale de l’insomnie (TCC-I) est le traitement de première ligne : contrôle des stimuli, restriction de sommeil, relaxation, restructuration des pensées',
    'Hygiène du sommeil : horaires fixes, chambre sombre, calme et fraîche, pas d’écran avant le coucher, sieste ≤ 30 minutes',
    'Hypnotiques (Z-drugs, benzodiazépines) à utiliser avec grande prudence et pour une durée courte uniquement, en raison du risque de chute, de démence et de déclin',
    'Mélatonine (0,5–3 mg avant le coucher) : option relativement douce surtout en cas de trouble du rythme circadien',
    'Traitement de la cause : soulagement de la douleur, prise en charge de la pollakiurie, évaluation des apnées, équilibrage de l’humeur',
    'Réduire les médicaments inducteurs d’insomnie et revoir l’horaire des diurétiques (le matin)'
  ],
  traditional: [
    'Tisanes de camomille, de mélisse et de lavande — effet sédatif léger ; prudence avec les interactions des sédatifs et anticoagulants',
    'La valériane peut aider légèrement ; peut interagir avec les sédatifs',
    'Lait chaud, amandes et banane (tryptophane) dans une collation vespérale légère',
    'Rituel du coucher : ablutions, lecture, étirements, bain tiède, respiration lente 4-7-8',
    'Exposition à la lumière du soleil le matin pour réguler l’horloge biologique'
  ],
  prevention: [
    'Horaires de coucher et de lever fixes, même le week-end',
    'Limiter la caféine après midi et l’alcool le soir (l’alcool fragmente le sommeil)',
    'Activité physique en journée et éviter le sport dans les trois heures précédant le coucher',
    'Sieste courte seulement si nécessaire',
    'Traiter tôt la douleur, la dépression et les troubles urinaires'
  ],
  recommendations: [
    'Ne restez pas éveillé au lit plus de 20 minutes ; levez-vous pour une activité calme puis revenez quand la somnolence revient',
    'Évitez les hypnotiques au long cours, surtout les benzodiazépines, car elles augmentent chutes et confusion',
    'Arrêtez les diurétiques le soir et prenez-les le matin en accord avec le médecin',
    'Réduisez les boissons deux heures avant le coucher pour limiter les réveils liés à la miction',
    'En cas de ronflement avec somnolence diurne sévère, demandez au médecin une étude du sommeil',
    'N’utilisez ni téléphone ni télévision au lit'
  ],
  redFlags: [
    'Somnolence diurne sévère avec ronflements et pauses respiratoires (risque d’apnées du sommeil et d’hypertension pulmonaire)',
    'Insomnie avec idées suicidaires ou agitation (évaluation psychiatrique urgente)',
    'Arrêts respiratoires constatés pendant le sommeil, nausées matinales ou céphalées',
    'Insomnie brutale sévère avec tachycardie et amaigrissement (suspicion d’hyperthyroïdie)'
  ],
  keywords: ['insomnie', 'sommeil', 'nuit', 'insomnia', 'sieste', 'somnifère', 'ronflement']
},
{
  id: 'delirium',
  name: 'Délire (confusion mentale aiguë)',
  prevalence: 'Touche 15–30 % des sujets âgés hospitalisés et jusqu’à 50 % après chirurgie de la hanche',
  overview: 'Syndrome neuropsychiatrique aigu caractérisé par un trouble brutal de l’attention et de la conscience à évolution fluctuante, dû à une cause organique (infection, médicament, trouble ionique). Ce n’est pas une maladie en soi mais un signal d’alarme médical urgent, associé à une augmentation de la mortalité, de la démence et d’une moindre récupération.',
  causes: [
    'Infections : infection urinaire, pneumonie, abcès',
    'Médicaments : anticholinergiques, hypnotiques, opioïdes, anti-inflammatoires, corticoïdes',
    'Troubles ioniques : hyponatrémie, hypercalcémie, hypoglycémie ou hyperglycémie, déshydratation',
    'Rétention urinaire, constipation sévère et douleur non contrôlée',
    'Sevrage alcoolique ou des benzodiazépines',
    'AVC, infarctus du myocarde, hypoxie, anémie sévère, fièvre'
  ],
  symptoms: [
    'Début aigu en quelques heures à quelques jours avec fluctuation des symptômes au cours de la journée (aggravation nocturne)',
    'Incapacité à fixer l’attention : distrait pendant la conversation, peine à terminer une tâche',
    'Désorientation temporo-spatiale, oubli récent, discours incohérent',
    'Forme hypoactive : somnolence, repli, hypomobilité (fréquente chez le sujet âgé et souvent méconnue)',
    'Forme hyperactive : agitation, fébrilité, tentative d’arrachage des dispositifs, hallucinations (surtout visuelles)',
    'Perturbation du cycle veille-sommeil et inversion jour-nuit'
  ],
  diagnosis: [
    'Outil CAM (Confusion Assessment Method) : début aigu + inattention + pensée désorganisée + trouble de la conscience',
    'Comparaison avec l’état cognitif de base du patient (était-il lucide il y a quelques jours ?)',
    'Recherche approfondie de la cause : examen complet, température, saturation, glycémie, ionogramme, fonction rénale et hépatique, NFS, ECBU, ECG, radio de thorax',
    'Revue des médicaments récemment ajoutés ou accumulés',
    'Éliminer une rétention urinaire (échographie vésicale), une constipation et une douleur',
    'Éliminer un AVC ou une hémorragie cérébrale en présence de signes focaux ou de traumatisme crânien'
  ],
  biomarkers: [
    { k: 'Sodium et calcium', v: 'L’hyponatrémie et l’hypercalcémie sont parmi les causes les plus fréquentes de délire' },
    { k: 'Glycémie', v: 'L’hypoglycémie ou l’hyperglycémie cause une confusion aiguë' },
    { k: 'Fonction rénale et hépatique', v: 'Accumulation des médicaments et toxines en cas d’insuffisance rénale/hépatique' },
    { k: 'NFS et analyse d’urine', v: 'Recherche d’inflammation ou d’infection' },
    { k: 'CRP et ECG', v: 'Marqueurs d’inflammation et d’ischémie' },
    { k: 'Saturation et gaz du sang', v: 'Hypoxie et hypercapnie' }
  ],
  modern: [
    'Traitement immédiat de la cause sous-jacente (antibiotique, correction ionique, arrêt du médicament responsable, drainage vésical)',
    'Interventions non médicamenteuses d’abord : réorientation répétée, présence d’un accompagnant familier, lunettes et appareil auditif, lumière le jour et obscurité la nuit',
    'Prévention des chutes et des contentions physiques, lit bas et présence de l’entourage',
    'Antipsychotiques (halopéridol) à faible dose uniquement en cas d’agitation sévère dangereuse et pour une durée courte',
    'Éviter les benzodiazépines sauf dans le délire de sevrage alcoolique',
    'Programmes hospitaliers de prévention : programme HELP, mobilisation précoce, hydratation et nutrition'
  ],
  traditional: [
    'Aucun traitement par les plantes pour le délire ; une prise en charge médicale urgente est indispensable',
    'Environnement calme, lumière modérée, toucher chaleureux et réassurance répétée',
    'Hydratation abondante et correction de la déshydratation par solution de réhydratation orale',
    'Exercices doux, mobilisation précoce, ablutions et respiration profonde',
    'Éviter tout sédatif ou somnifère végétal pendant le délire'
  ],
  prevention: [
    'La prévention est le meilleur traitement : évaluer le risque de délire chez chaque sujet âgé hospitalisé',
    'Apporter lunettes, appareils auditifs, prothèse dentaire et un accompagnant familier',
    'Réorientation répétée sur la date, le lieu et le motif de l’hospitalisation',
    'Bon sommeil, mobilisation précoce, éviter les contentions et les prélèvements nocturnes inutiles',
    'Hydratation et nutrition adaptées et traitement de la douleur, de la constipation et de la rétention urinaire',
    'Revoir les médicaments et arrêter ceux qui peuvent l’être avant l’hospitalisation'
  ],
  recommendations: [
    'Considérez-le comme une urgence : tout sujet âgé présentant une confusion brutale nécessite une évaluation médicale urgente',
    'Ne présumez pas qu’il s’agit d’une « démence » — la différence réside dans le début aigu, l’évolution fluctuante et la réversibilité',
    'Arrêtez temporairement tous les médicaments non indispensables et anticholinergiques en accord avec le médecin',
    'Maintenez une personne familière auprès du patient et orientez-le avec douceur et des phrases courtes',
    'Évitez la contention par des sangles sauf nécessité absolue',
    'Revoir les médicaments après la sortie car l’un d’eux peut être en cause'
  ],
  redFlags: [
    'Confusion brutale avec fièvre, essoufflement ou douleur thoracique',
    'Signes neurologiques focaux : faiblesse d’un membre, trouble de la parole, déséquilibre (suspicion d’AVC)',
    'Baisse de conscience ou crise convulsive',
    'Agitation sévère mettant le patient ou autrui en danger'
  ],
  keywords: ['délire', 'confusion', 'désorientation', 'delirium', 'fièvre', 'infection']
},
{
  id: 'neuropathy',
  name: 'Neuropathie périphérique',
  prevalence: 'Touche environ 30–50 % des diabétiques âgés et 15 % des seniors en général',
  overview: 'Lésion des nerfs périphériques, surtout des fibres sensitives des pieds et des membres inférieurs. Le diabète en est la cause la plus fréquente ; les symptômes entraînent une perte de la sensibilité protectrice avec risque d’ulcère, d’amputation et de chute, ainsi qu’une douleur brûlante chronique affectant le sommeil et l’humeur.',
  causes: [
    'Diabète (neuropathie diabétique — la plus fréquente)',
    'Carence en vitamine B12 (surtout sous metformine ou en cas de malnutrition)',
    'Hypothyroïdie et insuffisance rénale chronique',
    'Alcool et toxiques médicamenteux (certains anticancéreux)',
    'Compression nerveuse (canal carpien, compression radiculaire lombaire)',
    'Causes inconnues (neuropathie idiopathique du sujet âgé)'
  ],
  symptoms: [
    'Fourmillements, engourdissement et picotements « en aiguilles » dans les pieds et le bout des orteils',
    'Brûlure ou douleur électrique majorée la nuit et perturbant le sommeil',
    'Perte de la sensibilité protectrice : ne ressent ni blessure, ni chaleur, ni pression sous le pied',
    'Faiblesse et fonte musculaires, troubles de l’équilibre et chutes accrues',
    'Hypersensibilité cutanée au toucher (allodynie) au moindre contact avec un drap',
    'Modifications cutanées : sécheresse et crevasses des pieds, perte des poils, ulcères indolores'
  ],
  diagnosis: [
    'Examen de la sensibilité : monofilament 10 g, diapason 128 Hz, sensibilité à la chaleur et aux vibrations',
    'Examen des réflexes (surtout achilléens) et de la force des muscles du pied',
    'Électromyogramme (EMG/NCV) en cas de diagnostic incertain',
    'Recherche de la cause : glycémie, HbA1c, B12, acide méthylmalonique, TSH, fonction rénale, vitamine E',
    'Examen complet des pieds à chaque visite (peau, ongles, déformations, ulcération)'
  ],
  biomarkers: [
    { k: 'HbA1c et glycémie', v: 'Le contrôle du diabète ralentit l’évolution et prévient les complications' },
    { k: 'Vitamine B12 et acide méthylmalonique', v: 'La carence en B12 est une cause totalement curable' },
    { k: 'TSH', v: 'L’hypothyroïdie est une cause curable' },
    { k: 'Créatinine et DFG', v: 'L’urémie cause une neuropathie' },
    { k: 'Vitamine D et vitamine E', v: 'Évaluation d’éventuelles carences nutritionnelles' }
  ],
  modern: [
    'Contrôle de la cause : équilibre du diabète (objectif individualisé 7–8 %), supplémentation en B12 par voie injectable, traitement de la thyroïde',
    'Traitements de la douleur neuropathique : duloxétine, prégabaline, gabapentine — à doses progressives basses chez le sujet âgé',
    'Éviter les tricycliques à forte dose en raison de leurs effets indésirables ; l’amitriptyline à très faible dose le soir peut être utilisée avec prudence',
    'Topiques : lidocaïne 5 % ou capsaïcine pour les fourmillements localisés',
    'Soins des pieds : inspection quotidienne, chaussures confortables adaptées, hydratation et traitement immédiat de toute ulcération',
    'Kinésithérapie, travail de l’équilibre et rééducation sensitive et motrice'
  ],
  traditional: [
    'Acide alpha-lipoïque (ALA) 600 mg/jour — preuves modérées d’amélioration des symptômes de la neuropathie diabétique',
    'Acide gamma-linolénique de l’huile d’onagre — bénéfice limité',
    'Curcuma et gingembre comme antalgiques naturels d’appoint ; prudence avec les anticoagulants',
    'Exercices des pieds, massage doux et marche quotidienne (améliorent la perfusion et l’équilibre)',
    'Éviter l’eau très chaude, les coussins électriques et les compresses chaudes en raison de la perte de sensibilité'
  ],
  prevention: [
    'Contrôle du diabète, des lipides, de la tension, arrêt du tabac et de l’alcool',
    'Alimentation équilibrée apportant suffisamment de vitamine B12 et de nutriments pour prévenir les carences du sujet âgé',
    'Marche quotidienne et chaussures adaptées, éviter les chaussures trop serrées',
    'Examen régulier des pieds, surtout en cas de diabète',
    'Revue des médicaments neurotoxiques'
  ],
  recommendations: [
    'Examinez vos pieds chaque jour avec un miroir ou l’aide d’un proche',
    'Ne marchez pas pieds nus et ne testez l’eau chaude qu’avec le coude',
    'Coupez vos ongles avec précaution et portez des chaussures fermées confortables',
    'Signalez au médecin toute plaie qui ne cicatrise pas, même minime',
    'À l’introduction de la prégabaline ou de la duloxétine, commencez par la dose la plus faible et surveillez vertiges, somnolence et chutes',
    'Ne négligez pas les fourmillements des pieds — ce sont des signaux précoces de complications graves'
  ],
  redFlags: [
    'Ulcère ou plaie du pied qui ne cicatrise pas en quelques jours ou signes d’infection (rougeur, chaleur, pus)',
    'Noircissement d’un orteil ou d’une partie du pied (risque de gangrène et d’amputation)',
    'Faiblesse musculaire d’évolution rapide ou perte de mobilité',
    'Douleur et impotence brutales avec gonflement (thrombose veineuse ou ischémie aiguë)'
  ],
  keywords: ['fourmillements', 'nerfs', 'engourdissement', 'brûlure des pieds', 'neuropathy', 'diabète', 'neuropathie']
}
);
