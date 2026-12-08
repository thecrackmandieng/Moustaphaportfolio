export interface Skill {
  readonly name: string;
  readonly level: number;
}

export interface SkillGroup {
  readonly title: string;
  readonly skills: readonly Skill[];
}

export interface ExperienceProject {
  readonly icon: string;
  readonly name: string;
  readonly summary: string;
  readonly bullets: readonly string[];
  readonly techs: readonly string[];
  readonly url?: string;
  /** Capture d'écran affichée dans la section « En ligne » */
  readonly image?: string;
}

export interface Experience {
  readonly period: string;
  readonly company: string;
  readonly role: string;
  readonly badges: readonly { readonly label: string; readonly kind: 'stage' | 'cdd' | 'current' }[];
  readonly projects: readonly ExperienceProject[];
}

export interface Project {
  readonly icon: string;
  readonly name: string;
  readonly summary: string;
  readonly description: string;
  readonly techs: readonly string[];
  readonly url?: string;
  /** Capture d'écran affichée dans la section « En ligne » */
  readonly image?: string;
}

export interface Formation {
  readonly period: string;
  readonly school: string;
  readonly degree: string;
  readonly tags: readonly string[];
  readonly featured?: boolean;
}

export const CONTACT = {
  phone: '77 085 93 47',
  email: 'Moustaphadieng0405@gmail.com',
  phoneHref: 'tel:+221770859347',
  emailHref: 'mailto:Moustaphadieng0405@gmail.com',
  address: 'Dakar Parcelle Assénie, Rue 26'
} as const;

export const YEARS_OF_EXPERIENCE = 2;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Frontend & Mobile',
    skills: [
      { name: 'Ionic / Angular', level: 92 },
      { name: 'React', level: 80 },
      { name: 'Flutter', level: 72 },
      { name: 'HTML / CSS / JS', level: 90 }
    ]
  },
  {
    title: 'Backend & API',
    skills: [
      { name: 'PHP / Laravel', level: 88 },
      { name: 'Node.js', level: 86 },
      { name: 'Spring Boot', level: 68 },
      { name: 'Python', level: 70 }
    ]
  },
  {
    title: 'Bases de données',
    skills: [
      { name: 'MySQL', level: 88 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB', level: 82 }
    ]
  },
  {
    title: 'IoT / IIOT & Industrie',
    skills: [
      { name: 'IoT / IIOT', level: 78 },
      { name: 'Automates Siemens S7-1200', level: 72 },
      { name: 'Capteurs & temps réel', level: 75 }
    ]
  }
];

export const EXPERIENCES: readonly Experience[] = [
  {
    period: 'Depuis 2025',
    company: 'JANT TECH',
    role: 'Développeur Mobile',
    badges: [{ label: 'En poste', kind: 'current' }],
    projects: [
      {
        icon: '🚘',
        name: "Let's Go",
        summary: 'Application mobile de covoiturage',
        bullets: [
          'Met en relation chauffeurs et passagers partout à Dakar, sur le modèle de Yango',
          'Réservation d’un trajet en quelques secondes, espace chauffeurs et offre Pro Mobility',
          'Application publiée sur les stores'
        ],
        techs: [],
        url: 'https://letsgomobility.sn/',
        image: 'assets/letsgo.webp'
      },
      {
        icon: '💳',
        name: 'Negus',
        summary: 'Carte de visite digitale NFC & QR code',
        bullets: [
          'Carte de visite digitale partagée par NFC ou QR code',
          'Gestion des stocks, ventes, clients et finances du commerce sur une seule plateforme'
        ],
        techs: [],
        url: 'https://neguscard.sentech.pro/#/public/login',
        image: 'assets/negus.webp'
      },
      {
        icon: '🛍️',
        name: 'Jant Bi',
        summary: 'Application mobile de gestion de boutiques',
        bullets: [
          'Gestion des boutiques depuis le mobile et le web',
          'Application en production, installable sur ordinateur et téléphone'
        ],
        techs: [],
        url: 'https://bi.jant.tech/#/public',
        image: 'assets/jant-bi.webp'
      },
      {
        icon: '🚗',
        name: 'AfricaRent',
        summary: 'Application mobile de location de voitures',
        bullets: [
          "Conception et développement d'une application mobile complète avec Ionic",
          'Réservation en ligne, gestion des disponibilités, suivi des locations',
          'Interface utilisateur mobile moderne et responsive'
        ],
        techs: ['Ionic', 'PHP', 'API REST', 'MySQL']
      },
      {
        icon: '🏥',
        name: 'Jant Pharma',
        summary: 'Plateforme médicale mobile & web (hôpitaux & militaire)',
        bullets: [
          'Solution déployée dans plusieurs centres hospitaliers et structures militaires',
          'Gestion des patients, dossiers médicaux, accès sécurisé multi-structures',
          'Centralisation et protection des données médicales critiques'
        ],
        techs: ['Ionic', 'PHP', 'API REST', 'MySQL', 'PostgreSQL'],
        url: 'https://pharma.jant.tech/3.3.5/#/public/login',
        image: 'assets/jant-pharma.webp'
      }
    ]
  },
  {
    period: 'Stage · Avr. 2025 – Août 2025',
    company: 'Akila Intelligence',
    role: 'Développeur Full Stack',
    badges: [{ label: 'Stage', kind: 'stage' }],
    projects: [
      {
        icon: '🚗',
        name: 'Akila Drive',
        summary: 'Plateforme de location de voitures',
        bullets: ["Développement d'une solution complète de gestion de flotte et réservations"],
        techs: ['Angular', 'Node.js', 'MongoDB']
      }
    ]
  },
  {
    period: 'Stage en ligne · Jan. 2025 – Août 2025',
    company: 'GANDAL IT',
    role: 'Développeur Full Stack',
    badges: [{ label: 'Stage en ligne', kind: 'stage' }],
    projects: [
      {
        icon: '🍽️',
        name: 'YAKALMA',
        summary: 'Plateforme de restauration & livraison',
        bullets: [
          'Plateforme de livraison de repas au Sénégal reliant restaurants, clients et livreurs',
          'Commande en ligne et livraison rapide — application en production'
        ],
        techs: ['Laravel', 'MySQL', 'API REST'],
        url: 'https://yakalma.gandal.tech/public',
        image: 'assets/yakalma.webp'
      }
    ]
  }
];

