/* Maladies digestives et nutrition — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'constipation',
  name: 'Constipation chronique',
  prevalence: 'Touche 20–40 % des sujets âgés ; plus fréquente en institution',
  overview: 'Modification des habitudes d’exonération (moins de 3 selles par semaine) avec difficulté d’exonération ou selles dures. Chez le sujet âgé, elle résulte souvent des médicaments, de la sédentarité et du manque de liquides, mais peut masquer des affections graves comme une occlusion ou une tumeur, et provoquer délire et rétention urinaire.',
  causes: [
    'Médicaments : antalgiques opioïdes, anticholinergiques, antiacides à base d’aluminium, fer, certains antihypertenseurs et antidépresseurs',
    'Manque de fibres, de liquides et de mouvement',
    'Ralentissement du transit lié à l’âge et faiblesse de la musculature pelvienne',
    'Hypothyroïdie, hypercalcémie, diabète, maladie de Parkinson et démence',
    'Refus de déféquer par crainte de la douleur des hémorroïdes ou d’une fissure anale, ou difficulté d’accès aux toilettes',
    'Tumeurs coliques et occlusion (à éliminer surtout en présence de signes d’alerte)'
  ],
  symptoms: [
    'Moins de 3 selles par semaine ou besoin d’efforts et de poussée',
    'Selles dures ou en morceaux (score de Bristol 1–2) et sensation d’évacuation incomplète',
    'Ballonnements, gaz et douleurs légères intermittentes',
    'Chez le sujet âgé dément, elle peut se manifester par un délire ou une agitation',
    'Complications : hémorroïdes et fissure anale, fécalome avec fausse incontinence, occlusion',
    'Signes d’alerte : sang dans les selles, anémie, perte de poids, changement brutal du transit'
  ],
  diagnosis: [
    'Interrogatoire détaillé : fréquence des selles, aspect des selles, médicaments, alimentation et mobilité',
    'Toucher rectal et examen abdominal pour éliminer une masse ou un fécalome',
    'Bilan sanguin : TSH, calcium, potassium, glycémie, numération (en présence de signes d’alerte)',
    'Coloscopie si : saignement, anémie, perte de poids, antécédents familiaux de cancer colique, ou changement récent du transit après 50 ans',
    'Tests de transit et explorations spécialisées en cas de constipation Rebelle'
  ],
  biomarkers: [
    { k: 'TSH', v: 'L’hypothyroïdie est une cause fréquente de constipation chez le sujet âgé' },
    { k: 'Calcium', v: 'L’hypercalcémie (tumeurs, hyperparathyroïdie) provoque une constipation' },
    { k: 'Potassium et sodium', v: 'L’hypokaliémie ralentit le transit intestinal' },
    { k: 'Hémoglobine et ferritine', v: 'Une anémie avec constipation récente impose l’exploration du côlon' },
    { k: 'Glycémie et HbA1c', v: 'Diabète et neuropathie autonome' }
  ],
  modern: [
    'Mesures initiales : apports liquidiens suffisants (1,5–2 L/jour sauf contre-indication), fibres augmentées progressivement à 25–30 g/jour, mouvement et marche',
    'Routine toilettes : s’asseoir 10–15 minutes après le petit-déjeuner dans une bonne position (repose-pieds pour surélever les genoux)',
    'Laxatifs osmotiques (PEG 3350 ou lactulose) : premier choix, sûrs chez le sujet âgé',
    'Laxatifs de contact (bisacodyl) ou émollients (docusate) si besoin ; éviter l’usage prolongé des laxatifs stimulants',
    'Adaptation des médicaments responsables (opioïdes, anticholinergiques) avec le médecin',
    'Constipation chronique résistante : linaclotide ou lubiprostone, ou lidocaïne locale pour la fissure anale',
    'Traitement du fécalome par lavements ou évacuation manuelle si nécessaire'
  ],
  traditional: [
    'Pruneaux trempés (7–10 le soir), figues sèches et abricots secs — efficaces et doux',
    'Graines de lin moulues (une cuillère dans un verre d’eau), graines de fenouil et d’anis en infusion',
    'Légumes à feuilles, fruits entiers (pomme, poire) et miel blanc',
    'Huile d’olive (une cuillère à soupe à jeun) et marche douce après les repas',
    'Prudence : le séné (senna) ne doit pas être utilisé quotidiennement au long cours ; la réglisse en excès abaisse le potassium et retient l’eau',
    'L’hijama (ventouses) ou le massage abdominal circulaire dans le sens des aiguilles d’une montre peut aider en adjuvant'
  ],
  prevention: [
    'Fibres alimentaires, apports liquidiens suffisants et activité physique quotidienne régulière',
    'Ne pas réprimer le besoin de déféquer et répondre tôt à l’envie',
    'Révision et réduction des médicaments responsables avec le médecin',
    'Routine d’exonération régulière et éducation vésico-sphinctérienne',
    'Traitement de la cause sous-jacente (thyroïde, diabète, hémorroïdes)'
  ],
  recommendations: [
    'Prendre chaque jour un laxatif osmotique comme le PEG : le plus sûr chez le sujet âgé, sans dépendance',
    'Fixer un horaire régulier aux toilettes après le petit-déjeuner, quand le réflexe gastro-colique est le plus actif',
    'Surélever les pieds sur un repose-pieds pendant la position assise pour améliorer l’angle du rectum',
    'Augmenter les fibres progressivement avec des liquides suffisants, sinon les ballonnements s’aggraveront',
    'Surveiller les signes de fécalome chez les patients déments qui ne se plaignent pas de douleur',
    'Ne pas abuser des antiacides ni des antalgiques favorisant la constipation'
  ],
  redFlags: [
    'Sang visible dans les selles ou selles noires goudronneuses',
    'Perte de poids inexpliquée et anémie avec constipation récente',
    'Douleur abdominale intense avec vomissements, ballonnements et arrêt des gaz (occlusion probable — urgence)',
    'Arrêt complet récent du transit avec ventre ballonné et douloureux'
  ],
  keywords: ['constipation', 'selles', 'laxatif', 'fibres', 'pruneaux', 'ballonnements', 'fécalome']
},
{
  id: 'gerd',
  name: 'Reflux gastro-œsophagien (brûlures d’estomac)',
  prevalence: 'Touche 20–30 % des sujets âgés ; les symptômes peuvent être légers ou atypiques',
  overview: 'Remontée du contenu acide de l’estomac dans l’œsophage par défaillance du sphincter inférieur de l’œsophage ou hernie hiatale, provoquant des brûlures rétrosternales et des régurgitations acides. Chez le sujet âgé, la sensation de brûlure diminue mais les complications (ulcérations, sténose, endobrachyœsophage) augmentent ; le reflux peut se révéler par une toux nocturne, une crise d’asthme ou un spasme laryngé.',
  causes: [
    'Relâchement du sphincter inférieur de l’œsophage et hernie hiatale avec l’âge',
    'Obésité, augmentation de la pression abdominale et position allongée après les repas',
    'Aliments et irritants : graisses, chocolat, menthe, agrumes, oignon, café, alcool, tabac',
    'Médicaments : inhibiteurs calciques, dérivés nitrés, anticholinergiques, bisphosphonates, anti-inflammatoires',
    'Retard de vidange gastrique, diabète et hyperpression intra-abdominale'
  ],
  symptoms: [
    'Brûlures rétrosternales irradiant vers la gorge, majorées après les repas et en position couchée',
    'Régurgitations acides (goût acide dans la bouche) et goût amer au réveil',
    'Chez le sujet âgé : toux nocturne répétée, enrouement, fausses routes ou « asthme » rebelle',
    'Douleur thoracique non cardiaque mimant l’angine de poitrine (éliminer d’abord une cause cardiaque)',
    'Érosion de l’émail dentaire et pharyngite chronique',
    'Complications : ulcère œsophagien, sténose avec dysphagie, endobrachyœsophage (risque de cancer)'
  ],
  diagnosis: [
    'Diagnostic clinique sur le profil des symptômes, avec un essai d’inhibiteur de la pompe à protons pendant 4–8 semaines',
    'Signes d’alerte imposant une endoscopie urgente : dysphagie, perte de poids, hématémèse, anémie, douleur persistante',
    'Endoscopie digestive haute pour évaluer l’œsophagite, la sténose et l’endobrachyœsophage',
    'pH-métrie sur 24 heures dans les formes atypiques ou résistantes',
    'ECG et élimination de l’angine de poitrine devant une douleur thoracique atypique'
  ],
  biomarkers: [
    { k: 'Hémoglobine', v: 'Une anémie peut révéler un saignement œsophagien occulte' },
    { k: 'Vitamine B12 et fer', v: 'Malabsorption liée aux IPP au long cours ou à la gastrite atrophique' },
    { k: 'Magnésium et calcium', v: 'L’hypomagnésémie sous IPP prolongés provoque des crampes' },
    { k: 'Créatinine et DFG (eGFR)', v: 'Surveillance rénale sous IPP au long cours' },
    { k: 'Helicobacter pylori', v: 'Évaluation en présence de signes d’alerte ou de gastrite associée' }
  ],
  modern: [
    'Inhibiteurs de la pompe à protons (oméprazole, ésoméprazole) pris 30 minutes avant le petit-déjeuner, à la dose efficace minimale et sur la durée la plus courte',
    'Espacer les médicaments à interaction (clopidogrel, antifongiques) ou adapter les horaires',
    'Antagonistes H2 ou antiacides pour les symptômes légers et intermittents',
    'Chirurgie anti-reflux (gastroplicature) dans certaines formes résistantes ou en cas de grosse hernie',
    'Réévaluer la nécessité d’un IPP au long cours — bilan annuel du risque de fractures, de carence en B12 et d’infections',
    'Perte de poids, tête de lit surélevée de 15–20 cm et éviter de manger dans les deux heures avant le coucher'
  ],
  traditional: [
    'Miel tiède (une petite cuillère), gingembre modéré (infusion légère) et camomille peuvent atténuer les symptômes',
    'Réglisse déglycyrrhizinée (DGL) en adjuvant possible ; prudence extrême avec la réglisse entière qui élève la tension et abaisse le potassium',
    'Limiter les aliments irritants (fritures, chocolat, café, agrumes, menthe) et prendre de petits repas',
    'Pomme de terre, banane, avoine, riz et brocoli dans un régime doux pour l’œsophage',
    'Relaxation, éviter de se pencher ou de s’affaisser après manger et marcher doucement après les repas'
  ],
  prevention: [
    'Repas petits et fréquents, éviter les excès et manger au moins 2 à 3 heures avant le coucher',
    'Perte de poids, éviter les ceintures serrées et l’inclinaison du buste après les repas',
    'Surélever la tête du lit, arrêter de fumer et réduire l’alcool',
    'Revoir les médicaments qui relâchent le sphincter inférieur de l’œsophage',
    'Traiter la constipation chronique, car elle augmente la pression intra-abdominale'
  ],
  recommendations: [
    'Ne pas se coucher immédiatement après manger ; attendre au moins deux heures',
    'Surélever tout le haut du lit (cales en coin ou sous les pieds du lit), pas seulement les oreillers',
    'Prendre l’IPP au bon moment, une demi-heure avant le repas — un mauvais horaire est une cause fréquente d’échec',
    'Ne pas poursuivre un IPP à vie sans réévaluation annuelle ; le risque de fractures et de pneumonie augmente chez le sujet âgé',
    'Demander une endoscopie en cas de dysphagie, de perte de poids ou de saignement',
    'Éviter les AINS, qui abîment l’œsophage et l’estomac'
  ],
  redFlags: [
    'Dysphagie persistante ou douleur à la déglutition',
    'Perte de poids inexpliquée, vomissements répétés ou hématémèse',
    'Selles noires, sang dans les selles ou anémie',
    'Douleur thoracique constrictive avec sueurs ou dyspnée (éliminer immédiatement une cause cardiaque)'
  ],
  keywords: ['reflux', 'brûlures d’estomac', 'acidité', 'œsophage', 'GERD', 'RGO', 'régurgitation', 'oméprazole']
},
{
  id: 'peptic-ulcer',
  name: 'Ulcère gastroduodénal et Helicobacter pylori',
  prevalence: 'Augmente avec l’âge et touche environ 10 % des sujets âgés au cours de la vie ; les complications y sont plus graves',
  overview: 'Ulcération de la muqueuse gastrique ou duodénale due au déséquilibre entre les facteurs d’agression acide/bactérien et les mécanismes de protection. Helicobacter pylori et les AINS en sont les deux causes principales ; l’hémorragie digestive est l’une des complications les plus graves et peut survenir sans douleur préalable chez le sujet âgé.',
  causes: [
    'Infection par Helicobacter pylori — cause de la majorité des ulcères duodénaux',
    'AINS et aspirine (très fréquents chez le sujet âgé)',
    'Tabac, alcool et stress intense',
    'Maladies graves associées (brûlures, défaillance d’organe, choc) — ulcères de stress',
    'Tumeurs malignes rares (surtout pour l’ulcère gastrique)'
  ],
  symptoms: [
    'Douleur à type de brûlure ou de crampe de l’épigastre, pouvant réveiller le patient la nuit',
    'La douleur de l’ulcère duodénal est soulagée par les repas et réapparaît après 2–3 heures ; celle de l’ulcère gastrique est aggravée par les repas',
    'Chez le sujet âgé, les symptômes peuvent être discrets ou absents et la maladie se révéler par une hémorragie ou une perforation',
    'Nausées, ballonnements, perte d’appétit et perte de poids',
    'Signes d’alerte : vomissements sanglants, selles noires, anémie ou douleur abdominale aiguë brutale (perforation)',
    'Complications : hémorragie digestive, perforation, sténose pylorique'
  ],
  diagnosis: [
    'L’endoscopie digestive haute est l’examen de référence (diagnostique et thérapeutique en cas d’hémorragie)',
    'Recherche de H. pylori par test respiratoire à l’urée (le plus adapté) ou antigène fécal, ou biopsie per-endoscopique',
    'Numération, hémoglobine, ferritine et CRP',
    'Révision complète des traitements antalgiques, anti-inflammatoires et de l’alcool',
    'Biopsies systématiques de tout ulcère gastrique pour éliminer une lésion maligne'
  ],
  biomarkers: [
    { k: 'Hémoglobine et ferritine', v: 'L’anémie ferriprive peut être le seul signe d’un saignement lent' },
    { k: 'Test H. pylori (souffle/selles/biopsie)', v: 'Confirmation de la cause et contrôle d’éradication après traitement' },
    { k: 'Procalcitonine/CRP', v: 'En cas de suspicion de perforation ou de péritonite' },
    { k: 'Créatinine et ionogramme', v: 'Évaluation de la déshydratation, de l’hémorragie et des IPP' },
    { k: 'Vitamine B12', v: 'La gastrite atrophique associée peut entraîner une carence' }
  ],
  modern: [
    'Éradication de H. pylori : trithérapie ou quadrithérapie (IPP + amoxicilline/clarithromycine + métronidazole/bismuth) pendant 10–14 jours, puis confirmation de l’éradication',
    'IPP (oméprazole) à dose thérapeutique pendant 4–8 semaines pour l’ulcère duodénal et 8 semaines pour l’ulcère gastrique',
    'Arrêt ou remplacement des AINS ; recours à un coxib associé à un IPP en dernier recours',
    'Hémorragie aiguë : réanimation, IPP par voie veineuse, endoscopie thérapeutique dans les 24 heures',
    'Perforation : chirurgie en urgence',
    'Contrôle endoscopique de la cicatrisation de l’ulcère gastrique après traitement'
  ],
  traditional: [
    'Miel naturel (une petite cuillère à jeun), curcuma modéré et jus de chou : adjuvants traditionnels doux',
    'Gingembre en quantité modérée avec les repas pouvant réduire les nausées (prudence à forte dose avec les anticoagulants)',
    'Éviter les aliments très épicés, les fritures, le café, l’alcool et le tabac',
    'Repas petits et réguliers et ne pas prendre d’antalgiques à jeun',
    'Prudence : réglisse entière, plantes stimulant l’acidité, épices fortes ; les compléments « anti-Helicobacter » ne remplacent pas les antibiotiques'
  ],
  prevention: [
    'Éviter les AINS inutiles et ne prendre de l’aspirine que sur indication médicale',
    'Dépister et traiter H. pylori en cas de symptômes, d’ulcère ou d’antécédents familiaux de cancer gastrique',
    'Arrêt du tabac et réduction de l’alcool et de la caféine',
    'Gestion du stress et sommeil suffisant',
    'En cas d’anti-inflammatoire au long cours, prescrire un IPP préventif'
  ],
  recommendations: [
    'Ne pas prendre d’AINS (ibuprofène, diclofénac) à jeun et les éviter si possible',
    'Tout sujet âgé sous antalgiques au long cours présentant une anémie ou une fatigue doit être évalué pour un saignement digestif occulte',
    'Terminer complètement le traitement de H. pylori, puis vérifier l’éradication par test respiratoire',
    'Ne pas arrêter brutalement l’IPP après une hémorragie sans plan médical',
    'Signaler au médecin toute selle noire ou tout vomissement couleur marc de café',
    'Régulariser ses repas et éviter les antalgiques à jeun'
  ],
  redFlags: [
    'Vomissements sanglants ou couleur marc de café, ou selles noires goudronneuses (hémorragie digestive — urgence)',
    'Douleur abdominale aiguë brutale avec ventre de bois (perforation probable)',
    'Vertiges, syncope et pâleur avec saignement (chute tensionnelle)',
    'Perte de poids inexpliquée et dysphagie persistante'
  ],
  keywords: ['ulcère', 'estomac', 'duodénum', 'Helicobacter', 'H pylori', 'hémorragie digestive', 'brûlures', 'épigastre']
},
{
  id: 'malnutrition',
  name: 'Dénutrition du sujet âgé',
  prevalence: 'Touche environ 10 % des sujets âgés à domicile et 30–50 % en hôpital et en institution',
  overview: 'Carence en énergie, en protéines et en nutriments résultant d’apports insuffisants, d’une malabsorption ou d’une inflammation chronique. Elle ne se résume pas à la maigreur : elle inclut aussi la sarcopénie, l’anémie et les carences vitaminiques, et entraîne baisse de l’immunité, retard de cicatrisation, fragilité et décès.',
  causes: [
    'Anorexie liée à l’âge (anorexia of aging) et altération du goût et de l’odorat',
    'Problèmes bucco-dentaires : sécheresse buccale, prothèses inadaptées, caries, difficultés de mastication',
    'Troubles de la déglutition (dysphagie) après AVC et dans les maladies neurologiques',
    'Dépression, démence, isolement social, précarité et perte de la capacité à faire les courses et à cuisiner',
    'Médicaments : anorexigènes, antidépresseurs, digoxine, antalgiques, diurétiques',
    'Maladies chroniques : insuffisance cardiaque et rénale, BPCO, cancers et inflammations chroniques'
  ],
  symptoms: [
    'Perte de poids involontaire : 5 % en un mois ou 10 % en six mois',
    'Perte d’appétit, satiété rapide et remplissage précoce',
    'Faiblesse musculaire, retard de cicatrisation, augmentation des blessures et des infections',
    'Peau sèche, chute des cheveux, ulcérations buccales et de la langue (carences vitaminiques)',
    'Fatigue, apathie, dépression et déclin des fonctions cognitives'
  ],
  diagnosis: [
    'Dépistage nutritionnel : MNA-SF (mini-évaluation nutritionnelle) ou MUST à l’admission',
    'Mesure du poids, de la taille, du tour de bras et du tour de mollet, et IMC (< 20–23 chez le sujet âgé = facteur de risque)',
    'Évaluation alimentaire : ce que la personne mange réellement et ce qui l’empêche de manger (dents, déglutition, appétit, humeur, médicaments)',
    'Bilans : albumine, protides totaux, vitamine D, B12, folates, fer, calcium, magnésium, zinc',
    'Évaluation de la déglutition par test clinique en cas de doute, endoscopie/imagerie si nécessaire'
  ],
  biomarkers: [
    { k: 'Albumine et protides totaux', v: 'Abaissés dans la dénutrition et l’inflammation chronique (liés aux comorbidités)' },
    { k: 'Vitamine D, vitamine B12 et folates', v: 'Carences très fréquentes, responsables de troubles neurologiques et musculaires et d’anémie' },
    { k: 'Fer, ferritine et CRP', v: 'Évaluation de l’anémie et interprétation de la ferritine en contexte inflammatoire' },
    { k: 'Calcium, magnésium et zinc', v: 'Leur carence affecte l’os, les muscles, l’immunité et la cicatrisation' },
    { k: 'Cholestérol', v: 'Un cholestérol < 150 mg/dL chez le sujet âgé évoque la dénutrition et la fragilité' },
    { k: 'Urée urinaire des 24 heures', v: 'Évaluation de la masse musculaire et du métabolisme protidique dans certains cas' }
  ],
  modern: [
    'Intervention nutritionnelle précoce : repas petits, fréquents et à haute densité nutritionnelle (toutes les 2–3 heures)',
    'Compléments nutritionnels oraux (ONS) riches en énergie et en protéines entre les repas — en supplément, pas en remplacement',
    'Protéines 1,0–1,5 g/kg/jour réparties, et évaluation des besoins énergétiques (25–30 kcal/kg)',
    'Traitement des causes réversibles : prothèses dentaires, sécheresse buccale, dépression, nausées, constipation, médicaments',
    'Nutrition entérale en cas d’échec de la voie orale, tout en préservant le plaisir et la déglutition sûre (décision partagée avec la famille)',
    'Nutrition parentérale dans des situations très particulières (occlusion digestive, insuffisance intestinale), pas de façon routinière dans la démence avancée',
    'Soutien social et aides à domicile pour faciliter les courses et la préparation des repas'
  ],
  traditional: [
    'Aliments à haute densité : lait entier, yaourt, œufs, fromage, tahini, miel et oléagineux moulus (amandes, noix)',
    'Soupes nourrissantes : lentilles, poulet aux légumes, harira — faciles à avaler et riches',
    'Gingembre, anis, fenouil et carvi pour améliorer l’appétit et la digestion',
    'Repas appréciés à forte valeur affective (plats maison préférés) et repas partagés en famille',
    'Prudence : plantes « apéritives » non étudiées, surtout en cas de polymédication et d’insuffisance rénale'
  ],
  prevention: [
    'Dépistage nutritionnel régulier lors des consultations et dans les services hospitaliers',
    'Soins de la bouche, des dents et des prothèses, et consultation diététique',
    'Maintenir une activité physique et sociale pour stimuler l’appétit et les muscles',
    'Traiter la dépression, l’isolement et la solitude',
    'Faciliter les courses, la cuisine et l’accès aux repas (plats préparés ou services à domicile)'
  ],
  recommendations: [
    'Peser le patient chaque mois et noter le poids ; une perte de 2 kg en un mois est un signal d’alarme précoce',
    'Ne pas forcer la personne âgée à faire de gros repas ; proposer de petits repas savoureux et rapprochés',
    'Ajouter une source de protéines à chaque repas (œuf, fromage, lait, tahini, lentilles)',
    'Donner les compléments entre les repas et non à leur place, et accepter biscuits au lait et jus',
    'Revoir avec le médecin les médicaments qui coupent l’appétit ou provoquent des nausées',
    'Impliquer la famille dans le plan nutritionnel et lui enseigner les gestes d’aide alimentaire sécurisée'
  ],
  redFlags: [
    'Perte de poids rapide (> 5 % en un mois) avec dysphagie ou douleur (éliminer un cancer ou une occlusion)',
    'Déshydratation sévère avec oligurie, vertiges et hypotension',
    'Dysphagie avec toux et fausses routes après les repas (risque de pneumonie d’inhalation)',
    'Refus total de boire et de manger avec trouble de la conscience (urgence vitale)'
  ],
  keywords: ['nutrition', 'dénutrition', 'perte de poids', 'appétit', 'malnutrition', 'protéines', 'MNA', 'maigreur']
},
{
  id: 'dehydration',
  name: 'Déshydratation (manque d’eau corporelle)',
  prevalence: 'Très fréquente chez le sujet âgé, surtout en été ou pendant les maladies aiguës',
  overview: 'Manque d’eau corporelle dû à une faible consommation ou à des pertes liquidiennes (chaleur, vomissements, diarrhée, diurétiques) ; c’est l’une des principales causes d’hospitalisation des sujets âgés. Ils sont plus vulnérables car la soif s’émousse, le rein concentre moins bien les urines et l’eau corporelle totale est réduite ; la déshydratation peut se manifester précocement par un délire et une chute.',
  causes: [
    'Atténuation de la sensation de soif avec l’âge et faible consommation volontaire de liquides',
    'Vomissements, diarrhée, fièvre et transpiration abondante',
    'Diurétiques, laxatifs et alcool',
    'Diabète déséquilibré (polyurie) et forte chaleur ambiante',
    'Dépression, démence et difficulté d’accès à l’eau',
    'Régimes restrictifs et restriction volontaire des liquides pour réduire les mictions'
  ],
  symptoms: [
    'Soif (pouvant manquer chez le sujet âgé), bouche et langue sèches, oligurie et urines foncées',
    'Vertiges, hypotension orthostatique et tachycardie',
    'Chez le sujet âgé : confusion, délire, torpeur, perte d’équilibre et chute',
    'Perte d’élasticité cutanée (peu fiable chez le sujet âgé) et yeux creux',
    'Formes sévères : trouble de la conscience, oligurie marquée, convulsions'
  ],
  diagnosis: [
    'Évaluation clinique : poids, pression artérielle en décubitus et debout, pouls, sécheresse des muqueuses, diurèse',
    'Diurèse et densité urinaire (urines concentrées et foncées)',
    'Bilans : sodium, potassium, urée et créatinine (rapport urée/créatinine élevé), hématocrite, osmolalité',
    'Gaz du sang en cas de sévérité et évaluation de l’état mental',
    'Recherche de la cause : glycémie, fièvre, vomissements/diarrhée, médicaments'
  ],
  biomarkers: [
    { k: 'Sodium et osmolalité', v: 'Déterminent le type de déshydratation (hyponatrémique, hypernatrémique, iso-osmolaire)' },
    { k: 'Urée/créatinine', v: 'Un rapport élevé > 20:1 oriente vers une déshydratation et une insuffisance rénale fonctionnelle' },
    { k: 'Potassium', v: 'Troubles fréquents avec la diarrhée ou les diurétiques' },
    { k: 'Hématocrite et protéines', v: 'Hémoconcentration en cas de déshydratation' },
    { k: 'Glycémie et HbA1c', v: 'Dépistage d’une hyperglycémie responsable de la déshydratation' },
    { k: 'Densité et osmolalité urinaires', v: 'Des urines concentrées témoignent d’un manque de liquides' }
  ],
  modern: [
    'Réhydratation orale par solution SRO ou eau avec de petits repas salés dans les déshydratations légères et modérées',
    'Perfusion veineuse (sérum salé 0,9 %) en cas d’impossibilité de voie orale, de sévérité ou de troubles cognitifs',
    'Correction prudente et progressive du potassium et du sodium, surtout chez le sujet âgé et cardiopathe',
    'Traitement de la cause : antipyrétique, antiémétique, arrêt/adaptation des diurétiques, équilibrage du diabète',
    'Surveillance du poids quotidien, de la diurèse et du niveau de conscience en réponse à la réhydratation'
  ],
  traditional: [
    'Boire de l’eau régulièrement avant d’avoir soif : un verre toutes les deux heures pendant la journée',
    'Boissons maison : eau de coco, limonade à l’eau légèrement salée, soupe de légumes, lait',
    'Lait fermenté (laban) et eau citronnée surtout en été (sans excès de sucre)',
    'Fruits riches en eau : pastèque, concombre, melon, orange',
    'Éviter les boissons gazeuses et sucrées et l’excès de café (légèrement diurétique) — l’eau reste le meilleur remède'
  ],
  prevention: [
    'Proposer de l’eau à la personne âgée de façon systématique sans attendre qu’elle la demande — la soif diminue avec l’âge',
    'Mettre un verre d’eau à portée de main et des récipients faciles à utiliser',
    'Augmenter les liquides en été, en cas de fièvre et chez les patients sous diurétiques',
    'Suivre le poids quotidiennement lors des maladies aiguës',
    'Éviter les diurétiques non nécessaires et les laxatifs excessifs'
  ],
  recommendations: [
    'Faire de l’hydratation une habitude programmée (un verre toutes les deux heures pendant les heures d’éveil), surtout par forte chaleur',
    'Calculer les apports nécessaires (environ 1,5–2 L par jour), sauf contre-indication en cas d’insuffisance cardiaque ou rénale',
    'En cas de fièvre ou de diarrhée, augmenter les liquides et commencer par une solution de réhydratation orale',
    'Surveiller les signes de déshydratation : urines foncées et rares, bouche sèche, vertiges au lever, baisse de la conscience',
    'Ne pas s’inquiéter des mictions fréquentes en journée — répartir les liquides le matin et les limiter avant le coucher',
    'Si la personne âgée ne peut plus boire ou présente un délire ou une torpeur, demander immédiatement une prise en charge médicale'
  ],
  redFlags: [
    'Hypotension avec vertiges intenses, syncope ou tachycardie',
    'Confusion, délire, torpeur profonde ou baisse de la conscience',
    'Oligurie sévère depuis plus de 8–12 heures ou anurie',
    'Vomissements et diarrhée persistants avec impossibilité de garder les liquides'
  ],
  keywords: ['déshydratation', 'eau', 'liquides', 'soif', 'dehydration', 'urines', 'été', 'réhydratation']
}
);
