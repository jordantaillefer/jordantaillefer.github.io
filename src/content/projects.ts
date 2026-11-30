export type Project = {
  id: string;
  name: string;
  pitch: string;
  /** Une ligne pour la sidebar du CV, qui tient sur deux feuilles A4. */
  short: string;
  stack: string[];
  facts: string[];
  url?: string;
  repo?: string;
  featured?: boolean;
};

// Sélection validée dans la spec (« Sélection des projets »), complétée le 2026-11-30. Les chiffres de Kauri viennent du snapshot.
export const projects: Project[] = [
  {
    id: 'kauri',
    name: 'Kauri',
    pitch: "Un serveur MCP qui transforme Claude en coach sportif : l'IA conçoit et adapte le programme, Kauri calcule, garde l'historique et affiche des cartes interactives dans la conversation. Un site et une app iPhone, en test sur TestFlight, servent à faire les séances.",
    short: 'Un serveur MCP qui transforme Claude en coach sportif, avec une app web et iPhone.',
    stack: ['MCP', 'Hono', 'Prisma · PostgreSQL', 'React 19', 'Expo', 'Zod partagé', 'Design tokens'],
    facts: [
      "Kauri n'appelle aucun modèle : le code fait les calculs, l'IA de l'utilisateur écrit la lecture des chiffres.",
      'Refait de zéro depuis mai 2026 : chaque fonctionnalité passe par une spec, un plan, des sous-agents relus, puis une revue avant la PR.',
    ],
    url: 'https://kauri-fit.ai',
    featured: true,
  },
  {
    id: 'smart-grocery',
    name: 'Smart Grocery',
    pitch: "Une app iPhone de listes de courses qu'on remplit à la main ou en parlant à ChatGPT. Les produits arrivent rangés par rayon, et une liste se partage par lien d'invitation.",
    short: "Des listes de courses qu'on dicte à ChatGPT, via un serveur MCP.",
    stack: ['MCP · OAuth 2.1', 'Hono', 'Drizzle · PostgreSQL', 'Expo'],
    facts: [
      "Le serveur MCP et l'app passent par le même service : les règles ne sont écrites qu'une fois.",
      'Le parcours OAuth complet de ChatGPT est testé sur une vraie base.',
    ],
  },
  {
    id: 'price-tracker',
    name: 'Price Tracker',
    pitch: "Un comparateur de prix entre revendeurs, avec l'historique de chaque offre : pendant le Black Friday ou les soldes, il dit si une promo est une vraie baisse.",
    short: "Un comparateur de prix entre revendeurs, avec l'historique de chaque offre.",
    stack: ['Next.js 16', 'React 19', 'Zod', 'Vitest'],
    facts: [
      "Aucun prix inventé : au moindre doute, rien n'est retenu et l'app propose la saisie manuelle.",
      'Récupération des pages protégée contre les requêtes vers le réseau interne.',
    ],
  },
  {
    id: 'portfolio',
    name: 'Ce portfolio',
    pitch: 'Ce site et son CV : un monogramme écrit à la plume calculé au build, et des chiffres tirés de mes dépôts plutôt qu’écrits à la main.',
    short: 'Ce site et son CV, construits avec Claude Code.',
    stack: ['Astro', 'TypeScript', 'Playwright', 'Claude Code'],
    facts: [
      'Construit avec Claude Code : spec, plan, TDD, puis une revue finale par un agent neuf.',
      'Le CV PDF sort des mêmes données ; un test signale s’il n’est plus à jour.',
    ],
    repo: 'https://github.com/jordantaillefer/jordantaillefer.github.io',
  },
  {
    id: 'roue-noms',
    name: 'Roue des noms',
    pitch: "Le tirage au sort des rituels d'équipe (daily, tour de table), pensé pour les services de l'État.",
    short: "Le tirage au sort des rituels d'équipe.",
    stack: ['Next.js 15', 'React 19', 'Tailwind', 'shadcn/ui'],
    facts: ['Le style du DSFR sans la bibliothèque DSFR : la même idée que sur Pilote, en petit.'],
    url: 'https://whell-name.vercel.app',
    repo: 'https://github.com/jordantaillefer/whell-name',
  },
  {
    id: 'billable',
    name: 'Billable',
    pitch: 'Le suivi du temps et de la facturation pour freelances : clients, projets, modèles de tarification.',
    short: 'Le suivi du temps et de la facturation pour freelances.',
    stack: ['TypeScript', 'SaaS'],
    facts: ['La suite produit de mes skills de reporting (commit-billable, jira-billable).'],
  },
];
