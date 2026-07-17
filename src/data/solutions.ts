import borneEthylotest from '@/assets/solutions/borne-ethylotest.jpg';
import formationVr from '@/assets/solutions/formation-vr.jpg';
import elearningAlcool from '@/assets/solutions/elearning-alcool.jpg';
import auditSecurite from '@/assets/solutions/audit-securite.jpg';
import capsulesVideo from '@/assets/solutions/capsules-video.jpg';
import gestionIncidents from '@/assets/solutions/gestion-incidents.jpg';
import bienEtre from '@/assets/solutions/bien-etre.jpg';
import conformite from '@/assets/solutions/conformite.jpg';
import ethylotestEvent from '@/assets/solutions/ethylotest-event.jpg';
import dashboardPrevention from '@/assets/solutions/dashboard-prevention.jpg';
import coachingSecurite from '@/assets/solutions/coaching-securite.jpg';
import analysePredictive from '@/assets/solutions/analyse-predictive.jpg';

export interface Solution {
  id: string;
  name: string;
  slug: string;
  problemSolved: string;
  shortDescription: string;
  longDescription: string;
  mainBenefit: string;
  benefits: string[];
  format: 'vidéo' | 'borne' | 'formation' | 'e-learning' | 'accompagnement' | 'audit';
  secteurs: string[];
  problematiques: string[];
  niveauRisque: 'faible' | 'moyen' | 'élevé';
  imageUrl: string;
  videoUrl?: string;
  caseStudy?: {
    client: string;
    challenge: string;
    result: string;
    metrics: string[];
  };
  faq: { question: string; answer: string }[];
  priceRange: string;
  relevanceTags: string[];
  featured?: boolean;
  implementationSteps?: string[];
}

export interface Sector {
  id: string;
  name: string;
  icon: string;
  description: string;
  solutionCount: number;
}

export interface Testimonial {
  id: string;
  company: string;
  author: string;
  role: string;
  quote: string;
  logoPlaceholder: string;
  rating: number;
}

export interface ContentItem {
  id: string;
  title: string;
  excerpt: string;
  type: 'vidéo' | 'webinaire' | 'article';
  theme: string;
  secteur: string;
  niveau: 'débutant' | 'intermédiaire' | 'avancé';
  thumbnailUrl: string;
  duration?: string;
  date: string;
}

export const sectors: Sector[] = [
  { id: 'transport', name: 'Transport & Logistique', icon: '🚛', description: 'Solutions pour flottes et chauffeurs', solutionCount: 8 },
  { id: 'construction', name: 'Construction & BTP', icon: '🏗️', description: 'Sécurité sur chantier et conformité', solutionCount: 6 },
  { id: 'industrie', name: 'Industrie & Production', icon: '🏭', description: 'Prévention en environnement industriel', solutionCount: 7 },
  { id: 'sante', name: 'Santé & Social', icon: '🏥', description: 'Protection du personnel soignant', solutionCount: 5 },
  { id: 'collectivites', name: 'Collectivités', icon: '🏛️', description: 'Solutions pour le secteur public', solutionCount: 4 },
  { id: 'horeca', name: 'Horeca & Événementiel', icon: '🍽️', description: 'Gestion des risques en restauration', solutionCount: 5 },
];

