/* Maladies ostéo-articulaires et musculaires — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'osteoarthritis',
  name: 'Arthrose (gonarthrose, coxarthrose)',
  prevalence: 'Touche plus de 50 % des personnes de plus de 65 ans ; le genou, la hanche et les mains sont les localisations les plus fréquentes',
  overview: 'Maladie dégénérative chronique touchant le cartilage articulaire, le tissu sous-chondral et l’os adjacent, responsable de douleur, de raideur et de perte progressive de la fonction articulaire. La douleur mécanique (majorée par le mouvement et soulagée par le repos) est la caractéristique principale ; le handicap qui en résulte aggrave le risque de chute et isolement.',
  causes: [
    'Vieillissement et usure progressive du cartilage',
    'Obésité (augmente la charge sur le genou et la hanche)',
    'Traumatismes articulaires antérieurs et anomalies de l’alignement articulaire',
    'Contraintes répétées et prédisposition héréditaire (surtout les nodules d’Heberden aux mains)',
    'Faiblesse des muscles péri-articulaires et sédentarité'
  ],
  symptoms: [
    'Douleur articulaire majorée par le mouvement et la mise en charge, soulagée par le repos, plus intense en fin de journée',
    'Raideur matinale brève de moins de 30 minutes ou survenant après le repos',
    'Crépitements et craquements lors de la mobilisation articulaire, avec hypertrophie osseuse (ostéophytes)',
    'Limitation progressive de l’amplitude des mouvements, difficulté à monter les escaliers, à se lever ou à se pencher',
    'Œdème léger lors des poussées aiguës et rougeur discrète',
    'Chez le sujet âgé, la douleur peut être diffuse et atypique, ou survenir au repos aux stades avancés'
  ],
  diagnosis: [
    'Diagnostic essentiellement clinique : douleur mécanique + raideur brève + contexte compatible avec l’âge',
    'Radiographies simples : pincement de l’interligne articulaire, sclérose sous-chondrale, ostéophytes (les anomalies radiologiques peuvent être dissociées des symptômes)',
    'Éliminer les autres causes d’inflammation : goutte, arthrite septique, polyarthrite rhumatoïde (bilan CRP, uricémie, facteur rhumatoïde)',
    'Échographie ou IRM en cas de présentation atypique',
    'Évaluation de la marche, de l’équilibre, de la force musculaire et du risque de chute'
  ],
  biomarkers: [
    { k: 'CRP et VS', v: 'Habituellement normales dans l’arthrose ; leur élévation oriente vers une autre inflammation ou une poussée aiguë' },
    { k: 'Uricémie', v: 'Pour éliminer une goutte, surtout en cas d’arthrite aiguë' },
    { k: 'Facteur rhumatoïde et anti-CCP', v: 'Pour éliminer une polyarthrite rhumatoïde' },
    { k: 'Vitamine D et calcium', v: 'Évaluation de la santé osseuse associée' },
    { k: 'Poids et indice de masse corporelle', v: 'L’obésité est un facteur modifiable très important' }
  ],
  modern: [
    'L’exercice thérapeutique est le traitement non médicamenteux le plus efficace : renforcement des quadriceps, exercices d’amplitude, activités en milieu aquatique',
    'La perte de poids en cas d’obésité soulage nettement la douleur du genou et de la hanche',
    'Antalgiques locaux (gel de diclofénac ou de kétoprofène) avant les antalgiques par voie orale',
    'Paracétamol à doses régulières d’efficacité limitée ; AINS oraux à la durée la plus courte et à la dose minimale (prudence cardio-rénale et digestive)',
    'Infiltrations intra-articulaires de corticoïdes ou d’acide hyaluronique lors des poussées',
    'Prothèse articulaire (genou ou hanche) pour les atteintes avancées sévères, avec rééducation postopératoire',
    'Kinésithérapie et aides à la mobilité (canne, déambulateur) et chaussures adaptées'
  ],
  traditional: [
    'Cataplasmes chauds avant l’exercice et froids lors de l’inflammation aiguë',
    'Curcuma (curcumine), huile d’olive et gingembre — preuves modérées de soulagement de la douleur ; prudence avec les anticoagulants',
    'Acide hyaluronique par voie orale, huile de foie de morue et glucosamine — preuves contradictoires ou limitées',
    'Acupuncture, massage doux et bains chauds dans le cadre d’un programme d’appoint',
    'Tai-chi et yoga doux pour améliorer l’équilibre et la raideur',
    'Éviter l’usage prolongé de plantes diurétiques ou d’antalgiques à base de plantes sans connaître les interactions'
  ],
  prevention: [
    'Maintenir un poids sain et réduire la charge sur les articulations du genou et de la hanche',
    'Activité physique régulière, renforcement et équilibrage musculaires',
    'Éviter les blessures sportives et les contraintes excessives sur l’articulation',
    'Prévention des chutes et suppression des obstacles au domicile',
    'Postures correctes pour s’asseoir, se relever et porter des charges',
    'Chaussures confortables avec un bon maintien'
  ],
  recommendations: [
    'Le mouvement et l’exercice valent mieux qu’un repos prolongé complet — le repos entraîne faiblesse musculaire et dégradation articulaire',
    'Débuter les exercices lentement et éviter les sauts, les rotations brusques et l’agenouillement profond',
    'Une douleur légère après l’exercice est acceptable si elle disparaît en deux heures ; une douleur intense impose de réduire la dose',
    'Perdre au moins 5 % du poids améliore nettement la douleur',
    'Utiliser une canne ou un déambulateur pour limiter les chutes et la mise en charge sur l’articulation',
    'Éviter les AINS au long cours, surtout chez les patients rénaux et cardiaques'
  ],
  redFlags: [
    'Articulation rouge, chaude et gonflée avec fièvre (suspicion d’arthrite septique — urgence)',
    'Douleur intense après une chute avec impossibilité de bouger le membre ou de s’appuyer dessus (fracture probable)',
    'Perte de poids inexpliquée et douleur nocturne réveillant le patient (éliminer une tumeur ou une infection)',
    'Déformation brutale de l’articulation avec impotence'
  ],
  keywords: ['arthrose', 'articulations', 'genou', 'hanche', 'osteoarthritis', 'douleur articulaire', 'gonarthrose', 'coxarthrose']
},
{
  id: 'rheumatoid',
  name: 'Polyarthrite rhumatoïde',
  prevalence: 'Touche 1–2 % des sujets âgés, avec une prédominance féminine de trois pour un ; elle peut débuter pour la première fois au grand âge',
  overview: 'Maladie auto-immune chronique qui attaque la synoviale et provoque une inflammation symétrique des petites articulations, surtout des mains et des poignets. Chez le sujet âgé, le début peut être aigu et sévère, différent de celui du sujet jeune ; un traitement précoce prévient les déformations et le handicap.',
  causes: [
    'Facteurs auto-immuns et génétiques (HLA-DR4)',
    'Tabagisme, pollution de l’air et expositions environnementales',
    'Déséquilibres hormonaux et modifications de l’immunité avec l’âge',
    'Inflammation chronique de la membrane synoviale touchant articulations, tendons et os (parfois aussi cœur et poumons)'
  ],
  symptoms: [
    'Douleur, gonflement et raideur des petites articulations (mains, poignets, pieds) de façon symétrique',
    'Raideur matinale durant plus d’une heure et s’améliorant avec le mouvement',
    'Chez le sujet âgé, les grosses articulations (épaule, hanche) peuvent être atteintes d’emblée, de façon sévère',
    'Fatigue générale, perte de poids, fièvre modérée, dépression',
    'Évolution vers des déformations et des déviations digitales en l’absence de traitement',
    'Nodules sous-cutanés (nodules rhumatoïdes) aux points de pression'
  ],
  diagnosis: [
    'Évaluation clinique : atteinte inflammatoire symétrique d’au moins 3 articulations avec raideur matinale',
    'Facteur rhumatoïde (FR) et anti-CCP (les anti-CCP sont plus spécifiques)',
    'CRP et VS pour suivre l’activité inflammatoire',
    'Radiographies des mains et des pieds et échographie pour la détection précoce de la synovite',
    'Bilan complet : fonctions hépatique et rénale, numération sanguine, vaccinations avant traitement, dépistage de l’ostéoporose associée'
  ],
  biomarkers: [
    { k: 'Anti-CCP', v: 'Très spécifiques de la maladie et utiles au diagnostic précoce' },
    { k: 'Facteur rhumatoïde (FR)', v: 'Sensibilité élevée mais peut être élevé dans d’autres maladies' },
    { k: 'CRP et VS', v: 'Suivi de l’activité de la maladie et de la réponse au traitement' },
    { k: 'Numération sanguine (anémie inflammatoire)', v: 'Anémie chronique fréquente avec thrombocytose' },
    { k: 'Fonctions hépatique et rénale', v: 'Indispensables pour la surveillance du méthotrexate et des biothérapies' }
  ],
  modern: [
    'Le méthotrexate est le traitement de fond de référence (DMARD de première intention), associé à l’acide folique',
    'Autres DMARD : léflunomide, sulfasalazine, hydroxychloroquine (avec surveillance ophtalmologique)',
    'Biothérapies (anti-TNF et autres) et traitements ciblés dans les formes modérées à sévères',
    'Corticoïdes à la dose minimale et pour la durée la plus courte, en traitement relais — pas d’usage prolongé chez le sujet âgé',
    'Antalgiques et AINS avec prudence et évaluation rénale, cardiaque et digestive',
    'Kinésithérapie, ergothérapie, orthèses de protection, adaptation du domicile et prévention des chutes'
  ],
  traditional: [
    'Oméga-3 à doses modérées pouvant réduire la raideur et soutenir la fonction articulaire ; prudence avec les anticoagulants',
    'Curcuma et gingembre dans l’alimentation (compléments avec prudence en cas de traitements immunosuppresseurs et d’atteinte hépatique)',
    'Exercices d’amplitude en milieu aquatique, bains chauds et étirements doux',
    'Repos lors des poussées aiguës et alimentation riche en protéines, calcium et vitamine D',
    'Prudence : les « immunostimulants à base de plantes » inconnus peuvent provoquer une toxicité hépatique ou aggraver l’inflammation'
  ],
  prevention: [
    'Aucune prévention certaine ; l’arrêt du tabac réduit le risque et améliore l’évolution',
    'Le diagnostic précoce et le traitement immédiat (dans les 3 mois du début) préviennent les déformations',
    'Prévention de l’ostéoporose associée par vitamine D, calcium et exercice',
    'Surveillance régulière du cœur, des poumons et des yeux selon les traitements utilisés'
  ],
  recommendations: [
    'Observer régulièrement les traitements de fond même pendant les périodes d’amélioration — les arrêter expose à une rechute et à des déformations',
    'Recevoir les vaccins contre la grippe et le pneumocoque avant de débuter un traitement immunosuppresseur (et éviter les vaccins vivants)',
    'Faire un examen ophtalmologique annuel sous hydroxychloroquine (risque de rétinopathie)',
    'En faire une habitude : exercices doux quotidiens pour la mobilité et la force de préhension',
    'Utiliser des aides (gros manches, ouvre-boîtes) pour réduire la douleur et préserver l’autonomie',
    'Signaler au médecin tout signe d’infection (fièvre, toux), car les traitements immunosuppresseurs affaiblissent les défenses'
  ],
  redFlags: [
    'Articulation unique très inflammatoire avec fièvre élevée (suspicion d’arthrite infectieuse)',
    'Dyspnée brutale ou douleur thoracique (atteinte pulmonaire ou cardiaque rhumatoïde, ou thrombose)',
    'Fièvre élevée avec toux et dyspnée pendant un traitement immunosuppresseur',
    'Perte de poids importante, sueurs nocturnes et douleur osseuse persistante'
  ],
  keywords: ['polyarthrite rhumatoïde', 'rhumatoïde', 'auto-immun', 'articulations', 'rheumatoid', 'Anti-CCP', 'PR']
},
{
  id: 'sarcopenia',
  name: 'Sarcopénie (perte de masse musculaire)',
  prevalence: 'Touche environ 10 % des plus de 60 ans et 30 % des plus de 80 ans ; plus fréquente en institution',
  overview: 'Perte progressive liée à l’âge de la masse, de la force et de la fonction musculaires, aggravée par la sédentarité, la dénutrition et les maladies chroniques. Elle n’est pas une fatalité du vieillissement : elle peut être prévenue et traitée par l’exercice et les protéines, et elle est fortement associée aux chutes, à la fragilité et à la mortalité.',
  causes: [
    'Vieillissement et déséquilibre du métabolisme protéique musculaire',
    'Sédentarité et alitement prolongé (rester au fauteuil ou au lit)',
    'Dénutrition et carence en protéines et en vitamine D',
    'Inflammation chronique liée aux maladies cardiaques, rénales, au diabète et au cancer',
    'Troubles hormonaux (baisse de la testostérone, des œstrogènes et de l’hormone de croissance)',
    'Médicaments tels que les corticoïdes au long cours'
  ],
  symptoms: [
    'Faiblesse de la poigne, difficulté à ouvrir bocaux et couvercles',
    'Difficulté à se lever du fauteuil, à monter les escaliers et à marcher de longues distances',
    'Perte de poids involontaire avec marche ralentie et pas hésitants',
    'Diminution de la masse musculaire des bras et des jambes (maigreur avec pli cutané relâché)',
    'Augmentation des chutes, fatigue rapide et perte d’autonomie',
    'La prise de poids peut masquer l’infiltration graisseuse des muscles (sarcopénie obèse)'
  ],
  diagnosis: [
    'Force de préhension au dynamomètre : < 27 kg chez l’homme et < 16 kg chez la femme (selon EWGSOP2)',
    'Test de vitesse de marche sur 4 mètres : < 0,8 m/s, ou test lever-assis 5 fois (> 15 secondes)',
    'Mesure de la masse musculaire par DEXA ou impédancemétrie (BIA)',
    'Évaluation de la fonction motrice et batterie de performance physique (SPPB)',
    'Évaluation nutritionnelle (IMC, albumine, vitamine D, apport protéique)'
  ],
  biomarkers: [
    { k: 'Vitamine D (25-OH)', v: 'La carence est associée à la faiblesse musculaire et aux chutes' },
    { k: 'Albumine', v: 'Marqueur de l’état nutritionnel et de l’inflammation chronique' },
    { k: 'Hémoglobine et ferritine', v: 'L’anémie aggrave la fatigue et la perte de capacité fonctionnelle' },
    { k: 'Créatinine (estimation de la masse musculaire)', v: 'Indicateur approximatif de la masse musculaire et de la fonction rénale réelle' },
    { k: 'TSH et HbA1c', v: 'Éliminer des causes curables de fragilité' },
    { k: 'CRP', v: 'L’inflammation chronique accélère le catabolisme musculaire' }
  ],
  modern: [
    'Exercices de résistance (charges légères, bandes élastiques, exercices sur chaise) 2 à 3 fois par semaine — le traitement le plus efficace',
    'Exercices d’équilibre et de marche intégrés à un programme combiné',
    'Protéines 1,0–1,2 g/kg/jour (jusqu’à 1,2–1,5 en cas de maladie aiguë), réparties sur les repas avec 2,5–3 g de leucine par repas',
    'Vitamine D 800–1000 UI et supplémentation nutritionnelle hyperprotéinée (type Ensure/Resource) en cas de perte d’appétit',
    'Traitement des causes curables : thyroïde, anémie, diabète, médicaments (arrêt des corticoïdes si possible)',
    'Aucun médicament n’est approuvé spécifiquement pour la sarcopénie ; quelques études sur la testostérone chez certains hommes sélectionnés, uniquement sous supervision spécialisée'
  ],
  traditional: [
    'Alimentation riche en protéines de qualité : œufs, lait et yaourt, poulet et poisson, légumineuses et lentilles',
    'L’acide aminé leucine (présent dans les produits laitiers et les œufs) pour stimuler la synthèse musculaire',
    'Compléments alimentaires et plantes telles que le thé vert : insuffisants sans exercice de résistance',
    'Activité sociale et loisirs pour stimuler l’appétit et le mouvement',
    'Éviter les régimes restrictifs et les pertes de poids rapides et involontaires'
  ],
  prevention: [
    'Pratiquer des exercices de résistance et d’endurance tout au long de la vie',
    'Consommer suffisamment de protéines à chaque repas et prendre des repas réguliers',
    'Traiter les maladies chroniques et les inflammation et équilibrer le diabète',
    'Apports suffisants en vitamine D et en calcium',
    'Lutter contre la sédentarité : réduire les longues périodes assises et augmenter la marche quotidienne'
  ],
  recommendations: [
    'Mettre des protéines au petit-déjeuner (un œuf et du lait) — la plupart des sujets âgés les négligent le matin',
    'Exercices sur chaise et levers-assis 10 fois, plusieurs fois par jour',
    'Le poids seul ne suffit pas à l’évaluation — force de préhension et vitesse de marche sont deux indicateurs décisifs',
    'En cas de perte de poids involontaire de plus de 5 % en 6 mois, réaliser une évaluation nutritionnelle et médicale',
    'Éviter l’alitement prolongé pour quelque raison que ce soit ; se lever et bouger tôt, même pendant la maladie',
    'Consulter un diététicien ou un kinésithérapeute pour établir un programme personnalisé'
  ],
  redFlags: [
    'Perte de poids involontaire importante avec dysphagie ou faiblesse s’aggravant rapidement (éliminer une tumeur ou un trouble neurologique)',
    'Chute récente avec impossibilité de se relever',
    'Faiblesse musculaire sévère d’apparition récente en quelques semaines (myopathie — évaluation nécessaire)',
    'Douleurs musculaires diffuses intenses avec urines foncées (suspicion de rhabdomyolyse — urgence)'
  ],
  keywords: ['sarcopénie', 'muscles', 'fragilité', 'faiblesse', 'sarcopenia', 'force de préhension', 'protéines']
},
{
  id: 'falls',
  name: 'Chutes et troubles de l’équilibre',
  prevalence: 'Un tiers des plus de 65 ans chutent au moins une fois par an, et la moitié rechutent',
  overview: 'La chute est un syndrome gériatrique multifactoriel et non un accident isolé : elle est la première cause de fractures, de traumatismes crâniens, d’hospitalisation, de perte d’autonomie et de décès. L’évaluation des chutes a un excellent rapport coût-efficacité car elles sont largement évitables.',
  causes: [
    'Faiblesse musculaire, sarcopénie et troubles de la marche et de l’équilibre',
    'Médicaments : sédatifs, hypnotiques, neuroleptiques, antidépresseurs, antihypertenseurs et hypotension orthostatique',
    'Baisse de la vue et de l’audition, neuropathie périphérique et vertiges',
    'Hypotension orthostatique, déshydratation, troubles du rythme et diabète',
    'Dangers environnementaux : tapis non fixés, éclairage faible, salle de bain sans barres d’appui, sol mouillé, chaussures inadaptées',
    'Peur de tomber et sédentarité après une chute antérieure, et facteurs cognitifs'
  ],
  symptoms: [
    'Chutes involontaires ou « glissades » répétées, surtout lors d’une rotation ou d’un lever brusque',
    'Vertiges ou tête qui tourne au passage de la position assise ou allongée à la position debout',
    'Démarche ataxique, pas courts et traînants, insécurité sans aide',
    'Fatigue rapide, raideur articulaire et faiblesse musculaire',
    'Ecchymoses inexpliquées ou éraflures évoquant des chutes non signalées par le patient'
  ],
  diagnosis: [
    'Évaluer toute personne ayant chuté une fois dans l’année : causes + risque de récidive + examen médical complet',
    'Tests d’équilibre : appui unipodal, Tinetti, SPPB, test lever-assis',
    'Mesure de la pression artérielle en décubitus, puis assis, puis debout (dépistage de l’hypotension orthostatique)',
    'Examen de la vision, de l’audition, des pieds, de la sensibilité distale et de la force musculaire',
    'Révision complète des médicaments, surtout ceux agissant sur le système nerveux et le cœur',
    'ECG en cas de palpitations ou de syncope et évaluation des risques environnementaux'
  ],
  biomarkers: [
    { k: 'Hémoglobine et glycémie', v: 'L’anémie et l’hypoglycémie sont des causes fréquentes de chute' },
    { k: 'Sodium et potassium', v: 'Troubles électrolytiques et vertiges' },
    { k: 'Vitamine D et calcium', v: 'Leur carence affaiblit les muscles et augmente les chutes' },
    { k: 'Créatinine et DFG (eGFR)', v: 'L’accumulation des médicaments en cas d’insuffisance rénale provoque vertiges et somnolence' },
    { k: 'TSH', v: 'Les troubles thyroïdiens affectent l’équilibre et le cœur' },
    { k: 'B12', v: 'Sa carence provoque une neuropathie et une démarche instable' }
  ],
  modern: [
    'Programme d’exercices équilibré : équilibre, force et souplesse (tai-chi, Otago, exercices à domicile) 3 fois par semaine',
    'Arrêt ou réduction des médicaments induisant des chutes via une révision systématique (Beers/STOPP)',
    'Traitement de l’hypotension orthostatique : tête surélevée, apports liquidiens suffisants, bas de contention et adaptation des médicaments',
    'Correction de la vision (chirurgie de la cataracte) et de l’audition, avec aides visuelles et auditives adaptées',
    'Adaptation du domicile : bon éclairage surtout la nuit, barres d’appui dans la salle de bain, suppression des obstacles, poignées de maintien',
    'Supplémentation en vitamine D en cas de carence, chaussures confortables antidérapantes et aides à la marche',
    'Évaluation de l’ostéoporose et prévention médicamenteuse des fractures en cas de risque élevé'
  ],
  traditional: [
    'Tai-chi, yoga doux et danse légère — amélioration de l’équilibre et de la confiance dans le mouvement',
    'Exercices des pieds et appui unipodal avec appui quotidien',
    'Alimentation riche en protéines, calcium et vitamine D',
    'Suppression des dangers domestiques et dégagement des circuits de marche (aménagement de l’environnement — le plus efficace)',
    'Éviter les plantes sédatives et soporifiques qui provoquent somnolence diurne et vertiges'
  ],
  prevention: [
    'Dépistage annuel du risque de chute chez toute personne de plus de 65 ans',
    'Exercices réguliers d’équilibre et de renforcement',
    'Révision des médicaments et réduction des sédatifs et hypnotiques au minimum',
    'Examen annuel de la vue, de l’audition et des pieds',
    'Sécurisation du domicile (veilleuse, barres d’appui, salle de bain sûre, sols non glissants)',
    'Traitement de l’ostéoporose et prévention des fractures chez ceux qui ont chuté'
  ],
  recommendations: [
    'Se lever du lit par étapes : rester allongé une minute, s’asseoir une minute, puis se lever en se tenant à un support fixe',
    'Ne pas utiliser de somnifères ni de sédatifs pour dormir — ce sont les principales causes de chute',
    'Porter des chaussures fermées à semelle antidérapante et ne pas marcher en chaussettes sur le carrelage',
    'Retirer les petits tapis et les câbles du parcours de marche et ajouter des veilleuses dans le couloir et la salle de bain',
    'Installer des barres d’appui dans la salle de bain près des toilettes et de la douche',
    'Après toute chute avec choc à la tête, douleur articulaire ou impossibilité de se relever, consulter immédiatement les urgences'
  ],
  redFlags: [
    'Chute avec traumatisme crânien, perte de connaissance, vomissements ou confusion — urgence immédiate',
    'Impossibilité de se lever ou de bouger la hanche/la jambe avec douleur intense (fracture du col fémoral probable)',
    'Nouvelles chutes répétées avec palpitations, syncope ou signes neurologiques',
    'Douleur dorsale aiguë après une chute (fracture vertébrale)'
  ],
  keywords: ['chute', 'équilibre', 'vertige', 'fracture', 'falls', 'hypotension', 'marche', 'glissade']
},
{
  id: 'low-back-pain',
  name: 'Lombalgie chronique',
  prevalence: 'Plainte musculo-squelettique la plus fréquente chez le sujet âgé ; touche 30 à 50 % d’entre eux',
  overview: 'Douleur lombaire persistant trois mois ou plus, dont les causes les plus fréquentes sont la dégénérescence discale et vertébrale, l’arthrose facettaire, le rétrécissement du canal rachidien et la faiblesse des muscles du tronc. Chez le sujet âgé, il faut toujours éliminer fractures, tassements vertébraux et causes graves avant de retenir une « lombalgie mécanique ».',
  causes: [
    'Dégénérescence vertébrale, rétrécissement du canal rachidien et hernie discale',
    'Ostéoporose et fractures vertébrales par tassement',
    'Contracture musculaire chronique, faiblesse des abdominaux et des dorsaux et sédentarité',
    'Obésité, mauvaises postures et mouvements inadaptés',
    'Autres causes : spondylodiscite, métastases, infection vertébrale, anévrisme de l’aorte (à éliminer devant des signes d’alerte)'
  ],
  symptoms: [
    'Douleur lombaire irradiant parfois vers la fesse, la cuisse ou la jambe',
    'Claudication neurogène : douleur et fourmillements des jambes à la marche, améliorés par la position assise ou l’antéflexion (sténose du canal)',
    'Raideur matinale et raideur après une station assise prolongée',
    'Douleur majorée par la flexion, le port de charges et la station debout prolongée',
    'Faiblesse de la dorsiflexion du pied ou engourdissement persistant (compression radiculaire)',
    'Douleur nocturne persistante avec perte de poids ou fièvre (signes d’alerte graves)'
  ],
  diagnosis: [
    'Interrogatoire et examen clinique d’abord : examen neurologique (force, sensibilité, réflexes, signe de Lasègue)',
    'Les signes d’alerte imposent une imagerie urgente : douleur nocturne permanente, perte de poids, fièvre, antécédent de cancer, déficit moteur sévère, incontinence ou rétention urinaire',
    'Radiographies simples et IRM en présence de signes d’alerte ou avant toute chirurgie (les anomalies sont fréquentes avec l’âge)',
    'Évaluation de l’ostéoporose en cas de fracture vertébrale suspectée',
    'Évaluation du retentissement psychologique et de la dépression (douleur chronique et dépression vont de pair)'
  ],
  biomarkers: [
    { k: 'CRP et VS', v: 'Élevées en cas d’infection, de spondylodiscite ou de tumeur' },
    { k: 'Vitamine D et calcium', v: 'Évaluation de l’ostéoporose et des fractures vertébrales' },
    { k: 'Hémoglobine et ferritine', v: 'Éliminer une anémie et une inflammation' },
    { k: 'Créatinine et PSA chez l’homme', v: 'Éliminer des causes métastatiques en présence de signes d’alerte' },
    { k: 'Ionogramme et bilan hépatique', v: 'Évaluation complète avant traitement' }
  ],
  modern: [
    'Le mouvement et l’exercice thérapeutique d’abord : renforcement des muscles du tronc et du dos, étirements et marche',
    'Kinésithérapie, rééducation et programme d’entraînement progressif',
    'Paracétamol sur de courtes durées ; AINS à la durée la plus courte en l’absence de contre-indications',
    'Traitements de la douleur neuropathique (duloxétine, prégabaline) en cas de douleur neurogène',
    'Infiltrations épidurales de corticoïdes lors d’une claudication neurogène aiguë limitée',
    'Décompression chirurgicale ou arthrodèse dans certaines situations (compression sévère, instabilité, échec du traitement conservateur)',
    'Psychothérapie cognitivo-comportementale pour la douleur chronique et gestion du stress'
  ],
  traditional: [
    'Cataplasmes chauds, bains chauds et massage doux pour soulager les contractures',
    'Exercices dorsaux à domicile (chat-chameau, étirement genoux poitrine, pont pelvien)',
    'Acupuncture et thérapie manuelle (ostéopathie/chiropraxie) avec prudence en cas de fragilité osseuse',
    'Huile de camphre et piment rouge en application locale comme antalgique léger',
    'L’hijama (ventouses) peut être utile en adjuvant de la douleur chronique, par des praticiens agréés (à éviter sous anticoagulants)',
    'Maintenir un poids sain, dormir sur un matelas adapté avec un coussin entre les genoux'
  ],
  prevention: [
    'Renforcement des muscles du tronc et du dos et exercices aérobies réguliers',
    'Postures correctes pour s’asseoir et porter (plier les genoux, pas le dos)',
    'Prévention et traitement précoce de l’ostéoporose',
    'Perte de poids en cas d’obésité et éviter la station assise prolongée',
    'Arrêt du tabac et sommeil suffisant'
  ],
  recommendations: [
    'Le repos complet prolongé nuit plus qu’il ne sert — poursuivre une activité modérée dans les limites de la douleur',
    'En cas de station assise prolongée, se lever toutes les 30 à 40 minutes et bouger un peu',
    'Porter les objets près du corps et plier les genoux plutôt que de se pencher',
    'Utiliser un repose-pieds et un fauteuil avec un bon soutien lombaire',
    'Ne pas demander d’IRM précoce sans signe d’alerte — les anomalies sont fréquentes avec l’âge et peuvent ne pas expliquer la douleur',
    'Signaler au médecin tout signe d’alerte dès son apparition'
  ],
  redFlags: [
    'Incontinence ou rétention urinaire, anesthésie en selle avec faiblesse des membres inférieurs (syndrome de la queue de cheval — urgence chirurgicale)',
    'Faiblesse musculaire des jambes s’aggravant rapidement',
    'Douleur nocturne persistante avec fièvre, perte de poids ou sueurs nocturnes (infection ou tumeur)',
    'Douleur brutale, intense et pulsatile de l’abdomen ou du dos avec pâleur ou malaise (suspicion d’anévrisme aortique)'
  ],
  keywords: ['dos', 'lombalgie', 'douleur', 'disque', 'sciatique', 'back pain', 'hernie discale', 'lumbago']
}
);
