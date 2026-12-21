/* Troubles des sens et de l’équilibre — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'cataract',
  name: 'Cataracte',
  prevalence: 'Touche la plupart des plus de 70 ans à des degrés variables ; première cause de cécité curable dans le monde',
  overview: 'Opacification progressive du cristallin qui empêche la lumière d’atteindre la rétine. Son évolution est lente et indolore ; elle entraîne une baisse progressive de la vision, un ternissement des couleurs et un éblouissement intense en conduite nocturne. Le traitement est chirurgical, simple et très efficace : remplacement du cristallin par un implant.',
  causes: [
    'Vieillissement (cause la plus fréquente)',
    'Diabète, tabagisme et exposition prolongée aux rayons ultraviolets',
    'Corticoïdes (oraux ou en collyre), traumatismes et inflammations oculaires',
    'Hérédité et carence en antioxydants alimentaires',
    'Antécédents de chirurgie oculaire et radiothérapie'
  ],
  symptoms: [
    'Baisse progressive et indolore de la vision d’un œil ou des deux',
    'Ternissement des couleurs, vision jaunâtre et voile comme à travers une vitre embuée',
    'Éblouissement et sensibilité à la lumière vive, halos autour des lumières la nuit',
    'Baisse de la vision nocturne et difficulté à conduire la nuit',
    'Changements répétés de correction de lunettes sans amélioration nette',
    'Diplopie monoculaire aux stades avancés'
  ],
  diagnosis: [
    'Examen à la lampe à fente pour évaluer le type et le degré d’opacification',
    'Mesure de l’acuité visuelle, fond d’œil et tonus oculaire',
    'Examen de la rétine (surtout en cas de diabète) avant la chirurgie',
    'Échographie oculaire en cas de baisse visuelle sévère',
    'Évaluation du retentissement fonctionnel sur la vie quotidienne et la conduite comme critère chirurgical'
  ],
  biomarkers: [
    { k: 'HbA1c et glycémie', v: 'Le diabète accélère la cataracte et influence les résultats chirurgicaux' },
    { k: 'Tonométrie', v: 'Éliminer un glaucome associé' },
    { k: 'Évaluation rétinienne', v: 'La rétinopathie diabétique modifie la prise en charge' },
    { k: 'Hémoglobine et glycémie avant chirurgie', v: 'Bilan indispensable avant l’intervention' }
  ],
  modern: [
    'La chirurgie est le seul traitement efficace ; elle est indiquée dès que la cataracte gêne les activités quotidiennes',
    'Phacoémulsification du cristallin avec implantation d’un cristallin artificiel — intervention simple, souvent réalisée en ambulatoire sur une journée',
    'Adaptation temporaire des lunettes aux stades précoces',
    'Prévention des chutes en attendant la chirurgie et éviction de la conduite nocturne',
    'Traitement de l’inflammation postopératoire par collyres et suivi des rares complications',
    'Se méfier des collyres « dissolvant la cataracte » — ils n’ont aucune réalité scientifique'
  ],
  traditional: [
    'Aucun traitement par les plantes ou l’alimentation ne dissout la cataracte — seule la chirurgie est efficace',
    'Lunettes de soleil anti-UV et arrêt du tabac ralentissent la progression',
    'Alimentation riche en antioxydants (légumes verts, fruits colorés, vitamines C et E) pour la prévention générale',
    'Bon éclairage pour la lecture et réduction de l’éblouissement en attendant l’opération',
    'Prudence : l’usage non encadré de collyres à base de plantes expose à l’infection et à la kératite'
  ],
  prevention: [
    'Protéger les yeux du soleil avec des lunettes de soleil',
    'Arrêt du tabac et contrôle du diabète',
    'Alimentation riche en antioxydants et en oméga-3',
    'Examens oculaires réguliers (annuels, surtout en cas de diabète)',
    'Éviter l’usage excessif de corticoïdes'
  ],
  recommendations: [
    'Ne pas attendre que la cataracte « mûrisse » comme on le disait autrefois — la chirurgie moderne est possible tôt dès qu’elle gêne la vie quotidienne',
    'Préparer son logement avec un meilleur éclairage et un rangement qui réduit le risque de chute pendant la baisse de vision',
    'En cas de diabète, faire contrôler la rétine avant et après la chirurgie',
    'Ne pas conduire en cas d’éblouissement nocturne intense ou de vision floue',
    'Connaître les signes postopératoires : douleur intense, perte visuelle brutale, rougeur croissante imposent une consultation d’urgence'
  ],
  redFlags: [
    'Douleur oculaire intense après la chirurgie avec dégradation de la vision ou rougeur marquée',
    'Perte visuelle brutale d’un œil avec douleur ou éblouissement intense (glaucome aigu ou décollement de rétine)',
    'Rougeur et douleur oculaires avec nausées, céphalées et halos (glaucome aigu — urgence)',
    'Flashs lumineux ou apparition brutale de nombreuses mouches volantes (suspicion de décollement de rétine)'
  ],
  keywords: ['cataracte', 'cristallin', 'vision', 'œil', 'flou', 'éblouissement', 'implant', 'opacification']
},
{
  id: 'glaucoma',
  name: 'Glaucome',
  prevalence: 'Touche environ 3–5 % des plus de 60 ans ; découvert chez la moitié des patients après une atteinte nerveuse avancée',
  overview: 'Neuropathie optique chronique le plus souvent liée à une élévation de la pression oculaire ou à une hypoperfusion du nerf optique, entraînant une perte progressive du champ visuel puis la cécité. On l’appelle le « voleur silencieux de la vue » car la vision centrale reste intacte jusqu’aux stades tardifs.',
  causes: [
    'Élévation de la pression oculaire par obstacle à l’écoulement de l’humeur aqueuse',
    'Glaucome à angle ouvert (le plus fréquent, progressif et silencieux) et à angle fermé (aigu et grave)',
    'Âge, antécédents familiaux, forte myopie, diabète et hypertension',
    'Corticoïdes (collyres ou voie générale) et traumatismes oculaires',
    'Glaucome à angle étroit chez les porteurs d’un œil de petite taille (risque avec certains médicaments)'
  ],
  symptoms: [
    'Souvent asymptomatique aux stades précoces — perte progressive de la vision périphérique (vision en tunnel)',
    'Difficulté à percevoir les objets sur les côtés et trébuchements sur les seuils',
    'Glaucome aigu à angle fermé : douleur oculaire intense, rougeur, halos colorés autour des lumières, nausées et vomissements',
    'Troubles de l’adaptation de l’œil à la lumière et éblouissement',
    'Peut se révéler par une baisse de la vision nocturne et, à terme, une perte progressive de la vision centrale'
  ],
  diagnosis: [
    'Mesure de la pression oculaire (normale 10–21 mmHg, mais elle peut être normale dans le glaucome)',
    'Fond d’œil et évaluation de la papille (rapport excavation/disque)',
    'Champ visuel (périmétrie) pour dépister la perte périphérique',
    'Tomographie par cohérence optique (OCT) de la couche des fibres nerveuses rétiniennes',
    'Pachymétrie cornéenne et gonioscopie',
    'Dépistage annuel après 40 ans en cas d’antécédents familiaux ou de diabète'
  ],
  biomarkers: [
    { k: 'Pression oculaire (tonométrie)', v: 'Facteur contrôlable ; l’objectif est fixé selon la sévérité de l’atteinte' },
    { k: 'Épaisseur cornéenne centrale', v: 'Influence la précision de la mesure de la pression oculaire' },
    { k: 'HbA1c et pression artérielle', v: 'Diabète et hypertension augmentent le risque d’atteinte nerveuse' },
    { k: 'Champ visuel et OCT', v: 'Indicateurs de suivi de l’atteinte et de son évolution' }
  ],
  modern: [
    'Collyres hypotonisants (analogues des prostaglandines comme le latanoprost — première intention, bêtabloquants, inhibiteurs de l’anhydrase carbonique, agonistes alpha)',
    'Laser : trabéculoplastie sélective (SLT) ou iridotomie laser dans le glaucome à angle fermé',
    'Chirurgie : trabéculectomie, tubes de drainage ou chirurgies mini-invasives en cas de non-réponse',
    'Glaucome aigu à angle fermé : urgence ophtalmologique — hypotonisants généraux et locaux, puis laser',
    'Observer les collyres à vie — la perte visuelle est irréversible mais peut être stoppée',
    'Suivi régulier de la pression oculaire et du champ visuel'
  ],
  traditional: [
    'Aucun traitement par les plantes ne remplace les collyres — l’observance prime sur tout traitement traditionnel',
    'Exercices de respiration, relaxation et activité physique modérée (peuvent abaisser légèrement la pression oculaire)',
    'Éviter de boire de grandes quantités de liquide en une seule fois et l’excès de caféine',
    'Alimentation riche en légumes verts (nitrates), oméga-3 et antioxydants',
    'Prudence : médicaments contre le rhume, antihistaminiques, anticholinergiques et collyres corticoïdes peuvent élever la pression oculaire ; dormir avec la tête légèrement surélevée',
    'Éviter le yoga inversé (poirier) et les exercices avec blocage respiratoire'
  ],
  prevention: [
    'Examen oculaire régulier après 40 ans, surtout en cas d’antécédents familiaux',
    'Contrôle du diabète et de la tension, arrêt du tabac',
    'Éviter les corticoïdes sans ordonnance, surtout en collyre',
    'Respecter les rendez-vous de suivi oculaire et de mesure de la pression',
    'Signaler immédiatement tout symptôme aigu'
  ],
  recommendations: [
    'Le collyre préserve la vision restante même s’il ne rend pas celle qui est perdue — ne jamais l’arrêter',
    'Apprendre la bonne technique d’instillation et comprimer le canal lacrymal pour réduire le passage systémique',
    'Prévenir tout médecin (cardiologue, gastro-entérologue, psychiatre) du glaucome — certains médicaments sont contre-indiqués',
    'Limiter café et thé en excès et éviter de boire un litre d’eau d’un coup',
    'Se faire accompagner lors des contrôles si l’audition ou la cognition sont faibles',
    'Garder la liste de ses médicaments dans son portefeuille'
  ],
  redFlags: [
    'Douleur oculaire intense avec rougeur, nausées, céphalées et halos lumineux (glaucome aigu — urgence ; la vue peut être perdue en quelques heures)',
    'Perte visuelle brutale ou voile noir masquant une partie du champ',
    'Rougeur intense et douleur avec vision trouble après l’utilisation de nouveaux collyres ou médicaments',
    'Nombreux flashs lumineux avec mouches volantes (décollement de rétine possible)'
  ],
  keywords: ['glaucome', 'pression oculaire', 'nerf optique', 'vision', 'œil', 'halos', 'champ visuel', 'collyre']
},
{
  id: 'amd',
  name: 'Dégénérescence maculaire liée à l’âge (DMLA)',
  prevalence: 'Première cause de perte de la vision centrale chez les plus de 65 ans dans les pays développés',
  overview: 'Dégradation progressive de la macula, responsable de la vision fine centrale (lecture, reconnaissance des visages), tandis que la vision périphérique est conservée. Deux formes : sèche (90 %, lente) et humide (rapide et grave, nécessitant un traitement urgent par injection intraoculaire).',
  causes: [
    'Vieillissement et facteurs génétiques',
    'Tabagisme (le facteur de risque modifiable le plus puissant)',
    'Obésité, carence en antioxydants alimentaires et exposition chronique à la lumière',
    'Hypertension, maladies cardiovasculaires et diabète',
    'Modifications vasculaires maculaires et formation de néovaisseaux anormaux (forme humide)'
  ],
  symptoms: [
    'Perte progressive de la vision centrale et des détails fins, avec conservation de la vision latérale',
    'Déformation des lignes droites (métamorphopsie)',
    'Tache sombre ou ombre centrale dans le champ visuel',
    'Difficulté à lire, à reconnaître les visages et à percevoir les couleurs',
    'Besoin d’une lumière plus forte pour lire et mauvaise adaptation à la lumière',
    'Forme humide : dégradation rapide en quelques jours à quelques semaines'
  ],
  diagnosis: [
    'Fond d’œil agrandi pour évaluer la macula et les dépôts jaunes (drusen)',
    'Test de la grille d’Amsler à domicile pour dépister les déformations visuelles',
    'Tomographie par cohérence optique (OCT) pour détecter liquide et néovaisseaux sous-rétiniens',
    'Angiographie fluorescéinique si nécessaire',
    'Examen oculaire annuel après 65 ans et en cas d’antécédents familiaux'
  ],
  biomarkers: [
    { k: 'Test de la grille d’Amsler', v: 'Outil domestique précoce pour repérer les déformations visuelles (forme humide)' },
    { k: 'OCT rétinienne', v: 'Met en évidence liquide, décollement et néovaisseaux témoignant de la forme humide' },
    { k: 'Pression artérielle, lipides et tabagisme', v: 'Facteurs de risque modifiables' },
    { k: 'Facteurs génétiques (CFH/ARMS2)', v: 'Intérêt de recherche dans certains cas sélectionnés' }
  ],
  modern: [
    'Forme sèche : pas de traitement curatif actuel ; compléments AREDS2 (vitamines C et E, zinc, cuivre, lutéine, zéaxanthine, oméga-3) pour certains stades',
    'Forme humide : injections intraoculaires d’anti-VEGF (ranibizumab, aflibercept, bévacizumab) toutes les 1 à 2 mois selon la réponse',
    'Photothérapie dynamique (PDT) ou laser dans des cas sélectionnés',
    'Adaptation aux déformations visuelles : aides visuelles grossissantes, éclairage intense et grands caractères',
    'Rééducation visuelle et appareils d’aide (loupes, E-scoop)',
    'Auto-surveillance hebdomadaire par grille d’Amsler pour détecter tôt le passage à la forme humide'
  ],
  traditional: [
    'Régime méditerranéen riche en légumes verts foncés (lutéine), poissons gras, huile d’olive et baies',
    'Antioxydants alimentaires : épinards, chou, brocoli, maïs jaune, œufs, agrumes',
    'Arrêt du tabac — réduit le risque de façon notable',
    'Oméga-3 (EPA/DHA) dans l’alimentation',
    'Éviter les plantes et collyres à base de plantes non validés',
    'Protéger les yeux du soleil avec des lunettes anti-UV'
  ],
  prevention: [
    'Arrêter de fumer à tout prix',
    'Régime méditerranéen riche en antioxydants et en oméga-3',
    'Poids sain, activité physique et contrôle de la tension et des lipides',
    'Examens oculaires réguliers et test d’Amsler à domicile',
    'Protection des yeux contre le soleil'
  ],
  recommendations: [
    'Utiliser la grille d’Amsler chaque semaine : toute déformation ou nouvelle tache impose une consultation immédiate chez l’ophtalmologue',
    'La perte centrale n’est pas une fatalité — traiter tôt la forme humide préserve la vision pendant des années',
    'Prévoir un éclairage direct et puissant pour lire et ne pas hésiter à utiliser des loupes',
    'Les précautions anti-chutes sont importantes car la vision périphérique seule ne suffit pas à l’équilibre',
    'Consulter si les lunettes doivent être changées souvent sans amélioration',
    'Bénéficier d’un soutien psychologique — la perte de la vision centrale peut provoquer une dépression à prendre en charge'
  ],
  redFlags: [
    'Modification brutale des lignes (déformation) ou apparition d’une nouvelle tache sombre — consulter immédiatement l’ophtalmologue',
    'Dégradation rapide de la vision centrale en quelques jours',
    'Flashs ou apparition brutale de nombreuses mouches volantes avec perte visuelle (décollement de rétine possible)',
    'Douleur oculaire aiguë avec perte visuelle (glaucome aigu ou inflammation)'
  ],
  keywords: ['DMLA', 'macula', 'rétine', 'vision centrale', 'AMD', 'Amsler', 'injection oculaire', 'métamorphopsie']
},
{
  id: 'hearing-loss',
  name: 'Presbyacousie (baisse de l’audition liée à l’âge)',
  prevalence: 'Touche un tiers des plus de 65 ans et la moitié des plus de 85 ans',
  overview: 'Déclin progressif de l’audition avec l’âge, surtout sur les fréquences aiguës, gênant la compréhension de la parole dans le bruit. Le retentissement ne se limite pas à l’audition : isolement, dépression, démence et risque de chute y sont associés ; les appareils auditifs modernes améliorent nettement la qualité de vie.',
  causes: [
    'Dégénérescence des cellules ciliées cochléaires et des nerfs auditifs avec l’âge',
    'Exposition chronique au bruit professionnel ou environnemental',
    'Bouchon de cérumen accumulé et otites/inflammations chroniques',
    'Médicaments ototoxiques : certains aminoglycosides et diurétiques de l’anse',
    'Autres causes : diabète, maladies cardiovasculaires, tabagisme et hérédité'
  ],
  symptoms: [
    'Baisse progressive de l’audition des deux oreilles, surtout sur les fréquences aiguës',
    'Difficulté à comprendre la parole, surtout dans le bruit ou en groupe, et fait répéter les interlocuteurs',
    'La parole semble « étouffée » avec confusion entre lettres proches',
    'Monter le volume de la télévision et acouphènes',
    'Isolement social et fatigue lors des échanges',
    'Signes associés : légers vertiges ou sensation de plénitude d’oreille'
  ],
  diagnosis: [
    'Dépistage initial de l’audition (test du chuchotement ou audiomètre portable)',
    'Audiométrie tonale et vocale — examen de référence',
    'Otoscopie pour éliminer un bouchon de cérumen ou une inflammation',
    'Distinction entre surdité de transmission (cérumen, otite) et surdité de perception (nerf) par le test de Rinne et l’audiométrie',
    'Éliminer d’autres causes en cas de surdité asymétrique : IRM pour rechercher un schwannome vestibulaire'
  ],
  biomarkers: [
    { k: 'Audiométrie tonale', v: 'Référence pour quantifier la perte auditive et son type' },
    { k: 'TSH', v: 'Hypothyroïdie associée' },
    { k: 'Glycémie, HbA1c et lipides', v: 'Les maladies vasculaires retentissent sur l’oreille interne' },
    { k: 'Vitamine B12', v: 'Sa carence pourrait être liée à la baisse d’audition et aux acouphènes' }
  ],
  modern: [
    'Appareils auditifs numériques programmés par un audioprothésiste — traitement le plus efficace pour la réadaptation fonctionnelle',
    'Retrait du cérumen accumulé (par des méthodes sûres au cabinet)',
    'Aides à l’écoute (boucles magnétiques, systèmes FM) dans les activités sociales',
    'Implant cochléaire pour certains patients atteints de surdité profonde',
    'Éviter le bruit et protéger l’audition restante',
    'Apprentissage de la lecture labiale et du soutien par l’orthophonie'
  ],
  traditional: [
    'Traiter le bouchon de cérumen en douceur par des gouttes émollientes uniquement — ne jamais introduire de coton-tige dans l’oreille',
    'Se méfier des « huiles et gouttes à base de plantes » dans l’oreille — elles peuvent provoquer infections et surdité',
    'Limiter la caféine, les sons forts et le tabac',
    'Privilégier un bon éclairage et un face-à-face lors des échanges',
    'Une alimentation riche en antioxydants peut soutenir la prévention générale'
  ],
  prevention: [
    'Éviter le bruit intense et protéger l’audition par bouchons ou protections auditives',
    'Ne pas utiliser de coton-tige dans le conduit auditif',
    'Suivi annuel de l’audition chez le sujet âgé et traitement régulier du cérumen',
    'Réduire autant que possible les médicaments ototoxiques',
    'Contrôle du diabète et de la tension, arrêt du tabac'
  ],
  recommendations: [
    'Ne pas considérer la baisse d’audition comme « normale » — le dépistage est simple et l’appareil transforme la vie',
    'Face à une personne malentendante : se placer dans un bon éclairage, la regarder, parler clairement et lentement, sans crier fort',
    'Réduire le bruit de fond (éteindre la télévision, le ventilateur) pendant une conversation',
    'Aider à réduire l’isolement et la dépression liés à la surdité',
    'Ne pas nettoyer ses oreilles avec des coton-tiges ou des épingles',
    'Consulter un ORL en cas d’acouphène nouveau ou de baisse d’audition d’une seule oreille'
  ],
  redFlags: [
    'Perte auditive brutale d’une oreille en quelques heures (urgence auditive — traitement immédiat nécessaire)',
    'Acouphène intense récent, asymétrique, avec troubles de l’équilibre',
    'Douleur d’oreille intense avec écoulement et fièvre (otite externe ou moyenne)',
    'Baisse d’audition avec vertiges intenses ou vision double (origine neurologique)'
  ],
  keywords: ['audition', 'surdité', 'appareil auditif', 'acouphène', 'presbyacousie', 'oreille', 'cérumen', 'communication']
},
{
  id: 'vertigo',
  name: 'Vertige et vertige positionnel paroxystique bénin (VPPB)',
  prevalence: 'Cause la plus fréquente de vertige chez le sujet âgé ; augmente après 60 ans, surtout chez les femmes',
  overview: 'Le vertige est une illusion de rotation ; sa cause la plus fréquente chez le sujet âgé est le VPPB, dû au déplacement de cristaux de calcium dans les canaux de l’oreille interne. Les crises, brèves et très intenses, surviennent aux changements de position de la tête et disparaissent généralement seules, mais elles augmentent le risque de chute ; les manœuvres de repositionnement sont efficaces et rapides.',
  causes: [
    'Déplacement d’otolithes dans les canaux semi-circulaires (VPPB), surtout au lever ou en se retournant dans le lit',
    'Névrite vestibulaire ou labyrinthite (après une infection virale)',
    'Maladie de Ménière (vertige avec acouphènes et baisse d’audition)',
    'Médicaments ototoxiques ou hypoperfusion de l’oreille interne',
    'Causes centrales : AVC, AIT, migraine vestibulaire, médicaments',
    'Hypotension orthostatique, déshydratation et troubles du rythme (provoquent plutôt des étourdissements que de vrais vertiges)'
  ],
  symptoms: [
    'Sensation de rotation ou d’inclinaison du sol, durant de quelques secondes à une minute, déclenchée par un changement de position de la tête',
    'Nausées et vomissements dans les crises sévères, et mouvements oculaires involontaires (nystagmus)',
    'Vertige précédant ou accompagnant le retournement dans le lit, la position allongée ou le regard vers le haut',
    'Troubles de l’équilibre, chutes et tendance à dévier en marchant',
    'Signes de Ménière : acouphènes, baisse d’audition fluctuante et plénitude d’oreille',
    'Signes d’alerte centraux : céphalée intense, vision double, trouble de la parole, faiblesse d’un membre'
  ],
  diagnosis: [
    'Test de Dix-Hallpike et test du retournement (Roll test) pour diagnostiquer le VPPB et identifier le canal atteint',
    'Examen neurologique complet, examen de l’oreille et examen oculaire (nystagmus)',
    'Audiométrie et bilan de l’oreille interne en cas de suspicion de Ménière ou de labyrinthite',
    'Épreuve d’hypotension orthostatique pour éliminer une hypotension et une hypotension iatrogène',
    'ECG et imagerie cérébrale (IRM) en présence de signes centraux ou d’un vertige continu'
  ],
  biomarkers: [
    { k: 'Pression artérielle assis puis debout', v: 'Éliminer une hypotension orthostatique responsable d’étourdissements' },
    { k: 'Hémoglobine et sodium', v: 'Anémie et troubles ioniques sont des causes fréquentes d’étourdissements' },
    { k: 'Glycémie et HbA1c', v: 'L’hypoglycémie et l’hyperglycémie se manifestent par des étourdissements' },
    { k: 'TSH', v: 'Les troubles thyroïdiens peuvent contribuer' },
    { k: 'Vitamine B12 et vitamine D', v: 'Leurs carences affaiblissent l’équilibre et les nerfs' }
  ],
  modern: [
    'VPPB : manœuvres de repositionnement (Epley, Semont, Barbecue) — efficaces dans la majorité des cas en une ou deux séances',
    'Vertige aigu sévère : antivertigineux (mécizine, bétahistine) sur une durée très courte + antiémétiques ; éviter l’usage prolongé qui gêne la compensation',
    'Rééducation vestibulaire — grande efficacité après le vertige aigu pour prévenir la peur et les chutes',
    'Ménière : régime pauvre en sel, diurétique léger et traitements sélectionnés',
    'Traitement de la cause : urgence en cas d’AVC ou d’AIT, révision des médicaments ototoxiques',
    'Prévention immédiate des chutes (appuis, éclairage, ralentissement des mouvements)'
  ],
  traditional: [
    'Exercices de compensation vestibulaire et exercices de Brandt-Daroff à domicile après diagnostic de VPPB',
    'Gingembre (infusion légère), camomille et menthe pour soulager les nausées associées',
    'Mouvement doux, lever progressif par étapes et éviter de s’allonger brusquement',
    'Régime pauvre en sel en cas de Ménière et modération de la caféine et de l’alcool',
    'Prudence : les plantes « anti-vertige » inconnues peuvent provoquer somnolence et hypotension ; le vertige n’est pas une raison de s’aliter longuement'
  ],
  prevention: [
    'Se lever progressivement du lit (une minute allongé, une minute assis, puis debout avec appui)',
    'Manœuvres d’Epley à domicile sur consigne médicale en cas de VPPB récidivant',
    'Prévention des chutes, veilleuses et barres d’appui dans la salle de bain',
    'Révision des médicaments responsables (antihypertenseurs, sédatifs, aminoglycosides)',
    'Contrôle de la tension et du diabète et apports liquidiens suffisants'
  ],
  recommendations: [
    'Le test de Dix-Hallpike identifie le type de vertige et traite le VPPB par une manœuvre brève — pas besoin de médicament au long cours',
    'Éviter les mouvements brusques de la tête et les flexions profondes après la manœuvre de repositionnement ou d’Epley',
    'Surélever légèrement la tête avec des oreillers les premiers jours',
    'Attention aux sédatifs antivertigineux au long cours — ils gênent la compensation vestibulaire et augmentent les chutes',
    'Si le vertige dure longtemps avec des signes neurologiques, appeler les secours (AVC possible)',
    'Consulter un spécialiste ORL de l’équilibre ou un kinésithérapeute vestibulaire'
  ],
  redFlags: [
    'Vertige avec faiblesse d’un membre, trouble de la parole, vision double ou dysphagie (AVC possible — urgence)',
    'Vertige intense continu, non modifié par la position, durant des heures avec vomissements sévères',
    'Perte de connaissance, douleur thoracique ou palpitations avec les étourdissements (origine cardiovasculaire)',
    'Céphalée intense brutale et inhabituelle avec vertige'
  ],
  keywords: ['vertige', 'étourdissement', 'VPPB', 'BPPV', 'Epley', 'équilibre', 'oreille interne', 'nausées', 'chute']
}
);