export const solutions: Solution[] = [
  {
    id: '1',
    name: 'Borne Éthylotest Connectée',
    slug: 'borne-ethylotest-connectee',
    problemSolved: 'Contrôle alcool avant prise de poste',
    shortDescription: 'Borne de dépistage alcool autonome, connectée et traçable pour sécuriser vos accès.',
    longDescription: 'Notre borne éthylotest connectée permet un contrôle systématique et anonyme de l\'alcoolémie avant chaque prise de poste. Installée aux points d\'accès stratégiques, elle garantit la conformité réglementaire tout en préservant la dignité des collaborateurs.',
    mainBenefit: 'Réduction de 85% des incidents liés à l\'alcool',
    benefits: ['Contrôle anonyme et non-invasif', 'Données en temps réel sur dashboard', 'Maintenance prédictive incluse'],
    format: 'borne',
    secteurs: ['transport', 'construction', 'industrie'],
    problematiques: ['alcool', 'securite', 'conformite'],
    niveauRisque: 'élevé',
    imageUrl: borneEthylotest,
    implementationSteps: ['Audit des points d\'accès', 'Installation et calibration', 'Formation des référents', 'Mise en service et suivi'],
    caseStudy: {
      client: 'TransLog SA',
      challenge: 'Incidents récurrents liés à l\'alcool dans une flotte de 200 chauffeurs',
      result: 'Zéro incident alcool en 18 mois',
      metrics: ['-85% incidents', '200 chauffeurs protégés', 'ROI en 6 mois'],
    },
    faq: [
      { question: 'Comment fonctionne la borne ?', answer: 'Le collaborateur souffle dans un embout jetable. Le résultat s\'affiche en 10 secondes. En cas de résultat positif, l\'accès est bloqué automatiquement.' },
      { question: 'Les données sont-elles anonymes ?', answer: 'Oui, la borne peut fonctionner en mode anonyme. Seules les statistiques agrégées sont transmises au dashboard.' },
      { question: 'Quelle maintenance est nécessaire ?', answer: 'La maintenance préventive est incluse dans le contrat. Un technicien intervient trimestriellement.' },
    ],
    priceRange: '250 - 450 €/mois',
    relevanceTags: ['alcool', 'securite', 'conformite'],
    featured: true,
  },
  {
    id: '2',
    name: 'Formation Sécurité Immersive VR',
    slug: 'formation-securite-vr',
    problemSolved: 'Sensibilisation aux risques professionnels',
    shortDescription: 'Formation en réalité virtuelle pour une sensibilisation impactante aux risques du terrain.',
    longDescription: 'Plongez vos équipes dans des scénarios réalistes grâce à la réalité virtuelle. Cette formation immersive marque les esprits et ancre durablement les bons réflexes sécurité.',
    mainBenefit: '3x plus de rétention qu\'une formation classique',
    benefits: ['Scénarios personnalisés par métier', 'Mesure de la compréhension en temps réel', 'Déployable sur site en une journée'],
    format: 'formation',
    secteurs: ['construction', 'industrie'],
    problematiques: ['securite', 'formation'],
    niveauRisque: 'élevé',
    imageUrl: formationVr,
    implementationSteps: ['Analyse des risques métier', 'Personnalisation des scénarios', 'Sessions de formation sur site', 'Évaluation et reporting'],
    caseStudy: {
      client: 'BatiPro Group',
      challenge: 'Taux d\'accident élevé sur les chantiers malgré les formations classiques',
      result: 'Réduction de 60% des accidents en 1 an',
      metrics: ['-60% accidents', '500 personnes formées', 'NPS de 92'],
    },
    faq: [
      { question: 'Quels équipements sont nécessaires ?', answer: 'Nous fournissons les casques VR et le matériel nécessaire. Aucune infrastructure spécifique n\'est requise.' },
      { question: 'Combien de personnes par session ?', answer: 'Jusqu\'à 10 personnes simultanément avec notre kit mobile.' },
    ],
    priceRange: '1 500 - 3 000 €/session',
    relevanceTags: ['securite', 'formation'],
  },
  {
    id: '3',
    name: 'E-learning Prévention Alcool',
    slug: 'elearning-prevention-alcool',
    problemSolved: 'Sensibilisation à distance sur les risques alcool',
    shortDescription: 'Modules e-learning interactifs pour former vos équipes à la prévention alcool, à leur rythme.',
    longDescription: 'Programme complet de sensibilisation à l\'alcool au travail, accessible 24/7 depuis n\'importe quel appareil. Parcours adaptatif, quiz interactifs et certificats de complétion.',
    mainBenefit: '95% de taux de complétion',
    benefits: ['Accessible 24/7 sur tous supports', 'Parcours adaptatif selon le profil', 'Reporting manager intégré'],
    format: 'e-learning',
    secteurs: ['transport', 'construction', 'industrie', 'horeca'],
    problematiques: ['alcool', 'formation'],
    niveauRisque: 'moyen',
    imageUrl: elearningAlcool,
    faq: [
      { question: 'Quelle est la durée du parcours ?', answer: 'Le parcours complet dure environ 2h, découpé en modules de 15 minutes.' },
    ],
    priceRange: '15 - 30 €/collaborateur',
    relevanceTags: ['alcool', 'formation'],
  },
  {
    id: '4',
    name: 'Audit Sécurité 360°',
    slug: 'audit-securite-360',
    problemSolved: 'Diagnostic complet des risques',
    shortDescription: 'Audit exhaustif de vos risques professionnels avec plan d\'action prioritisé.',
    longDescription: 'Notre équipe d\'experts réalise un diagnostic complet de vos risques professionnels. Vous recevez un rapport détaillé avec des recommandations concrètes et un plan d\'action prioritisé.',
    mainBenefit: 'Plan d\'action en 15 jours',
    benefits: ['Méthodologie certifiée ISO 45001', 'Rapport détaillé et actionnable', 'Suivi trimestriel inclus'],
    format: 'audit',
    secteurs: ['construction', 'industrie', 'collectivites'],
    problematiques: ['securite', 'conformite'],
    niveauRisque: 'élevé',
    imageUrl: auditSecurite,
    implementationSteps: ['Cadrage et planification', 'Audit terrain (2-5 jours)', 'Analyse et rapport', 'Restitution et plan d\'action'],
    faq: [
      { question: 'Combien de temps dure l\'audit ?', answer: 'L\'audit terrain dure 2 à 5 jours selon la taille de l\'entreprise. Le rapport est livré sous 15 jours.' },
    ],
    priceRange: '3 000 - 8 000 €',
    relevanceTags: ['securite', 'conformite'],
  },
  {
    id: '5',
    name: 'Capsules Vidéo Prévention',
    slug: 'capsules-video-prevention',
    problemSolved: 'Communication interne sur la prévention',
    shortDescription: 'Vidéos courtes et percutantes pour sensibiliser vos équipes aux risques professionnels.',
    longDescription: 'Bibliothèque de capsules vidéo de 2 à 5 minutes, conçues pour un impact maximal. Diffusables sur écrans internes, intranet ou lors des réunions sécurité.',
    mainBenefit: '200+ capsules disponibles',
    benefits: ['Contenu mis à jour mensuellement', 'Personnalisation aux couleurs de l\'entreprise', 'Multi-langues disponibles'],
    format: 'vidéo',
    secteurs: ['transport', 'construction', 'industrie', 'sante', 'collectivites', 'horeca'],
    problematiques: ['securite', 'formation', 'alcool'],
    niveauRisque: 'faible',
    imageUrl: capsulesVideo,
    faq: [
      { question: 'Les vidéos sont-elles personnalisables ?', answer: 'Oui, nous pouvons intégrer votre logo, vos couleurs et adapter le contenu à votre contexte.' },
    ],
    priceRange: '99 - 299 €/mois',
    relevanceTags: ['formation', 'securite'],
  },
  {
    id: '6',
    name: 'Plateforme Gestion Incidents',
    slug: 'plateforme-gestion-incidents',
    problemSolved: 'Suivi et analyse des incidents de travail',
    shortDescription: 'Plateforme digitale pour déclarer, suivre et analyser tous vos incidents et presqu\'accidents.',
    longDescription: 'Centralisez la gestion de vos incidents sur une plateforme intuitive. Déclaration simplifiée, workflow de validation, analyse des causes racines et tableaux de bord en temps réel.',
    mainBenefit: 'Temps de déclaration divisé par 4',
    benefits: ['Déclaration mobile en 2 minutes', 'Analyse automatique des tendances', 'Alertes et escalation automatiques'],
    format: 'accompagnement',
    secteurs: ['construction', 'industrie', 'sante'],
    problematiques: ['securite', 'conformite'],
    niveauRisque: 'élevé',
    imageUrl: gestionIncidents,
    implementationSteps: ['Configuration de la plateforme', 'Import des données existantes', 'Formation des utilisateurs', 'Go-live et support dédié'],
    caseStudy: {
      client: 'IndustrieTech',
      challenge: 'Sous-déclaration chronique des presqu\'accidents',
      result: '+300% de déclarations, -40% d\'incidents graves',
      metrics: ['+300% déclarations', '-40% incidents graves', 'ROI en 8 mois'],
    },
    faq: [
      { question: 'La plateforme est-elle conforme RGPD ?', answer: 'Oui, toutes les données sont hébergées en Europe et la plateforme est conforme RGPD.' },
    ],
    priceRange: '500 - 1 200 €/mois',
    relevanceTags: ['securite', 'conformite'],
  },
  {
    id: '7',
    name: 'Programme Bien-être au Travail',
    slug: 'programme-bien-etre',
    problemSolved: 'Prévention des risques psychosociaux',
    shortDescription: 'Programme structuré de prévention des risques psychosociaux et d\'amélioration du bien-être.',
    longDescription: 'Un programme complet qui combine diagnostic, ateliers collectifs et accompagnement individuel pour prévenir les risques psychosociaux et favoriser le bien-être au travail.',
    mainBenefit: '-30% d\'absentéisme en moyenne',
    benefits: ['Diagnostic initial offert', 'Ateliers sur mesure', 'Ligne d\'écoute 24/7'],
    format: 'accompagnement',
    secteurs: ['sante', 'collectivites', 'industrie'],
    problematiques: ['securite', 'formation'],
    niveauRisque: 'moyen',
    imageUrl: bienEtre,
    faq: [
      { question: 'Comment se déroule le diagnostic ?', answer: 'Questionnaire anonyme + entretiens individuels + analyse organisationnelle sur 3 semaines.' },
    ],
    priceRange: '5 000 - 15 000 €/programme',
    relevanceTags: ['securite', 'formation'],
  },
  {
    id: '8',
    name: 'Kit Conformité Réglementaire',
    slug: 'kit-conformite',
    problemSolved: 'Mise en conformité réglementaire',
    shortDescription: 'Kit complet pour assurer votre conformité aux obligations légales en matière de prévention.',
    longDescription: 'Restez en conformité avec l\'ensemble des obligations légales. Notre kit inclut veille réglementaire, modèles de documents, checklist et accompagnement expert.',
    mainBenefit: 'Conformité garantie en 30 jours',
    benefits: ['Veille réglementaire automatique', 'Templates pré-remplis', 'Expert dédié'],
    format: 'accompagnement',
    secteurs: ['transport', 'construction', 'industrie', 'sante', 'collectivites', 'horeca'],
    problematiques: ['conformite'],
    niveauRisque: 'moyen',
    imageUrl: conformite,
    faq: [
      { question: 'Quelles réglementations sont couvertes ?', answer: 'Code du travail, normes ISO, réglementations sectorielles spécifiques.' },
    ],
    priceRange: '200 - 500 €/mois',
    relevanceTags: ['conformite'],
  },
  {
    id: '9',
    name: 'Éthylotest Événementiel',
    slug: 'ethylotest-evenementiel',
    problemSolved: 'Prévention alcool lors d\'événements',
    shortDescription: 'Service de prévention alcool clé en main pour vos événements professionnels et publics.',
    longDescription: 'Un service complet de prévention alcool pour vos événements : bornes éthylotest, animateurs prévention, supports de communication et rapport post-événement.',
    mainBenefit: 'Installation en 2h, démontage inclus',
    benefits: ['Animateurs qualifiés inclus', 'Communication sur mesure', 'Rapport post-événement'],
    format: 'borne',
    secteurs: ['horeca', 'collectivites'],
    problematiques: ['alcool'],
    niveauRisque: 'moyen',
    imageUrl: ethylotestEvent,
    faq: [
      { question: 'Quel est le délai de réservation ?', answer: 'Nous recommandons de réserver au moins 2 semaines à l\'avance.' },
    ],
    priceRange: '800 - 2 000 €/événement',
    relevanceTags: ['alcool'],
  },
  {
    id: '10',
    name: 'Dashboard Prévention 360',
    slug: 'dashboard-prevention-360',
    problemSolved: 'Pilotage global de la prévention',
    shortDescription: 'Tableau de bord unifié pour piloter l\'ensemble de vos actions de prévention et mesurer leur impact.',
    longDescription: 'Centralisez toutes vos données de prévention dans un tableau de bord unique. Visualisez vos KPI, suivez vos plans d\'action et démontrez l\'efficacité de votre politique prévention.',
    mainBenefit: 'Vision 360° en temps réel',
    benefits: ['Intégration de toutes vos sources', 'Rapports automatiques', 'Benchmarks sectoriels'],
    format: 'accompagnement',
    secteurs: ['transport', 'construction', 'industrie', 'sante', 'collectivites'],
    problematiques: ['securite', 'conformite'],
    niveauRisque: 'faible',
    imageUrl: dashboardPrevention,
    faq: [
      { question: 'Quelles intégrations sont disponibles ?', answer: 'API ouverte compatible avec la plupart des outils RH et HSE du marché.' },
    ],
    priceRange: '300 - 800 €/mois',
    relevanceTags: ['securite', 'conformite'],
  },
  {
    id: '11',
    name: 'Coaching Sécurité Terrain',
    slug: 'coaching-securite-terrain',
    problemSolved: 'Accompagnement des managers de proximité',
    shortDescription: 'Coaching individuel et collectif pour renforcer le leadership sécurité de vos managers terrain.',
    longDescription: 'Nos coachs certifiés accompagnent vos managers de proximité dans l\'appropriation des gestes et postures de leadership sécurité. Observation terrain, feedback structuré et plan de développement individuel.',
    mainBenefit: '+45% d\'engagement sécurité des équipes',
    benefits: ['Coachs certifiés HSE', 'Observation in situ', 'Plan de développement personnalisé'],
    format: 'formation',
    secteurs: ['construction', 'industrie', 'transport'],
    problematiques: ['securite', 'formation'],
    niveauRisque: 'élevé',
    imageUrl: coachingSecurite,
    implementationSteps: ['Diagnostic du leadership sécurité', 'Sessions de coaching (6 à 12)', 'Observation terrain croisée', 'Bilan et plan de pérennisation'],
    caseStudy: {
      client: 'CargoFleet International',
      challenge: 'Managers peu impliqués dans la culture sécurité malgré des indicateurs dégradés',
      result: 'Amélioration de 45% de l\'engagement sécurité en 6 mois',
      metrics: ['+45% engagement', '-25% incidents', '32 managers coachés'],
    },
    faq: [
      { question: 'Quelle est la durée d\'un parcours de coaching ?', answer: 'Un parcours standard comprend 6 à 12 sessions réparties sur 3 à 6 mois.' },
      { question: 'Le coaching se fait-il sur site ?', answer: 'Oui, nos coachs se déplacent sur vos sites pour observer les situations réelles de travail.' },
    ],
    priceRange: '2 000 - 5 000 €/manager',
    relevanceTags: ['securite', 'formation'],
  },
  {
    id: '12',
    name: 'Analyse Prédictive des Risques',
    slug: 'analyse-predictive-risques',
    problemSolved: 'Anticipation des incidents par la data',
    shortDescription: 'Exploitez vos données pour anticiper les risques avant qu\'ils ne se concrétisent grâce à l\'IA.',
    longDescription: 'Notre solution d\'analyse prédictive utilise l\'intelligence artificielle pour identifier les signaux faibles dans vos données d\'incidents, d\'absences et de maintenance. Anticipez les risques et agissez avant qu\'il ne soit trop tard.',
    mainBenefit: 'Anticipez 70% des incidents avant qu\'ils n\'arrivent',
    benefits: ['Algorithmes IA propriétaires', 'Alertes prédictives en temps réel', 'Intégration avec vos outils existants'],
    format: 'accompagnement',
    secteurs: ['industrie', 'transport', 'construction'],
    problematiques: ['securite', 'conformite'],
    niveauRisque: 'élevé',
    imageUrl: analysePredictive,
    implementationSteps: ['Collecte et audit des données', 'Configuration des modèles IA', 'Phase pilote (3 mois)', 'Déploiement et optimisation continue'],
    caseStudy: {
      client: 'MétalPro Industries',
      challenge: 'Difficulté à anticiper les pannes et incidents dans un parc machines vieillissant',
      result: 'Réduction de 70% des incidents non planifiés en 12 mois',
      metrics: ['-70% incidents', '€340K économisés', '99.2% uptime'],
    },
    faq: [
      { question: 'Quelles données sont nécessaires ?', answer: 'Historique des incidents, données de maintenance, absences, conditions de travail. Nous vous aidons à structurer vos données.' },
      { question: 'L\'IA remplace-t-elle le jugement humain ?', answer: 'Non, l\'IA fournit des alertes et recommandations. La décision reste toujours entre les mains des responsables.' },
    ],
    priceRange: '1 500 - 4 000 €/mois',
    relevanceTags: ['securite', 'conformite'],
  },
];

