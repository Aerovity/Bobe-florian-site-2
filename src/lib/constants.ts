export const NAV_LINKS = [
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Commission", href: "/#contact" },
  { label: "Formation", href: "/#about" },
  { label: "Coaching", href: "/coaching" },
];

export const SOCIAL_STATS = [
  { icon: "eleves" as const, value: 50, suffix: "+", label: "Élèves coachés" },
  { icon: "discord" as const, value: 500, suffix: "+", label: "Membres Discord" },
  { icon: "avis" as const, value: 4.8, suffix: "/5", label: "Avis clients", decimals: 1 },
];

export const TESTIMONIALS = [
  {
    name: "Miranda W.",
    category: "feedback",
    rating: 5,
    text: "Je recommande au besoin d'aide pour créer mon compte en ligne et transformer ses projets réels internet efficaces. Une seule interaction a suffit pour résoudre le tout questions, et en très même donné des articles d'étude des ma guider dans les prochaines étapes.",
  },
  {
    name: "Miranda W.",
    category: "classroom",
    rating: 5,
    text: "Qualité excellente ! Je recommande au besoin d'aide pour créer mon compte en ligne et transformer ses projets réels internet efficaces. Une seule interaction a suffit pour résoudre le tout questions, et en très même donné des articles d'étude des ma guider dans les prochaines étapes.",
  },
  {
    name: "Miranda W.",
    category: "mastery",
    rating: 5,
    text: "Je recommande au besoin d'aide pour créer mon compte en ligne et transformer ses projets réels internet efficaces. et en très même donné des articles d'étude pour créer mon compte en ligne et les ma guider dans les prochaines étapes.",
  },
  {
    name: "Miranda W.",
    category: "feedback",
    rating: 5,
    text: "Je recommande au besoin d'aide pour créer mon compte en ligne et transformer ses projets réels internet efficaces. Une seule interaction a suffit pour résoudre le tout questions.",
  },
];

export const ABOUT_BIO = [
  "Ayant démarré comme artiste amateur, je réalisais à mes débuts des commissions d'illustrations, de concepts et d'artworks divers et variés.",
  "Avec le temps, des opportunités professionnelles se sont présentées à moi et m'ont permis d'étoffer, au fil de ma carrière, un grand nombre de projets jusque-là impossibles. J'ai pu collaborer avec des références du milieu et découvert de nombreuses techniques et savoir-faire.",
  "Aujourd'hui, après 8 ans de freelance, je poursuis ma passion avec le projet d'enseigner à ceux qui souhaitent suivre la voie de l'illustration et réaliser leurs rêves.",
];

export const ABOUT_NDA = "Une partie de mes travaux n'est pas visible pour des raisons contractuelles (NDA).";

export const SOCIAL_LINKS = [
  { label: "Instagram", icon: "instagram" as const, href: "#" },
  { label: "aka Twitter", icon: "x" as const, href: "#" },
  { label: "Live Twitch", icon: "twitch" as const, href: "#" },
  { label: "TikTok", icon: "tiktok" as const, href: "#" },
  { label: "Serveur Discord", icon: "discord" as const, href: "#" },
  { label: "Chaîne YouTube", icon: "youtube" as const, href: "#" },
];

export const FOOTER_LINKS = {
  "A PROPOS": [
    { label: "Accueil", href: "#" },
    { label: "Confidentialité", href: "#" },
    { label: "Mentions légales", href: "#" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "FAQ", href: "#" },
    { label: "Contact", href: "#contact" },
    { label: "CGV", href: "#" },
  ],
  "SERVICES": [
    { label: "Commission", href: "#" },
    { label: "Coaching", href: "#" },
  ],
  "RESSOURCES": [
    { label: "NDA", href: "#" },
  ],
};

export const PROJECT_TYPES = [
  "Illustration",
  "Concept Art",
  "Character Design",
  "Coaching",
  "Autre",
];

export const COACHING_PRODUCTS = [
  {
    id: "feedback" as const,
    title: "Feedback",
    description:
      "Besoin de retours professionnels sur vos paintings ? Spécialement conçu pour vos projets, la formule \"Feedback\" vous apporte des paintovers détaillés et des explications pour comprendre précisément vos points de blocage et réussir vos paintings.",
    includes: [
      'Rôle Discord "Feedback"',
      "Espace communautaire dédiée",
      "2 feedbacks complets par semaine de vos oeuvres",
    ],
    progressText:
      "Progressez efficacement, affinez votre propre style et corrigez vos erreurs avec un regard professionnel.",
    footnote:
      "*Un feedback se base sur une seule réalise pour montrer comment la corriger.",
    rating: 4.5,
    reviewCount: 35,
    previewImage: "/assets/coaching/feedback-preview.png",
    imagePosition: "right" as const,
  },
  {
    id: "classroom" as const,
    title: "Classroom",
    description:
      'Vous voulez apprendre les secrets de pros, en direct et en groupe ? "Classroom" est une formule de cours collectif conçu pour les artistes en quête de progression. Chaque dimanche soir, participez à 2 heures de direct pour décrypter les process complets et les techniques professionnelles, le tout consolidé par des exercices ciblés pour valider vos acquis.',
    includes: [
      'Accès au rôle Discord "Classroom"',
      "1 feedback par semaine",
      "Espace communautaire dédiée VIP",
      "2 heures de cours en direct dimanche (18 h)",
      "Exercices programmés",
    ],
    progressText:
      "Évoluez chaque semaine aux côtés d'artistes motivés, dans un cadre structuré et stimulant.",
    rating: 4.5,
    reviewCount: 27,
    previewImage: "/assets/coaching/classroom-preview.png",
    imagePosition: "left" as const,
  },
  {
    id: "mastery" as const,
    title: "Mastery",
    description:
      "Vous souhaitez devenir pro, freelance ou concrétiser votre projet de cœur ? La formule Mastery est un accompagnement exclusif conçu pour votre offre. Après une analyse précise de votre profil et de vos objectifs, nous définirons ensemble un programme sur-mesure et un suivi hebdomadaire adapté afin de maximiser vos chances de réussite.",
    includes: [
      "Programme personnalisé",
      "Feedback illimité",
      "Cours de 1 à 4 heures par semaine",
      "Exercices sur-mesure",
      "Compte rendu mensuel",
      "Et bien plus (review portfolio/suivi/session enregistrée)",
    ],
    progressText: "Atteignez votre objectif maintenant.",
    rating: 5,
    reviewCount: 8,
    previewImage: "/assets/coaching/mastery-preview.png",
    imagePosition: "right" as const,
  },
];

export const COACHING_PRICING = [
  {
    id: "feedback" as const,
    name: "Feedback",
    features: [
      'Accès rôle Discord "Feedback"',
      "2 PO / semaine",
    ],
    price: 29,
    period: "mois",
    availableSlots: 12,
  },
  {
    id: "classroom" as const,
    name: "Classroom",
    features: [
      'Accès rôle Discord "Collectif"',
      "2 PO / semaine",
      "2H de cours / semaine",
      "Exercices programmés",
    ],
    price: 42,
    period: "mois",
    availableSlots: 5,
  },
  {
    id: "mastery" as const,
    name: "Mastery",
    features: [
      "Programme personnalisé",
      "PO illimité",
      "Cours 1 à 4H / semaine",
      "Exercices sur-mesure",
      "Compte rendu mensuel*",
      "Record session*",
    ],
    price: 100,
    period: "mois",
    startsAt: true,
    availableSlots: 2,
  },
];
