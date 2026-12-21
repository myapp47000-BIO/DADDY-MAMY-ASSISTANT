/* Syndromes gériatriques et soins généraux — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'pressure-ulcers',
  name: 'Escarres (ulcères de pression)',
  prevalence: 'Touchent environ 10–20 % des sujets âgés alités ou à mobilité réduite, surtout à l’hôpital et en institution',
  overview: 'Lésion localisée de la peau et des tissus sous-cutanés due à une pression continue ou à des frottements sur les zones osseuses saillantes (sacrum, talons, hanche, épaule, coudes). Largement évitables, elles sont douloureuses et coûteuses et peuvent provoquer infection, sepsis et décès.',
  causes: [
    'Pression continue, frottements et cisaillement (tirer le patient sur le drap)',
    'Immobilité, paralysie ou alitement prolongé',
    'Dénutrition, déshydratation et perte de poids',
    'Incontinence urinaire et fécale et humidité permanente',
    'Démence, confusion et perte de la sensibilité à la pression (neuropathie)',
    'Maladies cardiaques et artérielles, diabète, anémie et tabagisme'
  ],
  symptoms: [
    'Rougeur localisée de la peau qui ne blanchit pas à la pression (stade 1)',
    'Desquamation, phlyctènes ou érosion cutanée (stade 2)',
    'Ulcère profond atteignant le muscle (stade 3) ou l’os (stade 4)',
    'Douleur locale (pouvant manquer en cas de perte de sensibilité), mauvaise odeur et écoulement',
    'Signes d’infection : rougeur extensive, chaleur, pus, fièvre',
    'Localisations fréquentes : sacrum, talons, hanche, épaule, tête, coudes'
  ],
  diagnosis: [
    'Examen complet de la peau quotidien de la tête aux pieds, surtout les zones saillantes et à chaque changement de position',
    'Classification du stade (stades 1–4 et escarres non classables) et mesure des dimensions de l’ulcère',
    'Évaluation du risque d’escarre par l’échelle de Braden à l’admission',
    'Évaluation nutritionnelle (albumine, poids, MNA), évaluation de la douleur et de la cicatrisation',
    'Éliminer une ostéite et une cellulite en cas d’ulcère profond'
  ],
  biomarkers: [
    { k: 'Albumine et protides', v: 'Leur baisse gêne la cicatrisation et impose un soutien nutritionnel' },
    { k: 'Hémoglobine', v: 'L’anémie retarde la cicatrisation des plaies' },
    { k: 'CRP et numération', v: 'Surveillance de l’infection' },
    { k: 'Glycémie et HbA1c', v: 'Le diabète affaiblit l’immunité et la cicatrisation' },
    { k: 'Vitamine C et zinc', v: 'Indispensables à la synthèse du collagène et à la cicatrisation' }
  ],
  modern: [
    'La prévention est le traitement : retourner le patient toutes les 2 heures (toutes les 2–4 heures la nuit) sur un matelas à air ou en gel',
    'Matelas et supports de répartition des pressions, coussins de décharge entre les genoux et sous les talons',
    'Soins de la peau : nettoyage doux, hydratation, protection contre l’humidité et crèmes barrières',
    'Traitement de l’escarre : nettoyage au sérum physiologique, détersion des tissus nécrosés et pansements modernes (hydrocolloïdes, alginates, mousses, acide hyaluronique)',
    'Pression négative locale (NPWT) pour les ulcères profonds, antibiotiques uniquement pour les infections confirmées',
    'Soutien nutritionnel : protéines 1,2–1,5 g/kg, calories suffisantes, suppléments de vitamine C et de zinc',
    'Traitement de la douleur et évaluation d’un avis chirurgical (orthopédique ou plastique) pour les ulcères profonds'
  ],
  traditional: [
    'Miel médical stérile (manuka), iode casedexomère, calendula et matériaux modernes à la place des recettes populaires caustiques',
    'Gingembre et curcuma (par voie orale dans l’alimentation) : propriétés anti-inflammatoires d’appoint',
    'Lavage doux à l’eau tiède et au savon doux, puis séchage soigneux de la peau sans frotter',
    'Huile d’olive ou beurre de cacao pour prévenir les crevasses sur les zones à risque',
    'Prudence : ne pas appliquer d’ail, de pâtes caustiques ou de substances non stériles sur les plaies, surtout en cas de diabète ; ils peuvent provoquer brûlures et infections'
  ],
  prevention: [
    'Évaluer le risque d’escarre chez tout patient alité ou à mobilité réduite',
    'Retournements réguliers et surfaces de réduction des pressions',
    'Examen quotidien de la peau, en particulier du sacrum et des talons',
    'Bonne alimentation et hydratation adaptée',
    'Prévenir frottements, cisaillement, humidité et incontinence urinaire et fécale',
    'Sensibiliser les aidants et la famille aux premiers signes d’escarre'
  ],
  recommendations: [
    'Examiner la peau chaque jour, avec un miroir ou l’aide d’une personne — le premier signe est une rougeur qui ne blanchit pas à la pression',
    'Ne pas masser les zones de rougeur persistante, surtout sur les saillies osseuses',
    'Changer la position du patient toutes les 2 heures le jour et toutes les 3–4 heures la nuit, sur un matelas adapté',
    'Utiliser des coussins spéciaux sous les talons pour les décoller du lit',
    'Garder la zone propre et sèche et éviter les couches mouillées trop longtemps',
    'Toute escarre qui apparaît, s’agrandit ou suppure nécessite une évaluation médicale immédiate'
  ],
  redFlags: [
    'Ulcère profond avec os ou tendon visible ou odeur très fétide (avis chirurgical urgent)',
    'Rougeur extensive, chaleur et fièvre avec frissons (infection systémique/sepsis)',
    'Escarre noire indurée (tissu nécrosé), surtout chez un diabétique (peut nécessiter une prise en charge urgente)',
    'Douleur intense brutale avec changement de couleur de la zone vers le bleu/noir'
  ],
  keywords: ['escarre', 'ulcère de pression', 'peau', 'alité', 'bedsores', 'pressure ulcer', 'plaie', 'décubitus']
},
{
  id: 'shingles',
  name: 'Zona (herpès zoster)',
  prevalence: 'Augmente régulièrement après 50 ans ; touche 1 personne sur 3 au cours de la vie, avec un risque maximal chez le sujet âgé',
  overview: 'Réactivation du virus varicelle-zona (responsable de la varicelle) latent dans les ganglions nerveux, favorisée par le déclin immunitaire lié à l’âge. Il se manifeste par une éruption vésiculeuse très douloureuse sur le territoire d’un seul nerf cutané ; la complication la plus redoutée est la douleur post-zostérienne, qui peut durer des mois et provoquer dépression et insomnie.',
  causes: [
    'Réactivation du virus varicelle-zona latent des années après l’infection initiale',
    'Déclin immunitaire lié à l’âge (immunosénescence)',
    'Maladies chroniques : diabète, insuffisance rénale, BPCO',
    'Immunodépression, médicaments immunosuppresseurs et cancers',
    'Stress intense et pressions psychologiques'
  ],
  symptoms: [
    'Phase prodromique : douleur à type de brûlure, de pulsation ou de fourmillement dans une zone cutanée (souvent thorax, abdomen ou visage) 2–3 jours avant l’éruption',
    'Éruption vésiculeuse rouge localisée d’un seul côté, ne franchissant pas la ligne médiane',
    'Prurit, puis dessèchement et desquamation des vésicules en 7–10 jours',
    'Douleur intense à type de brûlure pouvant entraîner troubles du sommeil et dépression',
    'Complications : douleur post-zostérienne, atteinte ophtalmologique en cas d’éruption faciale, surinfection bactérienne cutanée',
    'Toute atteinte de l’œil, du nez, de l’oreille ou de la bouche impose une prise en charge urgente'
  ],
  diagnosis: [
    'Diagnostic généralement clinique (distribution cutanée unilatérale caractéristique)',
    'PCR sur les vésicules dans les formes atypiques ou immunodéprimées',
    'Examen ophtalmologique urgent en cas d’atteinte faciale (V1) — risque de kératite et d’uvéite',
    'Évaluation de la douleur, du retentissement fonctionnel et de la qualité de vie',
    'Évaluation immunitaire dans les formes sévères, disséminées ou récidivantes'
  ],
  biomarkers: [
    { k: 'PCR virale (VZV)', v: 'Confirmation du diagnostic dans les formes atypiques' },
    { k: 'Glycémie et HbA1c', v: 'Le diabète est un facteur de risque et d’aggravation de la douleur neuropathique' },
    { k: 'Numération et bilan immunitaire', v: 'Dans les formes disséminées ou récidivantes' },
    { k: 'Vitamine D', v: 'Sa carence pourrait affaiblir l’immunité et influencer la douleur' }
  ],
  modern: [
    'Antiviraux (aciclovir, valaciclovir, famciclovir) dans les 72 heures suivant le début de l’éruption — réduisent la durée et les complications',
    'Antalgiques neuropathiques : gabapentine/prégabaline, duloxétine, amitriptyline à faible dose (avec prudence chez le sujet âgé)',
    'Antalgiques locaux : crème à la lidocaïne, capsaïcine ou patch de capsaïcine à 8 %',
    'Soins de l’éruption : séchage propre, compresses froides, éviter d’ouvrir les vésicules et le frottement des vêtements',
    'Antibiotiques en cas de surinfection des lésions',
    'Vaccin contre le zona (Shingrix, deux doses) après 50 ans, même chez ceux qui ont reçu l’ancien vaccin — réduit les cas et la douleur post-zostérienne'
  ],
  traditional: [
    'Compresses froides ou farine/flocons d’avoine trempés pour apaiser prurit et douleur',
    'Gel d’aloe vera en application locale pour calmer la peau (à distance des yeux)',
    'Infusion de gingembre ou de curcuma, ou polyphénols et agrumes dans l’alimentation pour soutenir l’immunité',
    'Repos, sommeil suffisant et bonne alimentation pour accélérer la guérison',
    'Prudence : appliquer de l’ail cru, du vinaigre ou des pâtes caustiques sur les vésicules peut brûler la peau ; rien ne doit être appliqué près des yeux',
    'Prudence : le millepertuis peut interagir avec d’autres médicaments et réduire l’efficacité des antiviraux'
  ],
  prevention: [
    'Vaccin Shingrix (deux doses) chez les plus de 50 ans — la prévention la plus efficace',
    'Renforcer l’immunité par l’alimentation, le sommeil et l’activité physique',
    'Équilibrer le diabète et les maladies chroniques',
    'Éviter le contact direct avec les vésicules actives chez les personnes n’ayant jamais eu la varicelle, les femmes enceintes et les immunodéprimés',
    'Examen ophtalmologique urgent en cas d’atteinte faciale'
  ],
  recommendations: [
    'Commencer l’antiviral dans les 72 heures, le plus tôt possible — plus le traitement est précoce, moins la douleur chronique est importante',
    'Ne pas toucher les vésicules ni essayer de les arracher, et ne pas partager serviettes et vêtements pendant l’éruption',
    'Toute éruption du front ou autour de l’œil ou du nez = urgence ophtalmologique immédiate',
    'La douleur post-zostérienne nécessite un plan thérapeutique progressif (traitements neuropathiques, crèmes, infiltrations) et ne doit pas être supportée en silence — en parler à son médecin',
    'Ne pas négliger le retentissement psychologique — la douleur chronique provoque une dépression qui mérite un soutien',
    'Éviter le rasage ou le maquillage sur l’éruption et la zone enflammée jusqu’à la guérison'
  ],
  redFlags: [
    'Éruption du nez, du front ou autour de l’œil, ou baisse de la vision (risque de kératite et d’uvéite — urgence ophtalmologique)',
    'Extension des vésicules aux deux côtés ou à plusieurs territoires (infection disséminée — surtout chez l’immunodéprimé)',
    'Fièvre élevée avec frissons, suppuration importante et rougeur extensive (surinfection bactérienne)',
    'Céphalée intense, confusion ou faiblesse des mouvements du visage (atteinte neurologique)'
  ],
  keywords: ['zona', 'herpès', 'zoster', 'éruption', 'douleur neuropathique', 'shingles', 'vaccin', 'vésicules']
},
{
  id: 'anemia',
  name: 'Anémie du sujet âgé',
  prevalence: 'Touche 10–25 % des plus de 65 ans ; plus fréquente à l’hôpital et en institution',
  overview: 'Diminution de l’hémoglobine ou des globules rouges en dessous de la normale ; ce n’est pas une modification normale du vieillissement. Les causes sont multiples : carence en fer (il faut toujours éliminer un saignement et un cancer colique), carence en B12 et en folates, maladies chroniques, maladie rénale et hémopathies. Elle provoque fatigue, dyspnée et vertiges, aggrave l’insuffisance cardiaque et la démence et accélère les chutes.',
  causes: [
    'Saignement digestif chronique (ulcère, tumeur colique, antalgiques) — impose toujours une exploration',
    'Carence alimentaire en fer, malabsorption et carence en B12 et en folates',
    'Anémie des maladies chroniques (inflammation, insuffisance rénale, cancers)',
    'Médicaments : AINS, aspirine, anticoagulants',
    'Maladies de la moelle osseuse (syndromes myélodysplasiques MDS) et dénutrition',
    'Pertes sanguines répétées par hémorroïdes ou règles (chez les femmes non ménopausées)'
  ],
  symptoms: [
    'Fatigue, épuisement rapide et dyspnée à l’effort, palpitations',
    'Pâleur cutanée et des muqueuses, vertiges et acouphènes',
    'Chez le sujet âgé, elle peut se révéler par un malaise, une torpeur, un déclin cognitif et une chute',
    'Aggravation de l’angine de poitrine ou de l’insuffisance cardiaque chez les patients qui en souffrent',
    'Symptômes liés à la cause : selles noires (saignement digestif), fourmillements (carence en B12), langue rouge fissurée',
    'Signes d’alerte : sang dans les selles, perte de poids, sueurs nocturnes, hépatomégalie ou splénomégalie'
  ],
  diagnosis: [
    'Numération formule sanguine (NFS) avec indices corpusculaires (VGM, TCMH) et réticulocytes',
    'Fer, ferritine et coefficient de saturation de la transferrine (carence martiale)',
    'Vitamine B12 et acide folique (carences)',
    'Fonction rénale et créatinine, TSH, CRP, bilan hépatique et numération',
    'Coloscopie et endoscopie digestive haute en cas de carence en fer chez l’homme et la femme ménopausée — éliminer cancer et saignement',
    'Avis hématologique en cas de suspicion de myélodysplasie ou d’anémie hémolytique'
  ],
  biomarkers: [
    { k: 'Hémoglobine (Hb)', v: 'Diagnostic et sévérité : < 13 g/dL chez l’homme et < 12 g/dL chez la femme (un seuil pratique d’environ 11 est souvent retenu chez le sujet âgé)' },
    { k: 'Ferritine', v: '< 30 ng/mL confirme la carence en fer ; elle augmente dans l’inflammation' },
    { k: 'Coefficient de saturation de la transferrine', v: 'Complément pour détecter la carence en fer' },
    { k: 'Vitamine B12 et folates', v: 'Leur carence provoque une anémie macrocytaire et une neuropathie' },
    { k: 'Réticulocytes', v: 'Élevés en cas d’hémorragie aiguë et d’hémolyse, bas en cas d’insuffisance médullaire' },
    { k: 'Créatinine et eGFR', v: 'Anémie rénale et choix du traitement' }
  ],
  modern: [
    'Traiter la cause d’abord : arrêter le saignement, arrêter ou adapter les médicaments responsables, traiter les tumeurs et les infections',
    'Carence en fer : fer oral (sulfate de fer avec vitamine C) ou fer intraveineux en cas de malabsorption, d’intolérance ou de sévérité',
    'Carence en B12 : injections de cyanocobalamine/hydroxocobalamine ou doses orales élevées',
    'Carence en folates : supplémentation en acide folique (après avoir éliminé la carence en B12)',
    'Anémie des maladies chroniques : traitement de la maladie sous-jacente ; les facteurs stimulants de l’érythropoïèse peuvent être utilisés dans l’insuffisance rénale sélectionnée',
    'Transfusion en cas de symptômes sévères ou d’instabilité (objectif hémodynamique et non chiffré)'
  ],
  traditional: [
    'Aliments riches en fer : viandes rouges maigres, foie (avec modération), lentilles, haricots, épinards, sésame, dattes',
    'Vitamine C avec les repas (citron, orange, poivron) pour améliorer l’absorption du fer végétal',
    'Éviter thé et café pendant les repas (ils inhibent l’absorption du fer)',
    'Aliments riches en vitamine B12 : foie, viandes, œufs, lait et produits laitiers ; graines et oléagineux pour les nutriments',
    'Prudence : les eaux ou « compléments rouges » non contrôlés et les sources de fer bon marché peuvent être toxiques ; ne pas traiter une anémie par le fer avant d’en connaître la cause'
  ],
  prevention: [
    'Alimentation variée riche en protéines, fer et B12',
    'Révision des antalgiques et anticoagulants et adaptation si nécessaire',
    'NFS dans les bilans réguliers, surtout en cas de fatigue chronique',
    'Traitement précoce des maladies digestives et des tumeurs',
    'Lutte contre les parasites intestinaux dans les zones d’endémie selon le contexte local'
  ],
  recommendations: [
    'L’anémie chez le sujet âgé n’est pas un diagnostic définitif mais le signe d’une cause à explorer — ne pas la traiter par le fer seul',
    'Une carence en fer chez l’homme et la femme ménopausée impose une endoscopie digestive pour éliminer un cancer colique',
    'Prendre le fer à jeun avec de la vitamine C, à distance du thé, du café, du calcium et des antiacides',
    'S’attendre à une coloration verte/noire des selles sous fer oral (normale)',
    'Surveiller les signes : dyspnée, palpitations, vertiges intenses, douleur thoracique',
    'Ajouter chaque jour des aliments riches en fer et des sources de protéines aux repas'
  ],
  redFlags: [
    'Dyspnée sévère au repos, douleur thoracique ou palpitations persistantes (anémie sévère ou saignement actif — avis urgent)',
    'Selles noires ou sang rouge dans les selles (hémorragie digestive)',
    'Perte de poids inexpliquée avec sueurs nocturnes et masse abdominale (suspicion de cancer)',
    'Vertiges intenses, syncope ou pâleur brutale sévère'
  ],
  keywords: ['anémie', 'hémoglobine', 'fer', 'B12', 'carence martiale', 'anemia', 'fatigue', 'pâleur']
},
{
  id: 'polypharmacy',
  name: 'Polymédication (polypharmacie)',
  prevalence: '40–60 % des sujets âgés prennent 5 médicaments ou plus, et 10–20 % souffrent d’effets indésirables médicamenteux',
  overview: 'Prise simultanée de cinq médicaments ou plus (elle devient « excessive » lorsqu’ils interagissent ou manquent d’indication). Chez le sujet âgé, le métabolisme des médicaments change et les fonctions rénale et hépatique diminuent : les molécules s’accumulent, les interactions, malaises, chutes et troubles cognitifs augmentent. La révision et la déprescription organisée sont des interventions clés.',
  causes: [
    'Multimorbidité et multiplication des médecins traitants (coordination insuffisante)',
    'Prescription de médicaments pour traiter les effets indésirables d’autres médicaments (cascade thérapeutique)',
    'Poursuite de traitements initiés pour des situations temporaires (sédatifs après un deuil, antiacide après une chirurgie)',
    'Compléments, plantes et antalgiques sans ordonnance',
    'Modifications pharmacocinétiques du vieillissement : baisse de l’eau corporelle, augmentation de la masse grasse, déclin rénal et hépatique',
    'Transfert du patient entre hôpital et domicile sans révision de la liste des médicaments'
  ],
  symptoms: [
    'Malaises, chutes, vertiges et hypotension orthostatique',
    'Déclin cognitif, confusion, délire et tableaux mimant une démence',
    'Constipation, incontinence et rétention urinaires, sécheresse buccale',
    'Perte d’appétit, perte de poids et diarrhée',
    'Hémorragie digestive ou saignements (avec anticoagulants et AINS)',
    'Troubles du rythme, déséquilibre glycémique et malaises répétés'
  ],
  diagnosis: [
    'Liste médicamenteuse exhaustive (meilleure histoire médicamenteuse possible) incluant tout ce que prend réellement le patient : ordonnances, automédication, plantes, compléments',
    'Révision de chaque médicament selon son indication, son bénéfice attendu et ses risques au regard de l’âge et des fonctions vitales',
    'Critères de Beers et STOPP/START pour repérer les médicaments interdits ou inappropriés chez le sujet âgé',
    'Vérification des interactions, des doses et de l’adaptation à la fonction rénale',
    'Évaluation de l’observance : boîtes de médicaments, comprimés restants, avis de l’aidant',
    'Outil d’évaluation de la pertinence (MAI — Medication Appropriateness Index)'
  ],
  biomarkers: [
    { k: 'Créatinine et eGFR', v: 'Le plus important pour adapter les doses et éviter la toxicité' },
    { k: 'Potassium et sodium', v: 'Troubles fréquents avec diurétiques, IEC et anti-inflammatoires' },
    { k: 'Bilan hépatique, protides et albumine', v: 'Influencent le métabolisme et la pharmacocinétique' },
    { k: 'INR sous warfarine', v: 'Surveillance indispensable des anticoagulants' },
    { k: 'HbA1c', v: 'Équilibrer le diabète tout en évitant les hypoglycémies en contexte de polymédication' }
  ],
  modern: [
    'Révision médicamenteuse complète (Medication Review) au moins une fois par an et après chaque hospitalisation',
    'Déprescription organisée : arrêt progressif des médicaments inutiles : hypnotiques, anticholinergiques, AINS au long cours, IPP non justifiés',
    'Simplification du schéma : une prise par jour (associations à dose fixe), piluliers et outils d’organisation',
    'Participation du pharmacien clinicien, de l’infirmier et de l’aidant au plan',
    'Carnet médicamenteux unique (fiche des médicaments) présenté à chaque consultation',
    'Information du patient et de la famille sur l’indication de chaque médicament et ses effets indésirables graves'
  ],
  traditional: [
    'Informer le médecin de toutes les plantes et compléments pris (gingembre, ginkgo, ail à forte dose, réglisse) — ils interagissent avec les médicaments cardiaques et anticoagulants',
    'Ne pas croire aux « recettes de plantes supprimant le besoin de médicaments » et ne pas arrêter soi-même les traitements chroniques',
    'Écraser des comprimés n’est pas équivalent à un traitement — demander au pharmacien une forme galénique adaptée',
    'Une bonne alimentation, l’hydratation et l’activité physique réduisent le besoin de certains médicaments',
    'Réduire antalgiques, somnifères et laxatifs par des moyens comportementaux'
  ],
  prevention: [
    'Ne prescrire un nouveau médicament que pour une indication claire, avec une durée et un objectif définis',
    'Réévaluer chaque médicament à chaque consultation : est-il encore nécessaire ? à la dose efficace minimale ?',
    'Éviter la « cascade thérapeutique » pour traiter des effets indésirables',
    'Regrouper tous les médicaments dans une seule pharmacie ou un carnet unique',
    'Éducation sanitaire et détection précoce des troubles médicamenteux'
  ],
  recommendations: [
    'Apporter toutes les boîtes de médicaments et compléments (y compris à base de plantes) à la consultation chez le médecin et le pharmacien',
    'Ne pas arrêter brutalement un traitement chronique (surtout corticoïdes, bêtabloquants, antiépileptiques, antidépresseurs, dénosumab)',
    'Convenir avec le médecin d’un plan de diminution progressive si nécessaire — ne pas décider seul',
    'Utiliser un pilulier hebdomadaire et une boîte à médicaments avec alarme ou application de rappel',
    'Attention aux médicaments qui provoquent somnolence, hypotension et vertiges, surtout la nuit',
    'Tout symptôme nouveau (confusion, vertiges, chute, constipation) après l’introduction d’un médicament — prévenir immédiatement le médecin'
  ],
  redFlags: [
    'Délire ou confusion aiguë récente après l’introduction d’un médicament (possible interaction médicamenteuse — consulter immédiatement)',
    'Hémorragie importante ou selles noires sous anticoagulant',
    'Hypoglycémies répétées ou hypotension sévère avec syncope',
    'Éruption cutanée étendue avec dyspnée et gonflement (allergie médicamenteuse sévère — urgence)'
  ],
  keywords: ['polymédication', 'interaction médicamenteuse', 'médicaments', 'polypharmacy', 'déprescription', 'Beers', 'ordonnance', 'pilulier']
},
{
  id: 'frailty',
  name: 'Syndrome de fragilité',
  prevalence: 'Touche environ 10–15 % des sujets âgés vivant à domicile et 30–50 % en institution et après 80 ans',
  overview: 'État clinique associant une baisse des réserves physiologiques et une moindre résistance aux stress (inflammation, chirurgie, maladie aiguë), résultant de multiples maladies chroniques de bas grade, d’une inflammation chronique et de la sédentarité. Elle n’est pas synonyme de handicap ni de grand âge, et elle est réversible à ses débuts par l’exercice, l’alimentation et la lutte contre les causes.',
  causes: [
    'Inflammation chronique de bas grade et réponse immunitaire altérée',
    'Baisse de la masse et de la force musculaires (sarcopénie)',
    'Multimorbidité, infections et modifications hormonales',
    'Dénutrition, perte d’appétit et carence en protéines et en énergie',
    'Isolement social, dépression et déclin cognitif',
    'Polymédication, troubles du sommeil et déficits auditifs et visuels'
  ],
  symptoms: [
    'Fatigue générale, faiblesse et épuisement rapide',
    'Ralentissement de la marche et faiblesse de la préhension',
    'Perte de poids involontaire et baisse de l’activité physique',
    'Capacité de récupération diminuée après des maladies banales',
    'Chutes répétées et dégradation brutale après un événement mineur (fracture, rhume)',
    'Selon le modèle de Fried : 3 à 5 critères sur 5 = fragilité, 1–2 = pré-fragilité'
  ],
  diagnosis: [
    'Phénotype de Fried : perte de poids, épuisement, lenteur, faiblesse de préhension, baisse d’activité',
    'Échelle clinique de fragilité (Clinical Frailty Scale 1–9) ou indice de fragilité (Frailty Index)',
    'Tests fonctionnels : vitesse de marche sur 4 m, force de préhension, SPPB, test lever-assis 5 fois',
    'Évaluation gériatrique globale (CGA) : maladies, médicaments, cognition, nutrition, soutien social',
    'Bilans : NFS, albumine, vitamine D, TSH, créatinine, glycémie, évaluation de l’ostéoporose'
  ],
  biomarkers: [
    { k: 'CRP et IL-6', v: 'L’inflammation chronique de bas grade évolue parallèlement à la fragilité' },
    { k: 'Albumine', v: 'Basse en cas de dénutrition et d’inflammation' },
    { k: 'Vitamine D', v: 'Carence fréquente liée à la faiblesse musculaire et aux chutes' },
    { k: 'Hémoglobine', v: 'L’anémie est un facteur associé à la fragilité' },
    { k: 'Cholestérol', v: 'Un taux très bas chez le sujet âgé peut évoquer la fragilité' },
    { k: 'HbA1c et fonction rénale', v: 'Équilibre des maladies chroniques dans l’évaluation' }
  ],
  modern: [
    'Exercices multi-composantes : résistance + équilibre + endurance modérée (3 fois par semaine) — le traitement le plus efficace',
    'Protéines d’au moins 1,2 g/kg/jour, réparties sur les repas, et compléments nutritionnels oraux si nécessaire',
    'Révision des médicaments et réduction des prescriptions inappropriées (déprescription)',
    'Traitement des maladies associées : diabète, anémie, thyroïde, carence en vitamine D, dépression',
    'Prise en charge globale (CGA) et plan individuel de prévention des chutes, fractures et infections',
    'Vaccins, prévention des infections et soins bucco-dentaires',
    'Soutien social, adaptation du domicile et lutte contre l’isolement'
  ],
  traditional: [
    'Alimentation riche en protéines, en énergie et en nutriments (œufs, produits laitiers, légumineuses, poisson, oléagineux, fruits)',
    'Exercices doux à domicile, marche quotidienne et activités sociales',
    'Gingembre et plantes soutenant l’appétit et la digestion, avec modération',
    'Suppléments de vitamine D et de calcium en cas de carence',
    'Éviter les régimes restrictifs et le refus de s’alimenter sans raison'
  ],
  prevention: [
    'Prévention de la sarcopénie par les protéines et les exercices de résistance',
    'Détection précoce de la fragilité (pré-fragilité) et intervention immédiate',
    'Équilibre des maladies chroniques et réduction de la polymédication',
    'Bonne alimentation, poids stable et vitamine D',
    'Vie sociale et activité mentale et physique quotidienne'
  ],
  recommendations: [
    'Une perte de poids involontaire chez une personne âgée auparavant robuste est le premier signal de fragilité — ne pas la négliger',
    'Préserver son autonomie autant que possible : le maintien au lit accélère brutalement la dégradation',
    'Commencer un programme d’exercices à domicile adapté et progressif avec un kinésithérapeute',
    'Réviser régulièrement les médicaments et se demander : sont-ils tous encore nécessaires ?',
    'L’intégrer dans un programme de soins complets avec un suivi régulier',
    'Les maladies aiguës chez le sujet fragile peuvent se présenter de façon atypique (sans fièvre, sans douleur) — examiner tôt'
  ],
  redFlags: [
    'Perte de poids rapide inexpliquée (éliminer tumeur, tuberculose et dépression)',
    'Chutes répétées avec baisse de la mobilité et des fonctions',
    'Baisse rapide de la conscience ou de la capacité à manger et boire',
    'Dégradation fonctionnelle aiguë après une maladie banale (avis urgent)'
  ],
  keywords: ['fragilité', 'faiblesse', 'vieillissement', 'frailty', 'sarcopénie', 'fatigue', 'chutes', 'autonomie']
},
{
  id: 'cancer-screening',
  name: 'Cancers fréquents et dépistage',
  prevalence: 'Le cancer est la deuxième cause de décès chez le sujet âgé ; le risque augmente avec l’âge et les plus fréquents sont ceux du côlon, du poumon, de la prostate et du sein',
  overview: 'Le risque de cancer augmente avec l’âge pour des raisons cumulatives, génétiques et environnementales, mais le dépistage et le traitement restent bénéfiques selon l’état fonctionnel et l’espérance de vie, et non le seul âge chronologique. Chez le sujet âgé, les symptômes peuvent être discrets ou à tort attribués au vieillissement — la connaissance des signes d’alerte et le dépistage programmé sont donc essentiels.',
  causes: [
    'Vieillissement et accumulation de mutations génétiques (oncogenèse)',
    'Tabac, alcool et alimentation malsaine (viandes transformées, obésité)',
    'Facteurs génétiques et antécédents familiaux (côlon, sein, ovaire)',
    'Infections chroniques (Helicobacter pylori, hépatites B et C, papillomavirus)',
    'Expositions professionnelles et environnementales (amiante, radiations, pollution de l’air)',
    'Causes acquises : maladies auto-immunes, immunodépression et médicaments'
  ],
  symptoms: [
    'Perte de poids involontaire, sueurs nocturnes et fatigue persistante sans cause',
    'Modification brutale du transit (sang, alternance constipation/diarrhée, sensation de vidange incomplète)',
    'Toux persistante, crachats sanglants ou enrouement durable',
    'Masse ou gonflement indolore au sein, au thorax, au cou ou à l’aisselle',
    'Sang dans les urines, troubles mictionnels ou douleur osseuse persistante',
    'Ulcérations qui ne cicatrisent pas, grain de beauté qui change de couleur ou lésion cutanée changeante ou saignante'
  ],
  diagnosis: [
    'Dépistage recommandé : cancer du côlon (test immunologique fécal annuel ou coloscopie tous les 10 ans jusqu’à environ 75 ans, puis évaluation individuelle)',
    'Cancer du sein : mammographie tous les deux ans chez la femme jusqu’à 70–75 ans selon les recommandations et le risque individuel',
    'Cancer de la prostate : décision partagée sur le PSA chez l’homme de 55–69 ans (et chez le sujet âgé avec une espérance de vie > 10 ans)',
    'Cancer du poumon : scanner thoracique à faible dose chez les adultes de 50–80 ans ayant un tabagisme important (20 paquets-années), fumeurs actuels ou sevrés depuis moins de 15 ans',
    'Exploration des signes d’alerte par imagerie, endoscopie et biopsie (le diagnostic définitif est toujours histologique)',
    'Évaluation de l’état fonctionnel, de l’espérance de vie et de la cognition avant toute décision de dépistage ou de traitement (ne pas décider du seul âge)'
  ],
  biomarkers: [
    { k: 'Sang occulte dans les selles (FIT)', v: 'Test de première intention pour le cancer colorectal' },
    { k: 'PSA', v: 'Décision partagée, interprétation selon l’âge et le volume prostatique, pas un test systématique' },
    { k: 'Hémoglobine et ferritine', v: 'L’anémie chez le sujet âgé est un signe d’alerte imposant une recherche de cancer et de saignement' },
    { k: 'Marqueurs tumoraux CEA/CA-125', v: 'Non destinés au dépistage de masse mais au suivi et à la planification dans des contextes précis' },
    { k: 'Helicobacter pylori et virus hépatiques', v: 'Profil de risque et prévention des cancers gastriques et hépatiques' },
    { k: 'Analyses moléculaires et génétiques tumorales', v: 'Orientation des thérapies ciblées lorsqu’elles sont adaptées au patient' }
  ],
  modern: [
    'Chirurgie d’exérèse des tumeurs localisées après évaluation de l’aptitude opératoire (surtout chez le sujet âgé en bonne santé)',
    'Radiothérapie, chimiothérapie, thérapies ciblées et immunothérapies après évaluation des fonctions, de l’espérance de vie et des risques',
    'Décisions partagées pour un plan thérapeutique adapté aux objectifs du patient (guérison, soins palliatifs, survie et qualité de vie)',
    'Soins palliatifs précoces pour contrôler douleur et symptômes et améliorer la qualité de vie',
    'Dépistage programmé selon les recommandations internationales actualisées',
    'Vaccins préventifs : HPV et hépatite B lorsqu’ils sont recommandés'
  ],
  traditional: [
    'Alimentation végétale riche en légumes, fruits, céréales complètes et fibres (réduit le risque de cancer colique)',
    'Curcuma, brocoli, thé vert et fibres comme soutien alimentaire général — ne remplacent ni le dépistage ni le traitement médical',
    'Arrêt du tabac et réduction des viandes transformées, grillées au charbon et salées',
    'Activité physique régulière et maintien d’un poids sain',
    'Prudence extrême : retarder le diagnostic par des « traitements alternatifs du cancer » met la vie en danger ; les plantes peuvent interagir avec la chimiothérapie et les thérapies ciblées'
  ],
  prevention: [
    'Dépistages programmés recommandés (côlon, sein, prostate en décision partagée, poumon chez les fumeurs)',
    'Arrêt du tabac, éviction du tabagisme passif et modération de l’alcool',
    'Poids sain, activité physique régulière et alimentation méditerranéenne',
    'Vaccins HPV et hépatite B et réduction des infections chroniques',
    'Traitement de Helicobacter pylori et des hépatites chroniques',
    'Connaissance des signes d’alerte et consultation précoce dès leur apparition'
  ],
  recommendations: [
    'Ne pas attribuer tout symptôme chronique nouveau (perte de poids, sang dans les selles, toux persistante) au vieillissement avant évaluation',
    'La décision de dépistage et de traitement chez le sujet âgé repose sur l’état fonctionnel, l’espérance de vie et la préférence du patient — discuter de ses objectifs avec le médecin',
    'Garder sur soi la liste de ses médicaments, ses antécédents médicaux et ses derniers examens',
    'Douleur chronique, perte de poids et fatigue nécessitent un plan de soins palliatifs efficace si la maladie est avancée',
    'Demander un avis en équipe pluridisciplinaire (chirurgie, oncologie, gériatrie) pour les décisions majeures',
    'Soutenir psychologiquement et socialement le patient et impliquer la famille dans les décisions'
  ],
  redFlags: [
    'Perte de poids persistante avec sueurs nocturnes et fièvre inexpliquée',
    'Sang dans les selles, les vomissements, les urines ou les crachats',
    'Modification brutale et persistante du transit, des mictions ou de la voix',
    'Masse dure importante qui grossit ou douleur osseuse persistante réveillant la nuit'
  ],
  keywords: ['cancer', 'dépistage', 'cancer du côlon', 'cancer du sein', 'cancer de la prostate', 'cancer du poumon', 'screening', 'PSA']
}
);