export const problematiques = [
  { id: 'securite', name: 'Sécurité au travail', icon: '🛡️' },
  { id: 'alcool', name: 'Prévention alcool & risques', icon: '🍷' },
  { id: 'formation', name: 'Formation & e-learning', icon: '📚' },
  { id: 'conformite', name: 'Gestion des incidents & conformité', icon: '📋' },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    company: 'TransLog SA',
    author: 'Marc Duval',
    role: 'Directeur HSE',
    quote: 'Depuis l\'installation des bornes éthylotest, nous avons réduit nos incidents de 85%. L\'accompagnement d\'Ethias a été exemplaire du début à la fin.',
    logoPlaceholder: 'TL',
    rating: 5,
  },
  {
    id: '2',
    company: 'BatiPro Group',
    author: 'Sophie Lambert',
    role: 'Responsable Prévention',
    quote: 'La formation VR a transformé notre culture sécurité. Les équipes sont vraiment engagées maintenant et les résultats parlent d\'eux-mêmes.',
    logoPlaceholder: 'BP',
    rating: 5,
  },
  {
    id: '3',
    company: 'IndustrieTech',
    author: 'Pierre Moreau',
    role: 'DRH',
    quote: 'La plateforme de gestion des incidents nous a permis de passer d\'une culture réactive à une culture préventive. Un vrai changement de paradigme.',
    logoPlaceholder: 'IT',
    rating: 5,
  },
  {
    id: '4',
    company: 'CargoFleet International',
    author: 'Nathalie Dupont',
    role: 'Directrice Opérations',
    quote: 'Le coaching terrain a révélé le potentiel de nos managers. En 6 mois, l\'engagement sécurité de nos équipes a progressé de 45%.',
    logoPlaceholder: 'CF',
    rating: 5,
  },
  {
    id: '5',
    company: 'MétalPro Industries',
    author: 'Jean-Philippe Martin',
    role: 'Responsable Maintenance',
    quote: 'L\'analyse prédictive nous a permis d\'anticiper des pannes critiques et d\'économiser plus de 340 000 € sur notre première année.',
    logoPlaceholder: 'MP',
    rating: 5,
  },
  {
    id: '6',
    company: 'SantéPlus ASBL',
    author: 'Dr. Claire Fontaine',
    role: 'Médecin du travail',
    quote: 'Le programme bien-être a réduit notre absentéisme de 30% et amélioré significativement le climat social dans nos établissements.',
    logoPlaceholder: 'SP',
    rating: 4,
  },
];

