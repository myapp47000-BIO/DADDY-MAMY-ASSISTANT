/* Maladies respiratoires — version française */
window.GERI_DISEASES_FR = window.GERI_DISEASES_FR || [];
window.GERI_DISEASES_FR.push(
{
  id: 'copd',
  name: 'Bronchopneumopathie chronique obstructive',
  prevalence: 'Touche environ 10–15 % des plus de 65 ans ; plus fréquente chez les fumeurs',
  overview: 'Maladie pulmonaire chronique caractérisée par une obstruction partielle et irréversible des voies aériennes (bronchite chronique et emphysème), généralement liée au tabagisme. Chez le sujet âgé, elle s’associe aux maladies cardiovasculaires, à l’ostéoporose et à la sarcopénie, et les exacerbations sévères sont plus fréquentes.',
  causes: [
    'Tabagisme (90 % des cas) et tabagisme passif',
    'Pollution de l’air intérieur (combustibles de biomasse, charbon) et professionnelle (poussières et vapeurs)',
    'Déficit héréditaire en alpha-1 antitrypsine (rare)',
    'Infections respiratoires répétées dans l’enfance et au grand âge',
    'Facteurs liés à l’âge : perte d’élasticité pulmonaire et baisse de l’immunité'
  ],
  symptoms: [
    'Toux chronique avec expectorations la plupart des jours de l’année, plus de 3 mois par an pendant 2 ans',
    'Dyspnée progressive, d’abord à l’effort puis permanente',
    'Sifflements dans la poitrine et infections respiratoires répétées',
    'Fatigue, perte de poids et faiblesse musculaire (sarcopénie associée)',
    'Exacerbation aiguë : aggravation de la dyspnée, de la toux et des expectorations, ou purulence des crachats',
    'Signes avancés : cyanose, hippocratisme digital, œdème des pieds (cœur pulmonaire), confusion (rétention de CO2)'
  ],
  diagnosis: [
    'Épreuves fonctionnelles respiratoires (spirométrie) : rapport VEMS/CVF < 0,70 après bronchodilatateur confirmant l’obstruction',
    'Classification de la sévérité selon le VEMS % théorique (GOLD 1–4), évaluation des symptômes (mMRC/CAT) et du nombre d’exacerbations',
    'Radiographie thoracique et TDM pour évaluer l’emphysème et éliminer un cancer',
    'Saturation en oxygène et gaz du sang en cas de sévérité ou de suspicion d’insuffisance respiratoire',
    'Dosage de l’alpha-1 antitrypsine en cas de début précoce ou d’antécédents familiaux'
  ],
  biomarkers: [
    { k: 'Gaz du sang artériel PaO2/PaCO2', v: 'Évaluation de l’insuffisance respiratoire et indication d’oxygénothérapie à domicile' },
    { k: 'Hémoglobine et hématocrite', v: 'Leur élévation (polyglobulie) traduit une hypoxie chronique ; une anémie peut être associée' },
    { k: 'Albumine et protides', v: 'État nutritionnel et faiblesse musculaire' },
    { k: 'CRP et procalcitonine', v: 'Distinction entre exacerbation virale et bactérienne si nécessaire' },
    { k: 'BNP', v: 'Différenciation avec une insuffisance cardiaque chronique ou associée' },
    { k: 'Vitamine D et calcium', v: 'Prévention de l’ostéoporose liée aux corticoïdes' }
  ],
  modern: [
    'Arrêt du tabac — l’intervention la plus efficace pour ralentir le déclin de la fonction pulmonaire',
    'Bronchodilatateurs inhalés de longue durée (LAMA/LABA) : base du traitement ; les corticoïdes inhalés ne sont utilisés que sur indication (exacerbations répétées, hyperéosinophilie)',
    'Triple association inhalée (LAMA+LABA+CSI) pour certaines formes sévères, avec surveillance du risque de pneumonie',
    'Oxygénothérapie de longue durée à domicile si PaO2 ≤ 55 mmHg ou saturation ≤ 88 % (au moins 15 heures par jour)',
    'Réadaptation respiratoire : exercices respiratoires, endurance et renforcement musculaire',
    'Traitement de l’exacerbation : bronchodilatateurs, corticoïdes de courte durée, antibiotiques en cas de crachats purulents, oxygène à objectif contrôlé (88–92 %)',
    'Vaccinations : grippe chaque année, pneumocoque, COVID-19 et vaccins adaptés à l’âge'
  ],
  traditional: [
    'Exercices de respiration lente lèvres pincées (pursed-lip) et respiration diaphragmatique plusieurs fois par jour',
    'Arrêt du tabac par tous les moyens disponibles et éloignement des fumées de cuisson et de combustion',
    'Alimentation riche en protéines et en légumes colorés, avec des repas petits et fréquents pour ne pas comprimer le diaphragme',
    'Gingembre, thé vert et curcuma comme anti-inflammatoires d’appoint modérés',
    'Prudence : les plantes « expectorantes » inconnues peuvent provoquer un bronchospasme ou des interactions avec les méthylxanthines ; éviter l’encens et les fumées',
    'Relaxation, gestion de l’effort et répartition des activités quotidiennes'
  ],
  prevention: [
    'Arrêt du tabac et éviction du tabagisme passif',
    'Vaccinations annuelles contre la grippe, le pneumocoque et la COVID-19',
    'Amélioration de la qualité de l’air intérieur, aération et éloignement des irritants',
    'Réadaptation respiratoire et apprentissage de la technique correcte des inhalateurs',
    'Activité physique régulière et alimentation saine'
  ],
  recommendations: [
    'Apprendre la bonne technique d’inhalation : agiter l’inhalateur, vider les poumons, inspirer en déclenchant, retenir la respiration 10 secondes',
    'Utiliser une chambre d’inhalation (spacer) avec les inhalateurs pour améliorer l’administration chez le sujet âgé',
    'Ne pas utiliser d’oxygène à haut débit en cas de rétention de CO2 — suivre strictement les consignes',
    'Connaître son plan d’action personnel : quand augmenter les doses et quand appeler le médecin',
    'Éviter l’air froid et pollué et les infections en respectant les vaccins et le lavage des mains',
    'En cas de somnolence excessive ou de confusion, demander immédiatement de l’aide (signe de rétention de CO2)'
  ],
  redFlags: [
    'Exacerbation sévère : dyspnée non soulagée par l’inhalateur, lèvres bleues, confusion ou somnolence',
    'Fièvre élevée avec crachats purulents et toux intense',
    'Douleur thoracique ou palpitations inhabituelles',
    'Arrêts respiratoires pendant le sommeil avec céphalées matinales'
  ],
  keywords: ['BPCO', 'COPD', 'obstruction pulmonaire', 'dyspnée', 'toux chronique', 'emphysème', 'inhalateur']
},
{
  id: 'pneumonia',
  name: 'Pneumonie du sujet âgé',
  prevalence: 'Très fréquente en hiver ; l’une des principales causes de décès et d’hospitalisation chez le sujet âgé',
  overview: 'Infection du parenchyme pulmonaire (virale ou bactérienne) qui frappe durement le sujet âgé en raison du déclin immunitaire, de la toux et de la déglutition altérées. Les symptômes classiques (fièvre, douleur thoracique) peuvent manquer, laissant place à un délire, une chute ou un malaise général : c’est pourquoi on l’appelle « l’ennemi caché ».',
  causes: [
    'Pneumocoque (Streptococcus pneumoniae), Haemophilus et Mycoplasma',
    'Virus de la grippe, virus respiratoire syncytial (VRS) et COVID-19',
    'Inhalation buccale (fausse route en cas de troubles de la déglutition), surtout après un AVC ou dans la démence',
    'Infections acquises à l’hôpital ou en institution (germes résistants)',
    'Facteurs de risque : BPCO, diabète, insuffisance cardiaque, tabagisme, dénutrition et immunodépression'
  ],
  symptoms: [
    'Chez le sujet âgé, la fièvre élevée peut manquer — tableau de torpeur, de délire et de chute',
    'Toux avec expectorations (parfois absentes en cas de déshydratation), dyspnée, tachypnée',
    'Douleur thoracique à type de point de côté, sueurs, frissons, fatigue intense et perte d’appétit',
    'Signes de gravité : respiration superficielle rapide, cyanose, hypotension, confusion mentale',
    'Douleurs abdominales, nausées et dénutrition peuvent masquer une pneumonie chez le sujet âgé'
  ],
  diagnosis: [
    'Examen clinique : tachypnée (> 24/min), tachycardie, désaturation et crépitants localisés',
    'Radiographie thoracique (face et profil) ou TDM thoracique pour mettre en évidence le foyer pulmonaire',
    'Mesure de la saturation en oxygène et de la SpO2',
    'Bilan sanguin : numération, CRP, procalcitonine, fonction rénale, ionogramme, glycémie',
    'Cultures de crachats et hémocultures en cas de sévérité ou d’hospitalisation, tests viraux en cas de suspicion',
    'Évaluation de la gravité (CURB-65 : confusion, urée, fréquence respiratoire, pression artérielle, âge ≥ 65 ans) pour décider du lieu de traitement'
  ],
  biomarkers: [
    { k: 'CRP et procalcitonine', v: 'Marqueurs de l’inflammation ; aident à distinguer bactérien et viral et à guider l’antibiothérapie' },
    { k: 'Leucocytes', v: 'Peuvent être élevés ou abaissés en cas d’infection sévère' },
    { k: 'Saturation en oxygène et gaz du sang', v: 'Évaluation de l’insuffisance respiratoire et adaptation de l’oxygénothérapie' },
    { k: 'Urée, créatinine et sodium', v: 'Composantes du score CURB-65 et de la fonction rénale' },
    { k: 'Glycémie', v: 'Le déséquilibre glycémique est fréquent pendant l’infection et doit être contrôlé' }
  ],
  modern: [
    'Antibiothérapie probabiliste précoce dans les 4 heures suivant le diagnostic (amoxicilline/acide clavulanique ou céphalosporine + macrolide selon la sévérité), secondairement adaptée aux cultures',
    'Traitement symptomatique : oxygène contrôlé, hydratation intraveineuse prudente, bronchodilatateurs si BPCO associée',
    'Antibiothérapie intraveineuse et hospitalisation pour les patients remplissant les critères CURB-65 ou présentant une hypoxémie',
    'Grippe : oseltamivir précoce dans les cas confirmés ou suspects',
    'Prévention par la vaccination après la guérison et discussion des vaccins recommandés'
  ],
  traditional: [
    'Repos, boissons chaudes et miel (une cuillère) avec du citron pour adoucir la gorge',
    'Soupe chaude, gingembre et ail dans l’alimentation pour soutenir l’immunité (ne remplacent pas l’antibiotique lorsqu’il est indiqué)',
    'Cataplasmes chauds sur la poitrine pour soulager la douleur et la congestion',
    'Bonne aération du domicile et éviction du tabac et des contacts rapprochés pendant l’infection',
    'Prudence : les plantes ne guérissent pas une pneumonie bactérienne — retarder le traitement met la vie du sujet âgé en danger'
  ],
  prevention: [
    'Vaccin antigrippal annuel, vaccin antipneumococcique (PCV) et vaccins viraux selon les recommandations',
    'Lavage fréquent des mains et éviction des contacts malades (rhume, grippe)',
    'Arrêt du tabac, traitement de la BPCO et contrôle du diabète',
    'Bonne alimentation, activité physique et correction de la carence en vitamine D',
    'Soins bucco-dentaires et prévention des fausses routes en cas de troubles de la déglutition',
    'Améliorer l’aération du logement et éviter l’encens, les fumées et le tabac'
  ],
  recommendations: [
    'Tout sujet âgé présentant un délire, une torpeur ou une chute brutale doit être examiné afin de rechercher une pneumonie — la fièvre peut être absente',
    'Ne pas prendre d’antibiotique sans évaluation médicale ; une infection virale n’en nécessite pas',
    'Respecter toute la durée de l’antibiothérapie et ne pas l’interrompre à la première amélioration',
    'Surveiller la respiration, la coloration et l’état de conscience, surtout en cas de maladie chronique',
    'Assurer des apports liquidiens suffisants et une alimentation légère, riche en calories et servie chaude',
    'Consulter rapidement en cas de tachypnée, de lèvres bleutées ou de baisse de la conscience'
  ],
  redFlags: [
    'Tachypnée sévère (> 30/min), saturation en oxygène < 90 % ou cyanose',
    'Confusion, délire, hypotension ou impossibilité de parler par phrases complètes',
    'Douleur thoracique intense, vomissements persistants ou impossibilité de prendre le traitement par voie orale',
    'Coloration bleutée des lèvres ou des extrémités, ou frissons avec tremblements intenses'
  ],
  keywords: ['pneumonie', 'poumon', 'toux', 'expectorations', 'fièvre', 'pneumonia', 'infection respiratoire']
},
{
  id: 'sleep-apnea',
  name: 'Apnées obstructives du sommeil',
  prevalence: 'Touche environ 20–30 % des sujets âgés et reste diagnostiquée chez moins de 20 % d’entre eux',
  overview: 'Pauses respiratoires répétées pendant le sommeil dues à l’obstruction des voies aériennes supérieures, provoquant une hypoxie intermittente et des micro-éveils. Chez le sujet âgé, elles sont associées à l’hypertension résistante, à la fibrillation atriale, à l’AVC et à la démence, mais le ronflement peut être moins marqué avec l’âge.',
  causes: [
    'Hypotonie des muscles du pharynx, surpoids et accumulation de graisse autour du cou',
    'Baisse du tonus des muscles des voies aériennes pendant le sommeil, surtout en position allongée',
    'Hypertrophie des amygdales ou de la langue, déviation de la cloison nasale (causes obstructives)',
    'Alcool, somnifères et sédatifs qui relâchent les muscles',
    'Cou court et modifications squelettiques maxillo-faciales'
  ],
  symptoms: [
    'Ronflement fort et intermittent avec pauses respiratoires remarquées par l’entourage (gasps)',
    'Somnolence diurne excessive (endormissement en lisant ou devant la télévision) et céphalées matinales',
    'Bouche sèche au réveil, étouffements nocturnes et nycturie',
    'Insomnie, sommeil fragmenté, difficultés de concentration, irritabilité et troubles de la mémoire',
    'Hypertension résistante au traitement ou peu contrôlée le matin',
    'Risque accru de fibrillation atriale, d’AVC et d’infarctus du myocarde'
  ],
  diagnosis: [
    'Échelle de somnolence d’Epworth (ESS) et score STOP-BANG pour évaluer le risque',
    'Polygraphie ou polysomnographie à domicile ou en laboratoire : index d’apnées-hypopnées (IAH) ≥ 5 avec symptômes, ou ≥ 15 sans symptômes',
    'Mesure du tour de cou et examen de la bouche, du nez et de la gorge',
    'ECG et évaluation de la pression artérielle en cas de suspicion de complications'
  ],
  biomarkers: [
    { k: 'Gaz du sang artériel le matin', v: 'La PaCO2 peut être élevée dans les formes sévères' },
    { k: 'Hémoglobine et hématocrite', v: 'Possibilité de polyglobulie secondaire à l’hypoxie chronique' },
    { k: 'TSH', v: 'L’hypothyroïdie fait prendre du poids et aggrave le ronflement' },
    { k: 'Glycémie et HbA1c', v: 'Les apnées du sommeil déséquilibrent le contrôle du diabète' },
    { k: 'Créatinine et DFG (eGFR)', v: 'Effet de l’hypoxie intermittente sur les reins' }
  ],
  modern: [
    'La ventilation en pression positive continue (CPAP ou PPC) est le traitement le plus efficace ; elle exige observance et suivi',
    'Orthèses d’avancée mandibulaire comme option alternative dans les formes légères ou mal tolérées',
    'Perte de poids, activité physique et changement de position de sommeil (dormir sur le côté)',
    'Éviter totalement l’alcool, les somnifères et les sédatifs avant le coucher',
    'Traitement des causes obstructives nasales et maxillaires et chirurgie sélectionnée dans les cas appropriés',
    'Surveillance attentive de la pression artérielle, du diabète et de la fibrillation atriale après l’instauration de la PPC'
  ],
  traditional: [
    'Exercices de sommeil latéral et réduction de la position sur le dos',
    'Éloignement de l’alcool et des somnifères — l’une des mesures préventives les plus importantes',
    'Exercices oropharyngés pouvant atténuer un ronflement léger',
    'Perte de poids par le régime et l’activité physique quotidienne',
    'Éviter les huiles essentielles fortement sédatives et les somnifères à base de plantes qui relâchent les muscles'
  ],
  prevention: [
    'Maintenir un poids sain et un tour de cou inférieur à 43 cm',
    'Arrêt du tabac et éviction de l’alcool et des somnifères avant le coucher',
    'Sommeil latéral et hygiène de sommeil régulière',
    'Traitement de l’obstruction nasale et des allergies, équilibrage de la thyroïde',
    'Dépistage précoce en cas de ronflement avec somnolence diurne ou hypertension résistante'
  ],
  recommendations: [
    'Un ronflement avec pauses respiratoires et somnolence diurne impose une étude du sommeil — ne pas le négliger',
    'Sous PPC, respecter la période d’adaptation et signaler au médecin les problèmes (sécheresse, fuites, pression excessive)',
    'Ne pas prendre de sédatifs ni de somnifères en cas d’apnées du sommeil suspectées',
    'Dormir sur le côté avec un oreiller confortable pour la nuque',
    'Surveiller et noter la tension artérielle le matin, car elle peut être typiquement élevée',
    'Informer le cardiologue et le neurologue si l’on souffre de ce trouble'
  ],
  redFlags: [
    'Somnolence diurne sévère ou endormissement au volant',
    'Pauses respiratoires observées pendant le sommeil avec cyanose ou suffocation',
    'Céphalées matinales intenses avec nausées et confusion',
    'Palpitations, douleur thoracique ou dyspnée brutale pendant la nuit'
  ],
  keywords: ['ronflement', 'apnées du sommeil', 'sommeil', 'OSA', 'sleep apnea', 'CPAP', 'PPC', 'somnolence diurne']
}
);
