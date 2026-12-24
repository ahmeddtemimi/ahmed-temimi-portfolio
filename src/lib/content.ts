export type Lang = "en" | "fr";

export const dict = {
  en: {
    nav: { about: "About", skills: "Skills", projects: "Projects", experience: "Experience", education: "Education", contact: "Contact" },
    heroKicker: "Montréal, Québec · Bilingual FR / EN",
    heroRole: "Junior QA Analyst · Manual Software Tester",
    heroRole2: "Junior Full-Stack Developer",
    heroTagline:
      "I test software the way users break it — and I build the tools QA teams wish they had. Manual testing, API testing with Postman, and full-stack development with TypeScript and C#/.NET.",
    heroCtaProjects: "View projects",
    heroCtaContact: "Get in touch",
    stats: [
      { value: "42", label: "manual test cases documented" },
      { value: "52", label: "Postman API requests" },
      { value: "7", label: "REST APIs built professionally" },
      { value: "6", label: "portfolio projects on GitHub" },
    ],
    aboutTitle: "About",
    aboutBody: [
      "I'm a Montréal-based QA analyst and developer. My path runs from a Bachelor's in Business Information Systems at ISG Tunis, through software development roles in Tunis and Montréal, to manual quality assurance — the discipline where my developer background becomes an advantage: I read code, I understand APIs, and I write bug reports developers can act on immediately.",
      "At MagInspire in Montréal I built full-stack features with Next.js, React and TypeScript, including 4 REST APIs backed by PostgreSQL and Prisma. At WazoLab in Tunis I developed with Angular and TypeScript, built 3 REST APIs, and performed functional testing and troubleshooting in an Agile team — the work that pulled me toward QA.",
      "I also hold a Diploma of Vocational Studies in Graphic Design from CFP Pierre-Dupuy in Montréal, which shapes how I look at interfaces: spacing, hierarchy, and the details users notice first. I work professionally in French and English.",
    ],
    skillsTitle: "Skills",
    skillGroups: [
      {
        title: "Manual QA",
        items: ["Functional testing", "Test case design & execution", "Regression testing", "Bug reporting", "Defect tracking", "API testing with Postman", "REST API testing"],
      },
      {
        title: "Development",
        items: ["TypeScript", "JavaScript", "C# / .NET", "Python", "SQL", "React", "Next.js", "Angular", "PostgreSQL", "MySQL", "Prisma", "Docker", "Git & GitHub"],
      },
      {
        title: "Methods & tools",
        items: ["Agile / Scrum", "SDLC", "Trello", "Confluence", "Vercel"],
      },
    ],
    projectsTitle: "Projects",
    projectsIntro:
      "Every project below is public on GitHub. The QA projects document manual testing only — no automation claims, matching my professional experience.",
    inDevelopment: "In development",
    viewGithub: "View on GitHub",
    experienceTitle: "Experience",
    experience: [
      {
        role: "Full-Stack Developer",
        org: "MagInspire — Montréal",
        period: "Nov 2025 – Feb 2026",
        points: [
          "Built full-stack features with Next.js, React and TypeScript",
          "Designed and shipped 4 REST APIs with PostgreSQL and Prisma",
          "Docker-based development, Git workflow, deployment on Vercel",
        ],
      },
      {
        role: "Software Developer Analyst",
        org: "WazoLab — Tunis",
        period: "Feb – Jun 2024",
        points: [
          "Developed web applications with Angular and TypeScript",
          "Built 3 REST APIs; performed functional testing and troubleshooting",
          "Worked in an Agile/Scrum team across the full SDLC",
        ],
      },
      {
        role: "C#/.NET Application Developer (university project)",
        org: "ISG Tunis",
        period: "Mar – May 2023",
        points: ["Desktop application in C#/.NET with MySQL", "Data validation and structured error handling"],
      },
    ],
    educationTitle: "Education",
    education: [
      {
        degree: "Bachelor's in Business Information Systems",
        school: "ISG Tunis, University of Tunis",
        period: "2021 – 2024",
      },
      {
        degree: "Diploma of Vocational Studies in Graphic Design",
        school: "CFP Pierre-Dupuy, Montréal",
        period: "2025 – 2026",
      },
    ],
    contactTitle: "Contact",
    contactBody:
      "I'm looking for junior QA analyst, manual tester, application support and junior developer roles in the Montréal area and across Québec. The fastest way to reach me is email or LinkedIn.",
    footerNote: "Built with Next.js, TypeScript and Tailwind CSS. Deployed on Vercel.",
  },
  fr: {
    nav: { about: "À propos", skills: "Compétences", projects: "Projets", experience: "Expérience", education: "Formation", contact: "Contact" },
    heroKicker: "Montréal, Québec · Bilingue FR / EN",
    heroRole: "Analyste QA junior · Testeur logiciel manuel",
    heroRole2: "Développeur full-stack junior",
    heroTagline:
      "Je teste les logiciels comme les utilisateurs les brisent — et je construis les outils que les équipes QA aimeraient avoir. Tests manuels, tests d'API avec Postman et développement full-stack en TypeScript et C#/.NET.",
    heroCtaProjects: "Voir les projets",
    heroCtaContact: "Me contacter",
    stats: [
      { value: "42", label: "cas de test manuels documentés" },
      { value: "52", label: "requêtes API Postman" },
      { value: "7", label: "API REST développées en entreprise" },
      { value: "6", label: "projets portfolio sur GitHub" },
    ],
    aboutTitle: "À propos",
    aboutBody: [
      "Je suis analyste QA et développeur basé à Montréal. Mon parcours va d'un baccalauréat en systèmes d'information de gestion à l'ISG Tunis, à des postes en développement logiciel à Tunis et à Montréal, jusqu'à l'assurance qualité manuelle — la discipline où mon expérience de développeur devient un atout : je lis le code, je comprends les API et je rédige des rapports de bogues directement exploitables par les développeurs.",
      "Chez MagInspire à Montréal, j'ai développé des fonctionnalités full-stack avec Next.js, React et TypeScript, dont 4 API REST appuyées par PostgreSQL et Prisma. Chez WazoLab à Tunis, j'ai développé avec Angular et TypeScript, créé 3 API REST et effectué des tests fonctionnels et du dépannage au sein d'une équipe Agile — le travail qui m'a attiré vers la QA.",
      "Je détiens aussi un diplôme d'études professionnelles en design graphique du CFP Pierre-Dupuy à Montréal, ce qui influence mon regard sur les interfaces : l'espacement, la hiérarchie et les détails que les utilisateurs remarquent en premier. Je travaille professionnellement en français et en anglais.",
    ],
    skillsTitle: "Compétences",
    skillGroups: [
      {
        title: "QA manuelle",
        items: ["Tests fonctionnels", "Conception et exécution de cas de test", "Tests de régression", "Rapports de bogues", "Suivi des défauts", "Tests d'API avec Postman", "Tests d'API REST"],
      },
      {
        title: "Développement",
        items: ["TypeScript", "JavaScript", "C# / .NET", "Python", "SQL", "React", "Next.js", "Angular", "PostgreSQL", "MySQL", "Prisma", "Docker", "Git et GitHub"],
      },
      {
        title: "Méthodes et outils",
        items: ["Agile / Scrum", "Cycle de vie logiciel (SDLC)", "Trello", "Confluence", "Vercel"],
      },
    ],
    projectsTitle: "Projets",
    projectsIntro:
      "Chaque projet ci-dessous est public sur GitHub. Les projets QA documentent des tests manuels uniquement — aucune prétention d'automatisation, conformément à mon expérience professionnelle.",
    inDevelopment: "En développement",
    viewGithub: "Voir sur GitHub",
    experienceTitle: "Expérience",
    experience: [
      {
        role: "Développeur full-stack",
        org: "MagInspire — Montréal",
        period: "nov. 2025 – févr. 2026",
        points: [
          "Développement de fonctionnalités full-stack avec Next.js, React et TypeScript",
          "Conception et livraison de 4 API REST avec PostgreSQL et Prisma",
          "Développement avec Docker, flux Git, déploiement sur Vercel",
        ],
      },
      {
        role: "Analyste-développeur logiciel",
        org: "WazoLab — Tunis",
        period: "févr. – juin 2024",
        points: [
          "Développement d'applications Web avec Angular et TypeScript",
          "Création de 3 API REST; tests fonctionnels et dépannage",
          "Travail en équipe Agile/Scrum sur l'ensemble du cycle de vie logiciel",
        ],
      },
      {
        role: "Développeur d'applications C#/.NET (projet universitaire)",
        org: "ISG Tunis",
        period: "mars – mai 2023",
        points: ["Application de bureau en C#/.NET avec MySQL", "Validation des données et gestion structurée des erreurs"],
      },
    ],
    educationTitle: "Formation",
    education: [
      {
        degree: "Baccalauréat en systèmes d'information de gestion",
        school: "ISG Tunis, Université de Tunis",
        period: "2021 – 2024",
      },
      {
        degree: "Diplôme d'études professionnelles en design graphique",
        school: "CFP Pierre-Dupuy, Montréal",
        period: "2025 – 2026",
      },
    ],
    contactTitle: "Contact",
    contactBody:
      "Je cherche des postes d'analyste QA junior, de testeur manuel, de soutien applicatif et de développeur junior dans la région de Montréal et partout au Québec. Le moyen le plus rapide de me joindre est le courriel ou LinkedIn.",
    footerNote: "Conçu avec Next.js, TypeScript et Tailwind CSS. Déployé sur Vercel.",
  },
} as const;

