import {
  CaseStudy,
  ArchiveProject,
  CapabilityGroup,
  WorkflowStage,
  ExperienceItem,
  EducationItem,
  CertificationItem,
} from '../types';

export const personalInfo = {
  name: 'Muhammad Imran',
  roleTitle: 'Full Stack Developer & DevOps Engineer',
  headline: 'Engineering business software and reliable delivery pipelines.',
  intro:
    'I build production web applications, ERP, CRM, and invoicing systems with React, Next.js, Node.js, PHP, and Laravel — paired with Docker, Linux, and GitHub Actions automation.',
  location: 'Faisalabad, Pakistan',
  workMode: 'Remote & Relocation Ready',
  availability: 'Open to full-time engineering roles and client engagements',
  email: 'imranusman1710@gmail.com',
  phone: '+92 311 1593570',
  whatsappUrl: 'https://wa.me/923111593570',
  githubUrl: 'https://github.com/Imrannro',
  githubHandle: 'github.com/Imrannro',
  linkedinUrl: 'https://linkedin.com/in/muhammadimrandev10',
  linkedinHandle: 'linkedin.com/in/muhammadimrandev10',
  portfolioUrl: 'https://imran-portfolio-self.vercel.app',
  portfolioDisplay: 'imran-portfolio-self.vercel.app',
  avatarWebp: '/profile.webp',
  avatarFallback: '/profile.png',
  languages: ['Urdu (Native)', 'English (Professional Working Proficiency)'],
};

