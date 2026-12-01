import {
  ProjectItem,
  OpenSourceRepo,
  TechnologyGroup,
  ExperienceItem,
  EducationItem,
  CertificationItem,
} from '../types';

export const personalInfo = {
  shortName: 'Imran',
  name: 'Muhammad Imran',
  firstName: 'Muhammad',
  lastName: 'Imran',
  roleTitle: 'Full Stack Developer & DevOps Engineer',
  intro: 'I build digital products and engineering solutions that solve real problems.',
  location: 'Faisalabad, Pakistan',
  timezone: 'PKT (UTC+5)',
  workMode: 'Remote & relocation ready',
  availability: 'Open to full-time roles and select projects',
  email: 'imranusman1710@gmail.com',
  phone: '+92 311 1593570',
  githubUrl: 'https://github.com/Imrannro',
  githubHandle: 'github.com/Imrannro',
  linkedinUrl: 'https://linkedin.com/in/muhammadimrandev10',
  linkedinHandle: 'linkedin.com/in/muhammadimrandev10',
  portfolioUrl: 'https://imran-portfolio-self.vercel.app',
  portfolioDisplay: 'imran-portfolio-self.vercel.app',
  avatarWebpSmall: '/profile-400.webp',
  avatarWebp: '/profile.webp',
  avatarFallback: '/profile.png',
};