export interface Project {
  name: string;
  repo: string;
  status: "live" | "in-development";
  stack: string[];
  en: string;
  fr: string;
  highlight: { en: string; fr: string };
}

export const projects: Project[] = [
  {
    name: "qa-bug-tracker",
    repo: "https://github.com/ahmeddtemimi/qa-bug-tracker",
    status: "live",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "GitHub Actions"],
    en: "Bug tracking and test management platform with a role-guarded defect lifecycle — developers cannot verify their own fixes. Test executions link directly to the defects they uncover.",
    fr: "Plateforme de suivi de bogues et de gestion des tests avec un cycle de vie des défauts protégé par rôles — un développeur ne peut pas vérifier sa propre correction. Les exécutions de tests sont liées aux défauts qu'elles révèlent.",
    highlight: { en: "39 tests · green CI", fr: "39 tests · CI verte" },
  },
  {
    name: "qa-test-documentation",
    repo: "https://github.com/ahmeddtemimi/qa-test-documentation",
    status: "live",
    stack: ["Manual QA", "Test planning", "Traceability"],
    en: "Complete manual QA pack for qa-bug-tracker: test plan, 42 test cases across auth, roles, lifecycle and API, traceability matrix, sample bug reports, regression checklist and a test summary report.",
    fr: "Dossier QA manuel complet pour qa-bug-tracker : plan de test, 42 cas de test (authentification, rôles, cycle de vie, API), matrice de traçabilité, exemples de rapports de bogues, liste de régression et rapport de synthèse.",
    highlight: { en: "42 test cases · 6 bug reports", fr: "42 cas de test · 6 rapports de bogues" },
  },
  {
    name: "api-testing-postman",
    repo: "https://github.com/ahmeddtemimi/api-testing-postman",
    status: "live",
    stack: ["Postman", "REST API", "Manual testing"],
    en: "Manual API testing collection for the qa-bug-tracker REST API, including negative cases: 401 unauthenticated, 403 wrong role, 422 validation, illegal lifecycle transitions.",
    fr: "Collection de tests d'API manuels pour l'API REST de qa-bug-tracker, incluant les cas négatifs : 401 non authentifié, 403 mauvais rôle, 422 validation, transitions de cycle de vie illégales.",
    highlight: { en: "52 requests · 48-check checklist", fr: "52 requêtes · liste de 48 vérifications" },
  },
  {
    name: "ecommerce-api",
    repo: "https://github.com/ahmeddtemimi/ecommerce-api",
    status: "live",
    stack: ["ASP.NET Core", "C#", "Next.js", "TypeScript", "PostgreSQL"],
    en: "Full-stack e-commerce: ASP.NET Core API with JWT auth, server-side cart and a single PricingService so promo, shipping and total can never disagree — plus a Next.js storefront with a standalone demo mode.",
    fr: "Commerce électronique full-stack : API ASP.NET Core avec authentification JWT, panier côté serveur et un PricingService unique pour que promotion, livraison et total ne puissent jamais diverger — plus une boutique Next.js avec mode démo autonome.",
    highlight: { en: "Green CI · live demo mode", fr: "CI verte · mode démo en ligne" },
  },
  {
    name: "task-platform",
    repo: "https://github.com/ahmeddtemimi/task-platform",
    status: "live",
    stack: ["Angular", "TypeScript", "ASP.NET Core", "C#"],
    en: "SaaS Kanban task platform: projects with member roles, drag-and-drop boards, task detail panel with comments, and an ASP.NET Core backend with centralized access checks.",
    fr: "Plateforme de tâches Kanban de type SaaS : projets avec rôles de membres, tableaux glisser-déposer, panneau de détail avec commentaires et backend ASP.NET Core avec contrôles d'accès centralisés.",
    highlight: { en: "Angular + .NET full-stack", fr: "Full-stack Angular + .NET" },
  },
  {
    name: "HelpDesk Pro",
    repo: "https://github.com/ahmeddtemimi/helpdesk-pro",
    status: "in-development",
    stack: ["Next.js", "Express", "PostgreSQL", "Prisma", "Manual QA docs"],
    en: "IT help desk management platform: tickets with SLA tracking, IT asset management, notifications, activity logs and role-based dashboards — shipped with a full manual QA documentation pack.",
    fr: "Plateforme de gestion de soutien TI : billets avec suivi des SLA, gestion des actifs informatiques, notifications, journaux d'activité et tableaux de bord par rôle — livrée avec un dossier complet de documentation QA manuelle.",
    highlight: { en: "Flagship project · in development", fr: "Projet phare · en développement" },
  },
];