export const PROJECTS: readonly Project[] = [
  {
    icon: '🏠',
    name: 'ImmoForge',
    summary: 'Plateforme immobilière en ligne',
    description:
      'Plateforme immobilière au Sénégal : achat, location et publication de biens vérifiés (appartements, villas, terrains, bureaux) à Dakar, Saly, Thiès et Saint-Louis, avec un espace propriétaires et agences.',
    techs: [],
    url: 'https://immoforge.gandal.tech/public',
    image: 'assets/immoforge.webp'
  },
  {
    icon: '⛽',
    name: 'SmartFuel',
    summary: 'Système intelligent pour stations-service',
    description:
      'Système intelligent pour stations-service : attribution de cartes carburant, contrôle des réservoirs en temps réel, achat de carburant via carte sans personnel.',
    techs: ['Node.js', 'React', 'MongoDB']
  },
  {
    icon: '🌿',
    name: 'Arrosage Automatique',
    summary: "Système IoT avec capteurs d'humidité",
    description:
      "Système IoT d'arrosage intelligent : capteurs d'humidité du sol, déclenchement automatique des vannes, monitoring temps réel via dashboard web.",
    techs: ['IoT', 'Node.js', 'Angular', 'IIOT']
  },
  {
    icon: '🌡️',
    name: 'Yakar — IoT Climatique',
    summary: 'Surveillance IoT de la température et de l’humidité',
    description:
      "Solution IoT pour surveiller et contrôler en temps réel la température et l'humidité des magasins, avec automatisation des ventilateurs.",
    techs: ['Angular', 'Node.js', 'MongoDB', 'Laravel']
  },
  {
    icon: '🪪',
    name: 'SunuPointage',
    summary: 'Pointage par cartes RFID',
    description:
      'Système de pointage avec cartes RFID pour la gestion des employés : congés, retards, absences. Interface Angular et backend Laravel.',
    techs: ['Angular', 'Node.js', 'Laravel', 'MongoDB']
  },
  {
    icon: '🏦',
    name: 'MiniBank',
    summary: 'Plateforme bancaire numérique',
    description:
      'Plateforme bancaire numérique complète : dépôts, retraits, transferts, gestion des frais et administration des utilisateurs (ajout, blocage, déblocage).',
    techs: ['Laravel', 'MySQL', 'PostgreSQL']
  },
  {
    icon: '🏫',
    name: "Gestion d'École",
    summary: 'Suivi scolaire et des présences',
    description:
      'Système de gestion scolaire : emploi du temps, présences/absences des élèves et professeurs, automatisation du calcul des salaires.',
    techs: ['PHP', 'MySQL']
  }
];

export const FORMATIONS: readonly Formation[] = [
  {
    period: 'Juil. 2024 – Fév. 2025',
    school: 'Simplon Sénégal',
    degree:
      'Formation intensive en développement Fullstack, IIOT et automates programmables Siemens S7-1200. Collecte de données via capteurs, architectures industrielles connectées, APIs temps réel.',
    tags: ['Fullstack Web', 'IIOT', 'Siemens S7-1200', 'Capteurs IoT', 'Temps réel', 'APIs industrielles'],
    featured: true
  },
  {
    period: '2019 – 2023',
    school: 'Université Alioune Diop — Bambey',
    degree: "Licence en développement et administration d'applications web (L1 → L3)",
    tags: ['Web', 'Administration', 'Programmation']
  },
  {
    period: '2018 – 2019',
    school: 'Lycée Valdiodio Ndiaye',
    degree: 'Baccalauréat série scientifique S2 — Mathématiques & Sciences Physiques',
    tags: ['Mathématiques', 'Sciences']
  }
];