export const selectedProjects: ProjectItem[] = [
  {
    id: 'business-management-system',
    title: 'Business Management System',
    category: 'Business Software · Digital Invoicing',
    summary:
      'Invoicing, purchase tracking, and party-ledger software with running balances, FBR portal access, and PDF or Excel exports.',
    role: 'Designed and built the frontend, Firebase data layer, party ledger reconciliation, jsPDF statements, Excel exports, and admin-restricted ZIP backups.',
    details: [
      'Chronological buyer and supplier ledgers with automatic running debit and credit balances.',
      'Sales receivable and purchase payable summaries filterable by party, product, and date range.',
      'Client-side PDF invoice statements, multi-sheet Excel workbooks, and role-gated full data backups.',
    ],
    stack: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'jsPDF', 'SheetJS'],
    imageWebp: '/projects/bms-ui.webp',
    imageSrc: '/projects/bms-ui.jpg',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt: 'Business Management System and Digital Invoicing web application interface',
    liveUrl: 'https://easy-digital-invoicing.vercel.app/',
  },
  {
    id: 'shaadiweb',
    title: 'ShaadiWeb',
    category: 'Digital Wedding Invitations',
    summary:
      'Interactive digital wedding invitation platform for Pakistani celebrations with bilingual English and Urdu layouts, countdowns, and venue maps.',
    role: 'Designed and built the responsive interface, English/Urdu script switching, interactive theme previewer, live countdown timers, and WhatsApp sharing flows.',
    details: [
      'Interactive invitation preview with live ceremony countdowns and Mehndi, Barat, and Walima schedules.',
      'Bilingual English and Urdu (Nastaliq) switching paired with customizable color palettes.',
      'Direct Google Maps venue links and mobile-friendly sharing built for WhatsApp.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    imageWebp: '/projects/shaadiweb-ui.webp',
    imageSrc: '/projects/shaadiweb-ui.jpg',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt: 'ShaadiWeb digital wedding invitation showcase',
    liveUrl: 'https://shadiwebpk.vercel.app/',
  },
  {
    id: 'an-textile',
    title: 'AN Textile Mills',
    category: 'Corporate & Investor Portal',
    summary:
      'Corporate website and PSX investor portal featuring a searchable archive of 52 regulatory filings and interactive financial charts.',
    role: 'Built the responsive frontend, searchable 52-filing financial document table, Recharts operational charts, and governance pages.',
    details: [
      'Searchable and sortable archive covering 52 annual, half-yearly, and quarterly PDF filings.',
      'Interactive Recharts views for production trends and equity shareholding breakdowns.',
      'Governance pages for board details, election notices, and English/Urdu proxy forms.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Vite'],
    imageWebp: '/projects/an-textile-ui.webp',
    imageSrc: '/projects/an-textile-ui.jpg',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt: 'AN Textile Mills corporate and PSX investor relations website',
    liveUrl: 'https://antextile.vercel.app/',
  },
  {
    id: 'vintage-boutique',
    title: 'Vintage',
    category: 'Editorial Lookbook',
    summary:
      'Editorial website and searchable archival garment catalog built for Vintage Hoe in Roma Norte, Mexico City.',
    role: 'Built the editorial layout, serif typography hierarchy, archival garment categories, and client-side catalog search.',
    details: [
      'Archival catalog organized across historical resale, one-of-a-kind pieces, circular craft, and accessories.',
      'Garment provenance cards detailing textile composition, era context, and origin.',
      'Interactive search overlay designed around clean desktop and mobile pacing.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    imageWebp: '/projects/vintage-boutique-ui.webp',
    imageSrc: '/projects/vintage-boutique-ui.jpg',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt: 'Vintage Hoe Roma Norte editorial website',
    liveUrl: 'https://vintage-hoe-roma.vercel.app/',
  },
  {
    id: 'liberu-group',
    title: 'Liberu Group',
    category: 'Corporate Web Platform',
    summary:
      'Corporate web platform for Liberu Group Ltd presenting its Software, Services, and Hosting divisions with a validated enquiry flow.',
    role: 'Built the corporate site, three-division directory, client-side enquiry validation, and responsive navigation.',
    details: [
      'Clear structure separating Liberu Software, Liberu Services, and Liberu Hosting.',
      'Validated project enquiry flow with scope selection and confirmation references.',
      'Company governance and headquarters pages built for partner and client review.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    imageWebp: '/projects/liberu-group-ui.webp',
    imageSrc: '/projects/liberu-group-ui.jpg',
    imageWidth: 1280,
    imageHeight: 800,
    imageAlt: 'Liberu Group corporate website',
    liveUrl: 'https://liberugroup.vercel.app/',
  },
];

export const publicRepositories: OpenSourceRepo[] = [
  {
    id: 'whatsapp-crm-platform',
    title: 'WhatsApp Business API CRM Platform',
    summary:
      'CRM and helpdesk integrating WhatsApp Cloud API webhooks, agent assignment, role-based access, and PostgreSQL with Prisma.',
    stack: ['Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/Imrannro/WhatsApp-Business-API-CRM-Platform',
  },
  {
    id: 'evora-clinic',
    title: 'Evora — Skin & Wellness Clinic',
    summary:
      'Web application and Android Kotlin wrapper built for a skin and wellness clinic.',
    stack: ['React', 'TypeScript', 'Vite', 'Kotlin'],
    repoUrl: 'https://github.com/Imrannro/Evora',
    liveUrl: 'https://evora-tau.vercel.app',
  },
  {
    id: 'crm-laravel-example',
    title: 'Laravel CRM & CI Configuration',
    summary:
      'Laravel CRM repository configured with Docker environments and GitHub Actions workflows.',
    stack: ['PHP', 'Laravel', 'Docker', 'GitHub Actions'],
    repoUrl: 'https://github.com/Imrannro/crm-laravel-example',
  },
];

export const aboutCopy = {
  paragraphs: [
    'I’m Muhammad Imran, a Full Stack Developer and DevOps Engineer based in Faisalabad, Pakistan, with a B.S. in Software Engineering from NUML.',
    'My work spans frontend interfaces, backend APIs, business software like invoicing and CRM tools, and the Linux, Docker, and CI/CD setups that keep them running reliably. I focus on practical engineering—getting data models right, debugging issues at their root cause, and shipping straightforward software for real operational workflows.',
  ],
};

export const technologyGroups: TechnologyGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    description: 'Component architecture, type-safe state & responsive interfaces',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    entries: [
      { name: 'React', meta: 'UI Library', featured: true },
      { name: 'Next.js', meta: 'App Framework', featured: true },
      { name: 'TypeScript', meta: 'Static Typing', featured: true },
      { name: 'JavaScript', meta: 'ES6+ Runtime', featured: true },
      { name: 'Tailwind CSS', meta: 'Utility Styling' },
      { name: 'HTML5', meta: 'Semantic Markup' },
      { name: 'CSS3', meta: 'Modern Layout' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Databases',
    description: 'Server runtimes, business logic APIs & relational data engines',
    items: ['Node.js', 'PHP', 'Laravel', 'REST APIs', 'MySQL', 'PostgreSQL'],
    entries: [
      { name: 'Node.js', meta: 'Server Runtime', featured: true },
      { name: 'Laravel', meta: 'PHP Framework', featured: true },
      { name: 'PHP', meta: 'Backend Language' },
      { name: 'REST APIs', meta: 'Service Contracts' },
      { name: 'PostgreSQL', meta: 'Relational DB' },
      { name: 'MySQL', meta: 'Relational DB' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Infrastructure',
    description: 'Containerized environments, Linux hosts & automated release pipelines',
    items: ['Docker', 'Linux', 'GitHub Actions', 'CI/CD'],
    entries: [
      { name: 'Docker', meta: 'Containerization', featured: true },
      { name: 'Linux', meta: 'Server OS', featured: true },
      { name: 'GitHub Actions', meta: 'Workflow Automation' },
      { name: 'CI/CD', meta: 'Release Pipelines' },
    ],
  },
  {
    id: 'workflow',
    label: 'Tools & Workflow',
    description: 'Version control, frontend build tooling & shell automation',
    items: ['Git', 'GitHub', 'Vite', 'Bash'],
    entries: [
      { name: 'Git', meta: 'Version Control', featured: true },
      { name: 'GitHub', meta: 'Code Collaboration', featured: true },
      { name: 'Vite', meta: 'Frontend Bundler' },
      { name: 'Bash', meta: 'Shell Scripting' },
    ],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    role: 'Full Stack Software Developer',
    organization: 'Liberu',
    location: 'Remote',
    period: 'Remote Engagement',
    points: [
      'Build and maintain web interfaces and full-stack workflows across React, TypeScript, PHP, and Laravel.',
      'Work on business software structure, enquiry routing, and maintainable frontend components.',
      'Collaborate asynchronously with version-controlled code reviews and structured deployments.',
    ],
    stack: ['React', 'TypeScript', 'PHP', 'Laravel', 'REST APIs'],
  },
  {
    role: 'DevOps Engineer',
    organization: 'Syntho',
    location: 'Remote',
    period: 'Previous Experience',
    points: [
      'Maintained Docker container setups, Linux host configurations, and scripted release workflows.',
      'Worked on CI/CD pipelines and build verification to keep deployments repeatable across environments.',
      'Troubleshot runtime configuration issues and server logs during releases.',
    ],
    stack: ['Docker', 'Linux', 'Bash', 'GitHub Actions', 'CI/CD'],
  },
  {
    role: 'DevOps Engineer Intern',
    organization: 'CodeAlpha',
    location: 'Remote, Pakistan',
    period: 'Jun 2026 – Aug 2026',
    points: [
      'Configured multi-stage GitHub Actions pipelines for build, lint, test, and deployment checks.',
      'Set up branch protection rules, scoped secrets, and status checks to prevent broken merges.',
      'Automated repetitive environment preparation tasks with Bash scripts.',
    ],
    stack: ['GitHub Actions', 'Docker', 'Bash', 'Linux'],
  },
];

export const educationData: EducationItem[] = [
  {
    degree: 'B.S. Software Engineering (BSSE)',
    institution: 'National University of Modern Languages (NUML), Faisalabad',
    period: 'Graduated Jul 2026',
    standing: 'CGPA 3.1 / 4.0',
  },
];

export const certificationsData: CertificationItem[] = [
  {
    title: 'Introduction to DevOps and DevSecOps',
    issuer: 'Simplilearn',
    issueDate: 'Aug 2026',
    credentialId: '10560590',
  },
  {
    title: 'Kali Linux Fundamentals',
    issuer: 'Simplilearn',
    issueDate: 'Aug 2026',
    credentialId: '10569538',
  },
  {
    title: 'Git & GitHub Essentials',
    issuer: 'Simplilearn',
    issueDate: '2026',
    credentialId: 'Verified Completion',
  },
];