export const heroPillars = [
  {
    title: 'Frontend Systems',
    detail: 'React, Next.js, TypeScript, accessible interfaces',
  },
  {
    title: 'Backend & APIs',
    detail: 'Node.js, PHP, Laravel, relational data modeling',
  },
  {
    title: 'Business Applications',
    detail: 'ERP, CRM, invoicing, operational workflows',
  },
  {
    title: 'DevOps & Automation',
    detail: 'Docker, Linux, GitHub Actions, CI/CD delivery',
  },
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: 'an-textile',
    index: '01',
    title: 'AN Textile Mills',
    subtitle: 'Corporate & Investor Relations Portal',
    domain: 'Business & Enterprise',
    scope: 'Corporate & PSX Investor Web Platform',
    visibility: 'private',
    liveUrl: 'https://antextile.vercel.app/',
    preview: {
      kind: 'screenshot',
      layout: 'browser-companion',
      accentHex: '#10B981',
      imageWebp: '/projects/an-textile-ui.webp',
      imageSrc: '/projects/an-textile-ui.jpg',
      imageWidth: 1280,
      imageHeight: 800,
      imageAlt: 'AN Textile Mills Limited corporate and PSX investor portal desktop view',
      mobileImageWebp: '/projects/an-textile-mobile.webp',
      mobileImageSrc: '/projects/an-textile-mobile.jpg',
      mobileImageAlt: 'AN Textile Mills Limited mobile navigation and hero view',
      urlLabel: 'antextile.vercel.app',
      caption: 'Corporate spinning portal & searchable PSX (ANTM) investor archive',
      supportsLiveEmbed: true,
    },
    summary:
      'Corporate and investor relations site built for AN Textile Mills Limited (PSX: ANTM), combining manufacturing company pages with a searchable archive of 52 regulatory filings, financial charts, and bilingual shareholder disclosures.',
    roleSummary:
      'Built the frontend structure, searchable 52-filing financial document table, Recharts operational charts, and responsive corporate page layout deployed on Vercel.',
    context:
      'Publicly listed textile manufacturers need reliable investor access to audited annual reports, half-yearly reviews, election notices, and English/Urdu proxy forms alongside their corporate profile.',
    architectureNotes:
      'React and TypeScript single-page architecture with Tailwind CSS design tokens, interactive Recharts production/equity visualizations, Motion transitions, and structured client-side filtering across 52 fiscal reports.',
    highlights: [
      'Searchable archive covering 52 audited annual, half-yearly, and quarterly PDF filings',
      'Interactive Recharts visualizations for production trends and equity shareholding structure',
      'Dedicated governance modules for Board composition, EOGM notices, and English/Urdu proxy forms',
    ],
    responsibilities: [
      'Built modular corporate, governance, and investor relations sections using React, TypeScript, and Tailwind CSS',
      'Implemented searchable and chronologically sortable financial document tables linking directly to official PDF filings',
      'Integrated Recharts data views for production metrics and shareholding breakdowns with responsive container sizing',
      'Refined layout accessibility, Motion transitions, and cross-device readability before production deployment',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Motion', 'Vite'],
  },
  {
    id: 'business-management-system',
    index: '02',
    title: 'Business Management System',
    subtitle: 'Invoicing, Purchases & Party Ledger Suite',
    domain: 'Business & Enterprise',
    scope: 'Full-Stack Financial & Operations App',
    visibility: 'private',
    liveUrl: 'https://easy-digital-invoicing.vercel.app/',
    preview: {
      kind: 'screenshot',
      layout: 'monitor-stand',
      accentHex: '#0EA5E9',
      imageWebp: '/projects/bms-ui.webp',
      imageSrc: '/projects/bms-ui.jpg',
      imageWidth: 1280,
      imageHeight: 800,
      imageAlt: 'Business Management System portal showing FBR Sales Tax access and authentication',
      mobileImageWebp: '/projects/bms-mobile.webp',
      mobileImageSrc: '/projects/bms-mobile.jpg',
      mobileImageAlt: 'Business Management System mobile login and FBR portal view',
      urlLabel: 'easy-digital-invoicing.vercel.app',
      caption: 'Role-authenticated invoicing, purchase registers, party ledgers & FBR portal',
      supportsLiveEmbed: true,
    },
    summary:
      'Comprehensive invoicing, purchase tracking, and party-ledger management system designed to keep sales receivables, supplier payables, product trade summaries, and running account balances organized in one operational portal.',
    roleSummary:
      'Architected and built the interactive invoicing, buyer/supplier ledger reconciliation, PDF/Excel reporting exports, Firebase data persistence, and role-restricted backup tooling.',
    context:
      'Built for real trading and business workflows where manual spreadsheets fail to reconcile split payments, multi-party invoices, and running debit/credit balances cleanly.',
    architectureNotes:
      'React & TypeScript operational UI backed by Firebase persistence, running client-side PDF generation (jsPDF), multi-sheet Excel workbook exports (SheetJS), and role-gated ZIP archive backups.',
    highlights: [
      'Chronological Buyer & Supplier party ledgers with running debit/credit balance calculation',
      'Executive Business Summary filtering across parties, products, sales receivables, and purchase payables',
      'Automated PDF invoice statements (jsPDF), Excel workbook exports, and admin-restricted ZIP system backups',
    ],
    responsibilities: [
      'Designed unified data models and Firebase integration for parties, commodities, sales invoices, purchase bills, and settlements',
      'Implemented interactive ledger views with clickable invoice drill-downs and real-time search/date filtering',
      'Engineered client-side PDF statements via jsPDF and multi-table Excel exports for accounting reconciliation',
      'Enforced permission boundaries restricting full system ZIP backup exports to authorized administrators',
    ],
    stack: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'jsPDF', 'SheetJS (XLSX)', 'Lucide'],
  },
  {
    id: 'vintage-boutique',
    index: '03',
    title: 'Vintage Boutique',
    subtitle: 'Vintage Hoe — Roma Norte Archive',
    domain: 'Editorial & Interactive',
    scope: 'Editorial Brand & Archival Lookbook',
    visibility: 'private',
    liveUrl: 'https://vintage-hoe-roma.vercel.app/',
    preview: {
      kind: 'screenshot',
      layout: 'editorial-spread',
      accentHex: '#D4A373',
      imageWebp: '/projects/vintage-boutique-ui.webp',
      imageSrc: '/projects/vintage-boutique-ui.jpg',
      imageWidth: 1280,
      imageHeight: 800,
      imageAlt: 'Vintage Hoe Roma Norte editorial website with Bodoni Moda headline and monochrome photography',
      mobileImageWebp: '/projects/vintage-boutique-mobile.webp',
      mobileImageSrc: '/projects/vintage-boutique-mobile.jpg',
      mobileImageAlt: 'Vintage Hoe mobile lookbook layout with Jalapa 27 coordinates',
      urlLabel: 'vintage-hoe-roma.vercel.app',
      caption: 'Warm-paper editorial lookbook & curated archive for Roma Norte, Mexico City',
      supportsLiveEmbed: true,
    },
    summary:
      'Editorial website and digital archive for Vintage Hoe, a vintage and upcycled clothing boutique at Jalapa 27 in Roma Norte, Mexico City.',
    roleSummary:
      'Built the editorial layout, Bodoni Moda and Italiana typography system, Motion transitions, archival garment categories, and interactive catalog search.',
    context:
      'Rather than looking like a standard online store, the boutique needed an editorial lookbook highlighting garment provenance, circular tailoring, and curated archive pieces.',
    architectureNotes:
      'React and TypeScript frontend styled with custom warm paper (#F8F6F0) palette, high-contrast serif display pairings (Bodoni Moda & Italiana), Space Mono metadata indices, and interactive search overlay.',
    highlights: [
      'Curated archival taxonomy spanning Historical Resale, One-of-a-Kind Silhouettes, Circular Craft, and Accessories',
      'Detailed provenance cards highlighting textile composition, era context, and atelier origin',
      'Interactive search overlay and editorial section pacing tailored for desktop and mobile viewing',
    ],
    responsibilities: [
      'Translated boutique heritage and physical Roma Norte atmosphere into a restrained editorial web layout',
      'Implemented custom serif/sans/mono typographic hierarchy and warm off-white color discipline',
      'Built smooth Motion transitions, category navigation, and client-side garment archive search',
      'Optimized responsive image cropping and viewport pacing across mobile and wide desktop displays',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lucide', 'Vite'],
  },
  {
    id: 'shaadiweb',
    index: '04',
    title: 'ShaadiWeb',
    subtitle: 'Web Development / Digital Wedding Invitations',
    domain: 'Editorial & Interactive',
    scope: 'Web Development / Digital Wedding Invitations',
    visibility: 'private',
    liveUrl: 'https://shadiwebpk.vercel.app/',
    preview: {
      kind: 'screenshot',
      layout: 'browser-companion',
      accentHex: '#C9A45C',
      imageWebp: '/projects/shaadiweb-ui.webp',
      imageSrc: '/projects/shaadiweb-ui.jpg',
      imageWidth: 1280,
      imageHeight: 800,
      imageAlt: 'ShaadiWeb desktop website showing personalized digital wedding invitation hero, live ceremony countdown, and interactive phone preview',
      mobileImageWebp: '/projects/shaadiweb-mobile.webp',
      mobileImageSrc: '/projects/shaadiweb-mobile.jpg',
      mobileImageAlt: 'ShaadiWeb responsive mobile layout featuring English and Urdu switch, actions, and live countdown',
      urlLabel: 'shadiwebpk.vercel.app',
      caption: 'Bilingual EN/Urdu digital wedding invitations, live countdown, palette switcher & venue maps',
      supportsLiveEmbed: true,
    },
    summary:
      'ShaadiWeb is a personalized digital wedding invitation experience designed to bring traditional Pakistani wedding celebrations into a beautiful, interactive online format.',
    roleSummary:
      'Designed and built the responsive digital wedding invitation platform featuring interactive card/website previews, bilingual English & Urdu editions, live event countdowns, palette switching, and WhatsApp sharing flows.',
    context:
      'Families celebrating Mehndi, Barat, Nikkah, and Walima ceremonies needed a refined alternative to generic static images—combining personalized wedding websites, bilingual Urdu & English typography, venue navigation, and instant WhatsApp sharing.',
    architectureNotes:
      'React and TypeScript single-page experience pairing Cormorant Garamond, Plus Jakarta Sans, and Noto Nastaliq Urdu typography with an interactive wedding palette studio, bilingual EN/Urdu script switching, live countdown state, and curated theme filtering.',
    highlights: [
      'Interactive wedding showcase with live ceremony countdown, multi-event schedules (Mehndi, Barat, Walima), Google Maps venue navigation, and RSVP details',
      'Bilingual English & Urdu (اردو) interface switching paired with an interactive color-palette and card-finish studio',
      'Curated aesthetic gallery with category filtering, background audio controls, and WhatsApp-optimized link sharing across mobile and desktop',
    ],
    responsibilities: [
      'Built an interactive invitation previewer allowing couples to test color palettes, card finishes, English/Urdu scripts, and multi-tab event schedules live',
      'Engineered live countdown timers and multi-event schedule layouts tailored for Pakistani and international wedding ceremonies',
      'Crafted responsive desktop and mobile choreography pairing Cormorant Garamond editorial serifs with Noto Nastaliq Urdu calligraphy',
      'Integrated direct WhatsApp consultation flows, Google Maps venue links, and interactive FAQ and package comparison sections',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Google Fonts', 'Vite'],
  },
  {
    id: 'liberu-group',
    index: '05',
    title: 'Liberu Group',
    subtitle: 'Enterprise Software & Technology Holding Portal',
    domain: 'Business & Enterprise',
    scope: 'Corporate Architecture & Enquiry Platform',
    visibility: 'private',
    liveUrl: 'https://liberugroup.vercel.app/',
    preview: {
      kind: 'screenshot',
      layout: 'browser-layered',
      accentHex: '#F59E0B',
      imageWebp: '/projects/liberu-group-ui.webp',
      imageSrc: '/projects/liberu-group-ui.jpg',
      imageWidth: 1280,
      imageHeight: 800,
      imageAlt: 'Liberu Group corporate website showing UK holding structure and division navigation',
      mobileImageWebp: '/projects/liberu-group-mobile.webp',
      mobileImageSrc: '/projects/liberu-group-mobile.jpg',
      mobileImageAlt: 'Liberu Group mobile layout with division navigation and direct enquiry actions',
      urlLabel: 'liberugroup.vercel.app',
      caption: 'UK holding overview, three-division directory & validated solution enquiry router',
      supportsLiveEmbed: true,
    },
    summary:
      'Corporate site for Liberu Group Ltd, a UK technology holding group coordinating open-source Laravel and Filament platforms, IT consulting, and managed cloud hosting.',
    roleSummary:
      'Built the corporate site, division directory (Software, Services, Hosting), client-side enquiry validation and division routing, and page transitions.',
    context:
      'The group needed to explain a three-division structure clearly—separating open-source software work from commercial consulting and managed hosting—while validating incoming project enquiries.',
    architectureNotes:
      'React and TypeScript frontend built on a deep navy (#070D1E) surface palette with Figtree, Plus Jakarta Sans, and JetBrains Mono typography, structured field validation, and WhatsApp follow-up links.',
    highlights: [
      'Clear structural breakdown across Liberu Software, Liberu Services, and Liberu Hosting divisions',
      'Multi-field technical enquiry form with input validation, timeline selection, and reference IDs',
      'Governance and UK headquarters pages structured for partner and client review',
    ],
    responsibilities: [
      'Implemented the dark corporate layout, Figtree/JetBrains Mono typography, and division navigation',
      'Built multi-step enquiry validation covering project scope, email, phone, and target division',
      'Added confirmation feedback and enquiry reference generation on form submission',
      'Structured WhatsApp direct links and governance disclosures across desktop and mobile viewports',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lucide', 'Vite'],
  },
];

export const archiveProjectsData: ArchiveProject[] = [
  {
    id: 'whatsapp-crm-platform',
    title: 'WhatsApp Business API CRM Platform',
    category: 'Full-Stack CRM & Webhooks',
    summary:
      'Omnichannel CRM and helpdesk integrating WhatsApp Business Cloud API webhooks, real-time agent assignment, RBAC, and PostgreSQL/Prisma persistence.',
    stack: ['Next.js', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
    repoUrl: 'https://github.com/Imrannro/WhatsApp-Business-API-CRM-Platform',
  },
  {
    id: 'evora-clinic',
    title: 'Evora — Skin & Wellness Clinic',
    category: 'Frontend & Hybrid Wrapper',
    summary:
      'Web application and Android Kotlin project wrapper built for a skin and wellness clinic.',
    stack: ['React', 'TypeScript', 'Vite', 'Kotlin'],
    repoUrl: 'https://github.com/Imrannro/Evora',
    liveUrl: 'https://evora-tau.vercel.app',
  },
  {
    id: 'aurelio-ecommerce',
    title: 'Aurelio Store & Payment Gateway API',
    category: 'Backend & Checkout API',
    summary:
      'Node.js, Express, and SQLite storefront backend supporting user auth, product orders, JazzCash, EasyPaisa, card, bank transfer, and COD flows.',
    stack: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
    repoUrl: 'https://github.com/Imrannro/E-commerce-claude',
  },
  {
    id: 'crm-laravel-example',
    title: 'Laravel CRM & CI Configuration Lab',
    category: 'PHP / Laravel & DevOps',
    summary:
      'Laravel CRM codebase exploration configured with Docker environments, CircleCI, and GitHub Actions workflows.',
    stack: ['PHP', 'Laravel', 'Docker', 'GitHub Actions'],
    repoUrl: 'https://github.com/Imrannro/crm-laravel-example',
  },
  {
    id: 'freestyle-jenkins',
    title: 'FreestyleJenkins',
    category: 'CI Automation Experiment',
    summary:
      'Minimal Java build and Jenkins freestyle job testbed exploring automated pipeline execution.',
    stack: ['Java', 'Jenkins', 'CI'],
    repoUrl: 'https://github.com/Imrannro/FreestyleJenkins',
  },
  {
    id: 'softforge',
    title: 'SoftForge',
    category: 'Web Experiment',
    summary:
      'Early TypeScript web interface exploration for a software engineering services landing concept.',
    stack: ['TypeScript', 'React'],
    repoUrl: 'https://github.com/Imrannro/SoftForge',
  },
];

export const capabilitiesData: CapabilityGroup[] = [
  {
    id: 'frontend',
    step: '01',
    title: 'Frontend',
    shortLabel: 'Frontend',
    summary: 'Component interfaces engineered for clarity, responsiveness, and strict type safety.',
    items: [
      {
        id: 'react',
        name: 'React',
        detail: 'Component architecture, state orchestration, accessible interactive UIs',
        plainSummary:
          'Builds fast, interactive web interfaces out of modular, reusable components so complex applications stay maintainable as features grow.',
        howApplied:
          'Used across production portals, invoicing ledgers, investor dashboards, and editorial web apps with clean state boundaries and hooks.',
        connectsTo: ['nextjs', 'typescript', 'tailwind', 'rest-apis', 'dashboards'],
        usedIn: [
          { label: 'AN Textile Mills', targetId: 'project-an-textile' },
          { label: 'Business Management System', targetId: 'project-business-management-system' },
        ],
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        detail: 'App Router architecture, hybrid rendering, API routes, production optimization',
        plainSummary:
          'A full-stack React framework that handles routing, server rendering, and backend endpoints together for fast-loading web products.',
        howApplied:
          'Structured multi-view client portals and omnichannel CRM interfaces combining server-backed data loading with responsive client interactions.',
        connectsTo: ['react', 'typescript', 'nodejs', 'rest-apis', 'crm'],
        usedIn: [
          { label: 'WhatsApp Business CRM', targetId: 'archive' },
        ],
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        detail: 'Strict type contracts across UI components, API payloads, and domain models',
        plainSummary:
          'Adds strict data-shape checking on top of JavaScript so bugs and mismatched API fields are caught before code ever reaches production.',
        howApplied:
          'Enforced across frontend state, form validation, and Node.js API contracts alongside automated tsc checks in CI pipelines.',
        connectsTo: ['react', 'nextjs', 'javascript', 'nodejs', 'rest-apis', 'testing'],
        usedIn: [
          { label: 'Liberu Group', targetId: 'project-liberu-group' },
          { label: 'Business Management System', targetId: 'project-business-management-system' },
        ],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        detail: 'Core browser & Node.js runtime fluency, async orchestration, DOM standards',
        plainSummary:
          'The foundational language powering interactive browser behavior and asynchronous web application logic.',
        howApplied:
          'Applied across browser APIs, async fetch lifecycles, client-side PDF/Excel generation, and Express backend services.',
        connectsTo: ['typescript', 'react', 'nodejs', 'debugging'],
        usedIn: [
          { label: 'Aurelio Store API', targetId: 'archive' },
        ],
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        detail: 'Tokenized design systems, responsive grids, accessible contrast & typography',
        plainSummary:
          'A utility-first styling system used to build consistent, responsive layouts across desktop and mobile without bloated CSS.',
        howApplied:
          'Paired with CSS custom design tokens to craft restrained editorial layouts, tabular data ledgers, and responsive dark/light interfaces.',
        connectsTo: ['react', 'nextjs', 'dashboards'],
        usedIn: [
          { label: 'Vintage Boutique', targetId: 'project-vintage-boutique' },
          { label: 'ShaadiWeb', targetId: 'project-shaadiweb' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    step: '02',
    title: 'Backend',
    shortLabel: 'Backend',
    summary: 'Server-side business rules, validated APIs, and relational data integrity.',
    items: [
      {
        id: 'nodejs',
        name: 'Node.js',
        detail: 'Express REST services, webhook ingestion, authentication & middleware',
        plainSummary:
          'Runs fast JavaScript/TypeScript backend services that handle user requests, third-party webhooks, and database operations.',
        howApplied:
          'Built RESTful backend services, payment gateway endpoints, and webhook processors with structured validation and error handling.',
        connectsTo: ['rest-apis', 'typescript', 'sql', 'docker', 'integrations'],
        usedIn: [
          { label: 'WhatsApp Business CRM', targetId: 'archive' },
          { label: 'Aurelio Store API', targetId: 'archive' },
        ],
      },
      {
        id: 'php',
        name: 'PHP',
        detail: 'Server-side web engineering, structured domain logic, production maintenance',
        plainSummary:
          'A widely deployed server-side language well suited for durable business applications, back-office tools, and web APIs.',
        howApplied:
          'Used to maintain and extend business logic, request validation, and database-driven workflows in enterprise-oriented applications.',
        connectsTo: ['laravel', 'sql', 'rest-apis', 'erp'],
      },
      {
        id: 'laravel',
        name: 'Laravel',
        detail: 'MVC architecture, Eloquent ORM, role-based access, business application APIs',
        plainSummary:
          'A structured PHP framework that streamlines building secure user authentication, database models, and business workflows.',
        howApplied:
          'Applied to modular ERP, CRM, and invoicing architectures featuring relational models, authorization boundaries, and clean API endpoints.',
        connectsTo: ['php', 'sql', 'rest-apis', 'erp', 'crm', 'invoicing'],
        usedIn: [
          { label: 'Laravel CRM Lab', targetId: 'archive' },
        ],
      },
      {
        id: 'rest-apis',
        name: 'REST APIs',
        detail: 'Predictable resource endpoints, payload validation, status codes & integration contracts',
        plainSummary:
          'Clean communication bridges allowing web interfaces, mobile apps, and external services to exchange data reliably and securely.',
        howApplied:
          'Designed JSON contracts, server-side input validation, webhook handlers, and error boundaries linking frontends with databases and external APIs.',
        connectsTo: ['react', 'nodejs', 'laravel', 'sql', 'integrations'],
      },
      {
        id: 'sql',
        name: 'SQL',
        detail: 'Normalized relational schemas, foreign-key integrity, MySQL, PostgreSQL & SQLite',
        plainSummary:
          'Structured relational databases that store financial records, customer accounts, and orders safely without losing consistency.',
        howApplied:
          'Modeled normalized schemas for customers, line items, invoices, payments, and audit logs using PostgreSQL, Prisma, MySQL, and SQLite.',
        connectsTo: ['nodejs', 'laravel', 'erp', 'invoicing', 'crm'],
      },
    ],
  },
  {
    id: 'devops',
    step: '03',
    title: 'DevOps',
    shortLabel: 'DevOps',
    summary: 'Containerized runtime parity, Linux administration, and automated release pipelines.',
    items: [
      {
        id: 'docker',
        name: 'Docker',
        detail: 'Multi-stage Dockerfiles, Compose stacks, lean isolated runtime containers',
        plainSummary:
          'Packages an application and all its dependencies into a portable container so it behaves identically on a developer laptop and production server.',
        howApplied:
          'Authored multi-stage Dockerfiles and Docker Compose setups separating build toolchains from lean production containers.',
        connectsTo: ['linux', 'cicd', 'deployment-automation', 'nodejs'],
      },
      {
        id: 'linux',
        name: 'Linux',
        detail: 'Server environment setup, process management, permissions, log diagnostics',
        plainSummary:
          'The reliable server operating system running most modern cloud backends, containers, and production web infrastructure.',
        howApplied:
          'Managed server environments, filesystem permissions, environment configuration, and live service logs during deployment and debugging.',
        connectsTo: ['docker', 'bash', 'deployment-automation', 'debugging'],
      },
      {
        id: 'bash',
        name: 'Bash',
        detail: 'Defensive shell scripting for environment setup, health checks & release tasks',
        plainSummary:
          'Command-line automation scripts that replace repetitive, error-prone manual server commands with repeatable instructions.',
        howApplied:
          'Written scripts to validate environment variables, automate build checks, restart services cleanly, and verify HTTP health endpoints.',
        connectsTo: ['linux', 'cicd', 'deployment-automation', 'automation'],
      },
      {
        id: 'github-actions',
        name: 'GitHub Actions',
        detail: 'YAML workflows, pull-request checks, branch protection, scoped secrets',
        plainSummary:
          'Automated workflows inside GitHub that test and verify every code change before it can be merged or shipped.',
        howApplied:
          'Configured multi-stage YAML workflows running lockfile installs, type-checking, linting, automated tests, and build verification.',
        connectsTo: ['cicd', 'docker', 'testing', 'deployment-automation'],
      },
      {
        id: 'cicd',
        name: 'CI/CD',
        detail: 'Continuous integration quality gates and predictable release delivery',
        plainSummary:
          'An automated assembly line for software: every change is tested, built, and prepared for release without manual guesswork.',
        howApplied:
          'Designed repeatable lint, typecheck, test, and container build pipelines enforcing quality gates across pull requests and main branches.',
        connectsTo: ['github-actions', 'docker', 'testing', 'deployment-automation'],
      },
      {
        id: 'deployment-automation',
        name: 'Deployment Automation',
        detail: 'Zero-guesswork environment parity, repeatable releases & post-deploy checks',
        plainSummary:
          'Turns software releases from risky manual uploads into repeatable, verifiable pushes across staging and production.',
        howApplied:
          'Paired GitHub Actions, Vercel/Linux hosts, environment isolation, and health-check scripts to keep deployments predictable.',
        connectsTo: ['docker', 'linux', 'bash', 'github-actions', 'cicd'],
      },
    ],
  },
  {
    id: 'business',
    step: '04',
    title: 'Business Software',
    shortLabel: 'Business Systems',
    summary: 'Operational systems structured around real billing, accounting, and team workflows.',
    items: [
      {
        id: 'erp',
        name: 'ERP',
        detail: 'Modular inventory, purchasing, party accounts & multi-role operations',
        plainSummary:
          'Centralized company software uniting purchases, inventory, sales records, and permissions so teams stop relying on scattered spreadsheets.',
        howApplied:
          'Engineered modular supplier/buyer registers, product commodity tracking, and role-restricted operational backups.',
        connectsTo: ['crm', 'invoicing', 'dashboards', 'sql', 'laravel'],
        usedIn: [
          { label: 'Business Management System', targetId: 'project-business-management-system' },
        ],
      },
      {
        id: 'crm',
        name: 'CRM',
        detail: 'Customer lifecycles, conversation routing, agent assignment & ticket workflows',
        plainSummary:
          'Helps businesses organize customer interactions, support conversations, and account history in one structured workspace.',
        howApplied:
          'Built multi-role customer account tracking and WhatsApp Cloud API helpdesk workflows with agent assignment and message history.',
        connectsTo: ['erp', 'integrations', 'nextjs', 'laravel', 'sql'],
        usedIn: [
          { label: 'WhatsApp Business CRM', targetId: 'archive' },
        ],
      },
      {
        id: 'invoicing',
        name: 'Invoicing Systems',
        detail: 'Line-item calculation, running debit/credit ledgers, PDF & Excel statements',
        plainSummary:
          'Handles customer billing, vendor bills, partial payments, and exportable account statements accurately.',
        howApplied:
          'Built full invoicing and party settlement ledgers featuring real-time receivables/payables, jsPDF statements, and SheetJS Excel workbooks.',
        connectsTo: ['erp', 'sql', 'react', 'laravel', 'workflow-automation'],
        usedIn: [
          { label: 'Business Management System', targetId: 'project-business-management-system' },
        ],
      },
      {
        id: 'dashboards',
        name: 'Dashboards',
        detail: 'Executive business summaries, Recharts analytics & filterable audit tables',
        plainSummary:
          'Clear visual summaries turning raw operational and financial data into readable charts and filterable tables for decision-makers.',
        howApplied:
          'Built interactive PSX investor production/equity charts and executive sales-vs-purchase financial summary portals.',
        connectsTo: ['react', 'tailwind', 'erp', 'invoicing'],
        usedIn: [
          { label: 'AN Textile Mills', targetId: 'project-an-textile' },
          { label: 'Business Management System', targetId: 'project-business-management-system' },
        ],
      },
      {
        id: 'integrations',
        name: 'Integrations',
        detail: 'WhatsApp Business API, payment gateways, PDF/XLSX exports & webhooks',
        plainSummary:
          'Connects core business software cleanly to external messaging platforms, payment providers, and accounting export formats.',
        howApplied:
          'Integrated WhatsApp Cloud API webhooks, Pakistani payment gateway flows (JazzCash/EasyPaisa), Firebase sync, and PDF/XLSX generators.',
        connectsTo: ['rest-apis', 'nodejs', 'crm', 'workflow-automation'],
        usedIn: [
          { label: 'WhatsApp Business CRM', targetId: 'archive' },
          { label: 'Aurelio Store API', targetId: 'archive' },
        ],
      },
      {
        id: 'workflow-automation',
        name: 'Workflow Automation',
        detail: 'Enquiry routing, status transitions, automated exports & validation rules',
        plainSummary:
          'Eliminates repetitive manual data entry by enforcing clear rules for approvals, enquiry routing, and report generation.',
        howApplied:
          'Implemented multi-division enquiry validation/routing, automated statement exports, and guarded invoice state transitions.',
        connectsTo: ['invoicing', 'integrations', 'automation', 'rest-apis'],
        usedIn: [
          { label: 'Liberu Group', targetId: 'project-liberu-group' },
        ],
      },
    ],
  },
  {
    id: 'ai-engineering',
    step: '05',
    title: 'AI-Assisted Engineering',
    shortLabel: 'AI-Assisted',
    summary: 'Accelerated implementation paired with strict human code review, debugging, and verification.',
    items: [
      {
        id: 'ai-coding',
        name: 'AI-Assisted Coding',
        detail: 'Pragmatic scaffolding, rapid prototyping & strict human architecture review',
        plainSummary:
          'Uses modern AI coding tools thoughtfully to speed up repetitive boilerplate while keeping human engineers fully responsible for design and security.',
        howApplied:
          'Applied to accelerate UI scaffolding and exploration, followed by line-by-line human code review, simplification, and security checks.',
        connectsTo: ['typescript', 'debugging', 'testing', 'automation'],
      },
      {
        id: 'debugging',
        name: 'Debugging',
        detail: 'Root-cause tracing across network payloads, logs, DB state & UI boundaries',
        plainSummary:
          'Systematically isolating why software fails—tracing issues to their true root cause rather than applying temporary patches.',
        howApplied:
          'Inspects API request/response payloads, server logs, container runtime output, and React state boundaries to resolve edge-case bugs cleanly.',
        connectsTo: ['javascript', 'linux', 'ai-coding', 'testing'],
      },
      {
        id: 'testing',
        name: 'Testing',
        detail: 'Type-checking, form & boundary validation, CI gates & functional verification',
        plainSummary:
          'Verifying that core features, edge cases, and security rules work reliably before software reaches end users.',
        howApplied:
          'Combines automated TypeScript/lint gates in GitHub Actions with manual boundary testing across auth, forms, and ledger math.',
        connectsTo: ['typescript', 'cicd', 'github-actions', 'ai-coding', 'debugging'],
      },
      {
        id: 'automation',
        name: 'Automation',
        detail: 'Scripted checks, repeatable builds, backup tooling & developer workflows',
        plainSummary:
          'Turning recurring engineering and operational tasks into reliable scripts and workflows so teams move faster with fewer mistakes.',
        howApplied:
          'Spans CI build pipelines, Bash operational helpers, automated system backups, and AI-assisted refactoring workflows.',
        connectsTo: ['bash', 'cicd', 'workflow-automation', 'ai-coding'],
      },
    ],
  },
];

export const workflowStagesData: WorkflowStage[] = [
  {
    id: 'architecture',
    step: '01',
    title: 'System & Domain Modeling',
    subtitle: 'Structure data and boundaries before writing UI.',
    description:
      'For ERP, CRM, invoicing, and client applications, reliability starts with clear entity relationships, explicit state transitions, and clean API contracts.',
    practices: [
      'Map operational workflows, user roles, and edge states before implementation',
      'Design normalized database schemas and explicit request/response contracts',
      'Separate business rules from presentation components so changes stay localized',
    ],
    artifactLabel: 'Domain Checklist',
    artifactLines: [
      'entities   -> customers, invoices, line_items, audit_logs',
      'states     -> draft | issued | paid | void (guarded transitions)',
      'boundaries -> typed API DTOs + server-side schema validation',
    ],
  },
  {
    id: 'ai-review',
    step: '02',
    title: 'AI-Assisted Coding with Human Review',
    subtitle: 'Use AI tools on routine boilerplate while owning architecture and debugging.',
    description:
      'I use AI coding assistants to speed up scaffolding and repetitive changes, followed by manual code review, root-cause debugging, and edge-case testing.',
    practices: [
      'Review every generated diff for security gaps, redundant queries, and missing edge states',
      'Trace runtime bugs manually through server logs, network payloads, and database state',
      'Simplify verbose generated patterns into plain, readable modules a team can maintain',
    ],
    artifactLabel: 'Review Discipline',
    artifactLines: [
      '1. verify auth & authorization checks on every endpoint',
      '2. inspect error paths, null states, and boundary inputs',
      '3. reproduce & fix root causes rather than masking symptoms',
    ],
  },
  {
    id: 'quality-gates',
    step: '03',
    title: 'Automated Quality Gates',
    subtitle: 'Catch regressions in CI before code reaches main.',
    description:
      'Every change passes through deterministic checks—static typing, linting, build verification, and automated tests—wired into GitHub Actions.',
    practices: [
      'Run TypeScript type-checking and linters on every pull request',
      'Verify production builds cleanly in a clean runner environment',
      'Enforce branch protection and environment-scoped secrets management',
    ],
    artifactLabel: '.github/workflows/ci.yml',
    artifactLines: [
      'on: [pull_request, push: [main]]',
      'steps: [checkout, install-lockfile, typecheck, lint, test, build]',
      'policy: block merge on non-zero exit status',
    ],
  },
  {
    id: 'delivery',
    step: '04',
    title: 'Containerized Delivery & Ops',
    subtitle: 'Predictable environments from local machine to Linux host.',
    description:
      'Applications are packaged with Docker and deployed via repeatable scripts on Linux hosts so production behavior matches development.',
    practices: [
      'Author multi-stage Dockerfiles to keep runtime containers lean and reproducible',
      'Externalize environment configuration cleanly without committed credentials',
      'Verify live endpoints, container logs, and rollback paths after deployment',
    ],
    artifactLabel: 'Dockerfile (Multi-Stage)',
    artifactLines: [
      'FROM node:22-alpine AS builder  # compile & bundle assets',
      'FROM node:22-alpine AS runtime  # minimal production artifacts',
      'HEALTHCHECK CMD curl -fsS http://localhost:3000/ || exit 1',
    ],
  },
];

export const aboutEditorialData = {
  kicker: 'About',
  headline: 'I care as much about how software runs in production as how it looks in the browser.',
  lead:
    'I’m Muhammad Imran, a Full Stack Developer and DevOps Engineer with a B.S. in Software Engineering from the National University of Modern Languages (NUML).',
  body:
    'Through remote software development with Liberu, previous DevOps work with Syntho, and building invoicing, ERP, and corporate web applications, I work comfortably across database schemas, frontend components, Docker environments, and CI/CD pipelines.',
  highlights: [
    { label: 'Role', value: 'Full Stack Developer & DevOps Engineer' },
    { label: 'Focus', value: 'Business software, invoicing & web apps' },
    { label: 'Education', value: 'B.S. Software Engineering · NUML' },
    { label: 'Operations', value: 'Docker, Linux & CI/CD automation' },
  ],
};

export const philosophyPrinciples: { numeral: string; title: string; statement: string }[] = [
  {
    numeral: '01',
    title: 'Start with the data model and edge cases',
    statement:
      'In business software, unclear entities and missing state checks cause the hardest bugs later. Getting schemas and permissions right early keeps the UI simple.',
  },
  {
    numeral: '02',
    title: 'Keep deployments scripted and predictable',
    statement:
      'Dockerfiles, automated CI checks, and Bash scripts beat manual server uploads. Releases should be routine, reproducible, and easy to inspect when something breaks.',
  },
  {
    numeral: '03',
    title: 'Review every line AI helps write',
    statement:
      'AI coding tools speed up scaffolding, but I treat generated code like any draft—checking logic, tracing bugs in logs, and testing edge cases myself.',
  },
  {
    numeral: '04',
    title: 'Prefer readable code over clever abstractions',
    statement:
      'Plain TypeScript, clear API contracts, and straightforward components stay maintainable long after initial delivery.',
  },
];

export const experienceData: ExperienceItem[] = [
  {
    role: 'Full Stack Software Developer',
    organization: 'Liberu',
    location: 'Remote',
    period: 'Remote Engagement',
    type: 'Full-Stack & Enterprise Software',
    narrative:
      'Remote software engineering contributing to modern web platforms, enterprise application architecture, and structured business systems.',
    points: [
      'Develop and refine web interfaces and full-stack application workflows across modern JavaScript/TypeScript and PHP/Laravel ecosystems',
      'Contribute to enterprise-oriented business software structures, clear enquiry/operational routing, and maintainable UI components',
      'Collaborate asynchronously in remote engineering workflows with version-controlled reviews and clean deployment practices',
    ],
    stack: ['React', 'TypeScript', 'Laravel', 'PHP', 'REST APIs', 'Tailwind CSS'],
  },
  {
    role: 'DevOps Engineer',
    organization: 'Syntho',
    location: 'Remote',
    period: 'Previous Experience',
    type: 'DevOps & Deployment Workflows',
    narrative:
      'Focused on infrastructure automation, repeatable build environments, and dependable deployment pipelines bridging code and production.',
    points: [
      'Maintained containerization setups, Linux host configurations, and scripted release workflows for predictable environment parity',
      'Worked on CI/CD automation, build verification, and deployment hygiene to reduce manual intervention during software delivery',
      'Supported debugging across runtime environments, configuration boundaries, and automated operational checks',
    ],
    stack: ['Docker', 'Linux', 'Bash', 'CI/CD', 'GitHub Actions', 'Deployment Automation'],
  },
  {
    role: 'DevOps Engineer Intern',
    organization: 'CodeAlpha',
    location: 'Remote, Pakistan',
    period: 'Jun 2026 – Aug 2026',
    type: 'Internship',
    narrative:
      'Hands-on internship structuring multi-stage CI/CD pipelines, branch protection rules, and release automation runbooks.',
    points: [
      'Configured multi-stage CI/CD workflows in GitHub Actions covering build, lint, test, and deployment verification',
      'Implemented branch protection policies, scoped repository secrets, and status checks to block failing merges',
      'Automated repetitive environment preparation tasks with Bash scripting and documented workflow guides',
    ],
    stack: ['GitHub Actions', 'YAML', 'Docker', 'Bash', 'Branch Protection'],
  },
];

export const educationData: EducationItem[] = [
  {
    degree: 'B.S. Software Engineering (BSSE)',
    institution: 'National University of Modern Languages (NUML), Faisalabad',
    period: 'Graduated Jul 2026',
    standing: 'CGPA 3.1 / 4.0',
    coursework: [
      'Software Engineering',
      'DevOps Practices',
      'Database Systems',
      'Operating Systems',
      'Computer Networks',
      'Data Structures & Algorithms',
    ],
  },
  {
    degree: 'F.Sc Pre-Engineering',
    institution: "Students' Inn College, Faisalabad",
    period: '2021',
    coursework: ['Mathematics', 'Physics', 'Chemistry'],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: 'Introduction to DevOps and DevSecOps',
    issuer: 'Simplilearn',
    issueDate: '5 Aug 2026',
    credentialId: '10560590',
    topics: ['CI/CD pipeline design', 'DevSecOps practices', 'Container fundamentals'],
  },
  {
    title: 'Kali Linux Fundamentals',
    issuer: 'Simplilearn',
    issueDate: '7 Aug 2026',
    credentialId: '10569538',
    topics: ['Security testing tools', 'Network scanning (Nmap)', 'Vulnerability awareness'],
  },
  {
    title: 'Git & GitHub Essentials',
    issuer: 'Simplilearn',
    issueDate: '2026',
    credentialId: 'Verified Completion',
    topics: ['Branching strategies', 'Pull requests', 'GitHub Actions basics'],
  },
];
