// Identité et contact public. Le téléphone n'est jamais ici : il vit dans cv.ts.
export const site = {
  name: 'Jordan Taillefer',
  role: 'Product developer',
  location: 'Limoges',
  status: 'Freelance',
  headline: ["L'IA comme partenaire.", 'La qualité comme exigence.'],
  intro:
    "Développeur fullstack TypeScript, boosté à l'IA. Je remonte au vrai problème, je pose l'architecture, et j'utilise l'IA pour livrer vite, sans lâcher la main sur la qualité.",
  credibility: "9 ans de développement, dont 4 chez OCTO Technology, pour l'État et le privé.",
  now: {
    text: 'Kauri, refait de zéro : un coach sportif dans Claude, en test sur TestFlight',
    since: '2026-11-30',
  },
  contact: {
    email: 'consulting@jordantaillefer.com',
    linkedin: 'https://www.linkedin.com/in/jordan-taillefer/',
    github: 'https://github.com/jordantaillefer',
  },
  pilote: {
    context:
      "Pilote est l'outil de pilotage territorial des Politiques Prioritaires du Gouvernement, pour la DITP (Direction interministérielle de la transformation publique).",
    role: "J'y suis depuis décembre 2022 : d'abord tech lead de l'alimentation des données avec OCTO, puis en freelance depuis septembre 2023.",
    credibleBecause: [
      'Chaque feature suit le même découpage : spec, plan, tests d’abord, revue.',
      'Je nettoie autant que je produis : plus de refactors que de features.',
      "Plusieurs agents relisent en parallèle, puis l'équipe relit avec tout le contexte.",
    ],
    aiInProduct:
      "L'IA est aussi dans le produit : l'assistant Albert répond aux utilisateurs à partir du centre d'aide, avec un usage mesuré dans Matomo.",
  },
  // Kauri : textes validés pour Malt et LinkedIn (session « kauri », 2026-11-30). Aucune marque tierce,
  // aucune fonctionnalité non annoncée, TestFlight seulement. Les cartes montrent des données de démonstration.
  kauri: {
    context:
      "Kauri transforme Claude en coach sportif. On décrit son objectif à son IA : elle conçoit le programme, l'adapte semaine après semaine et commente chaque séance. Kauri lui fournit ses outils, via un serveur MCP, et affiche des cartes interactives dans la conversation.",
    role: "C'est mon produit, refait de zéro depuis mai 2026. Un site et une app iPhone, en test sur TestFlight, servent à faire les séances : course, vélo, natation, musculation.",
    chat: [
      { who: 'user', text: 'Je veux courir mon premier semi-marathon en mars, en 1 h 50.' },
      { who: 'tool', text: 'Kauri · plan d’entraînement' },
      { who: 'assistant', text: 'Voici ton programme : 17 semaines, en commençant par construire la base. Ta prochaine séance est jeudi.' },
    ],
    credibleBecause: [
      "Kauri n'appelle aucun modèle d'IA : le code calcule la charge, la progression et les cibles, l'IA de l'utilisateur écrit la lecture des chiffres.",
      'Plus de 9 000 tests automatisés, et 99 % des instructions de l’API couvertes.',
      'Chaque fonctionnalité passe par une spec, un plan, des sous-agents Claude Code relus à chaque tâche, puis une revue complète avant la PR.',
      'CI GitHub Actions et déploiement à chaque merge.',
    ],
    gallery: [
      { src: '/kauri/programme-desktop.webp', alt: 'Carte Kauri dans Claude : le planning de la semaine, séance par séance, avec la répartition de l’effort.' },
      { src: '/kauri/seance-mobile.webp', alt: 'Cartes Kauri dans Claude : une séance de seuil commentée par l’assistant, et le déroulé d’une séance de force.' },
    ],
    cover: { src: '/kauri/programme-accueil.webp', alt: 'Carte Kauri dans Claude : le programme « Mon premier semi-marathon », semaine 4 sur 17, avec la prochaine séance.' },
  },
} as const;