export const clientLogos = [
  'TransLog SA', 'BatiPro Group', 'IndustrieTech', 'CargoFleet International',
  'MétalPro Industries', 'SantéPlus ASBL', 'ChimiBelge', 'EnergiVert',
];

export const keyStats = [
  { value: '850+', label: 'entreprises accompagnées' },
  { value: '98%', label: 'de satisfaction client' },
  { value: '-65%', label: 'd\'incidents en moyenne' },
  { value: '15 ans', label: 'd\'expertise terrain' },
];

export const contentItems: ContentItem[] = [
  {
    id: '1', title: 'Alcool au travail : les obligations de l\'employeur', excerpt: 'Comprendre le cadre légal et les responsabilités de l\'employeur en matière de prévention alcool au travail.', type: 'article', theme: 'alcool', secteur: 'transport', niveau: 'débutant', thumbnailUrl: '/placeholder.svg', date: '2024-01-15',
  },
  {
    id: '2', title: 'Webinaire : Construire sa politique prévention en 2024', excerpt: 'Retour d\'expérience de 3 entreprises qui ont transformé leur approche de la prévention avec des résultats concrets.', type: 'webinaire', theme: 'securite', secteur: 'industrie', niveau: 'intermédiaire', thumbnailUrl: '/placeholder.svg', duration: '45 min', date: '2024-02-20',
  },
  {
    id: '3', title: 'Comment choisir sa borne éthylotest ?', excerpt: 'Guide pratique pour sélectionner la solution de dépistage adaptée à votre entreprise et vos contraintes.', type: 'vidéo', theme: 'alcool', secteur: 'transport', niveau: 'débutant', thumbnailUrl: '/placeholder.svg', duration: '8 min', date: '2024-03-01',
  },
  {
    id: '4', title: 'ROI de la prévention : les chiffres qui convaincent', excerpt: 'Analyse détaillée du retour sur investissement des actions de prévention. Données clés pour convaincre votre direction.', type: 'article', theme: 'securite', secteur: 'construction', niveau: 'avancé', thumbnailUrl: '/placeholder.svg', date: '2024-03-10',
  },
  {
    id: '5', title: 'Réalité virtuelle et formation sécurité : le guide complet', excerpt: 'Comment la VR révolutionne la formation à la sécurité en entreprise. Méthodologie, coûts et résultats.', type: 'vidéo', theme: 'formation', secteur: 'construction', niveau: 'intermédiaire', thumbnailUrl: '/placeholder.svg', duration: '12 min', date: '2024-04-05',
  },
  {
    id: '6', title: 'Gestion de crise : méthodologie en 7 étapes', excerpt: 'Méthodologie complète pour gérer efficacement un incident grave en entreprise. De l\'alerte au retour d\'expérience.', type: 'webinaire', theme: 'securite', secteur: 'industrie', niveau: 'avancé', thumbnailUrl: '/placeholder.svg', duration: '60 min', date: '2024-04-15',
  },
  {
    id: '7', title: 'Intelligence artificielle et prévention des risques', excerpt: 'Comment l\'IA transforme la prévention : détection des signaux faibles, analyse prédictive et recommandations automatisées.', type: 'article', theme: 'securite', secteur: 'industrie', niveau: 'avancé', thumbnailUrl: '/placeholder.svg', date: '2024-05-02',
  },
  {
    id: '8', title: 'Réussir l\'adoption d\'une culture sécurité', excerpt: 'Les clés pour embarquer managers et collaborateurs dans une démarche prévention durable. Témoignages et bonnes pratiques.', type: 'vidéo', theme: 'formation', secteur: 'transport', niveau: 'intermédiaire', thumbnailUrl: '/placeholder.svg', duration: '15 min', date: '2024-05-18',
  },
];

// Analytics event tracking helper (mock)
// TODO: Replace with real analytics (e.g., Segment, GA4, Mixpanel)
export const trackEvent = (event: string, properties?: Record<string, unknown>) => {
  console.log(`[Analytics] ${event}`, properties);
};

// CRM integration types (prepared for future backend)
export interface QuoteRequest {
  id?: string;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  companySize: string;
  sector: string;
  employeeCount?: string;
  risks: string[];
  selectedSolutions: string[];
  estimatedBudgetMin: number;
  estimatedBudgetMax: number;
  message?: string;
  createdAt?: string;
  status?: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
}
