import type {
  CompanyExperience,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE = {
  brandMark: 'Portfolio.',
  name: 'Priyanshi Kalsariya',
  designation: 'Full-Stack Developer',
  experienceYears: '2+',
  location: 'Surat, Gujarat, India',
  shortLocation: 'Surat, Gujarat',
  availability: 'Available for opportunities',
  email: 'priyanshikalsariya.26@gmail.com',
  phone: '+91 78619 87178',
  github: 'https://github.com/Priyanshi02612',
  linkedin: 'https://www.linkedin.com/in/priyanshi-kalsariya-6247b8260/',
  resumeUrl: '/Priyanshi-Kalsariya-Resume.pdf',
  heroDescription:
    "I'm a passionate Full-Stack Developer with 2+ years of experience building responsive, scalable and user-friendly web applications using modern technologies.",
};

export const CHARACTER_ASSETS = {
  hero: '/characters/hero-character.png',
  about: '/characters/about-character.png',
  experience: '/characters/experience-character.png',
  skills: '/characters/skills-character.png',
  projects: '/characters/projects-character.png',
  contact: '/characters/contact-character.png',
} as const;

export const HERO_ROLES = [
  'Full-Stack Developer',
  'React Specialist',
  'Node.js Developer',
  'MERN Stack Developer',
  'JavaScript Developer',
  'TypeScript Developer',
] as const;

export const HERO_ORBIT_TECH = [
  'React',
  'Next.js',
  'Node.js',
  'TypeScript',
  'JavaScript',
  'MongoDB',
  'NestJS',
  'Redux',
] as const;

export const MARQUEE_TECH = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React.js',
  'Next.js',
  'Redux',
  'Node.js',
  'Express.js',
  'NestJS',
  'MongoDB',
  'MySQL',
  'Prisma',
  'Bootstrap',
  'Chakra UI',
  'Firebase',
  'Supabase',
  'Git',
  'Stripe',
] as const;

export const CURRENT_COLLABORATION = {
  role: 'Full Stack Developer',
  company: 'Staviya Solutions',
  engagementType: 'Project-Based Collaboration',
  startDate: '2026-07',
  period: 'Jul 2026 – Present',
  website: 'https://staviyasolutions.com/',
  logoUrl: '/logos/staviya-solutions.png',
  status: 'Ongoing',
  description:
    'Actively collaborating on software development projects, contributing to web application development, technical implementation and application improvements.',
} as const;

export const ABOUT_CONTENT = {
  paragraph1:
    "I'm Priyanshi Kalsariya, a Full-Stack Developer with 2+ years of experience developing modern web applications. I specialize in creating responsive frontend interfaces, scalable backend systems and efficient database solutions.",
  paragraph2:
    'Currently, I am collaborating with Staviya Solutions on software development projects, contributing to web application development, technical implementation and application improvements. I enjoy solving complex problems, learning new technologies and transforming ideas into meaningful digital experiences.',
};

export const EXPERIENCE_COMPANIES: CompanyExperience[] = [
  {
    id: 'staviya-solutions',
    companyName: CURRENT_COLLABORATION.company,
    companyLogo: CURRENT_COLLABORATION.logoUrl,
    companyInitials: 'SS',
    companyWebsite: CURRENT_COLLABORATION.website,
    overallStartDate: CURRENT_COLLABORATION.startDate,
    overallEndDate: 'Present',
    overallPeriodDisplay: CURRENT_COLLABORATION.period,
    isCurrent: true,
    statusLabel: CURRENT_COLLABORATION.status,
    roles: [
      {
        id: 'staviya-fullstack',
        position: CURRENT_COLLABORATION.role,
        engagementType: 'Project-Based Collaboration',
        startDate: CURRENT_COLLABORATION.startDate,
        endDate: 'Present',
        periodDisplay: CURRENT_COLLABORATION.period,
        isCurrent: true,
        statusLabel: CURRENT_COLLABORATION.status,
        description: CURRENT_COLLABORATION.description,
        responsibilities: [],
        technologies: [],
        associatedProjects: [],
      },
    ],
  },
  {
    id: 'flexteam',
    companyName: 'Flex Team',
    companyLogo: '/logos/flex-team-logo.png',
    companyInitials: 'FT',
    companyWebsite: 'https://flexteam.in/',
    location: 'Surat, Gujarat, India',
    overallStartDate: '2024-01',
    overallEndDate: '2026-06',
    overallPeriodDisplay: 'Jan 2024 – Jun 2026',
    roles: [
      {
        id: 'flexteam-fullstack',
        position: 'Full Stack Developer',
        engagementType: 'Full-Time',
        startDate: '2024-07',
        endDate: '2026-06',
        periodDisplay: 'Jul 2024 – Jun 2026',
        durationOverride: '2 years',
        responsibilities: [
          'Worked on production-level web applications.',
          'Collaborated with product managers, designers and backend developers to deliver new features.',
          'Developed reusable frontend components and scalable backend services.',
          'Wrote clean, maintainable and optimized code.',
          'Participated in requirement analysis, sprint planning, code reviews, debugging and production deployments.',
          'Managed API integrations, database operations and third-party services.',
          'Worked with Git, Jira and ClickUp in an Agile development environment.',
        ],
        technologies: [
          'React.js',
          'TypeScript',
          'React Redux',
          'Node.js',
          'NestJS',
          'REST APIs',
          'MySQL',
          'Prisma',
          'Stripe',
          'Cron Jobs',
          'Jest',
        ],
        associatedProjects: [
          {
            title: 'MadChef',
            subtitle: 'Food Cost Management Platform',
            highlights: [
              'Developed restaurant menu management, inventory and billing features using React.js and TypeScript.',
              'Managed application state using React Redux.',
              'Integrated Stripe Payment Gateway for subscription and payment processing.',
              'Developed REST APIs and optimized MySQL database queries.',
              'Implemented Cron Jobs for scheduled automation.',
              'Improved application performance and resolved production issues.',
            ],
          },
        ],
      },
      {
        id: 'flexteam-intern',
        position: 'Full Stack Intern',
        engagementType: 'Internship',
        startDate: '2024-01',
        endDate: '2024-06',
        periodDisplay: 'Jan 2024 – Jun 2024',
        durationOverride: '6 months',
        responsibilities: [
          'Worked closely with senior developers to understand production-level development workflows.',
          'Developed frontend and backend modules under the guidance of experienced developers.',
          'Learned Git workflows, API integration and database design.',
          'Participated in debugging, testing and feature implementation.',
        ],
        technologies: [
          'React.js',
          'Node.js',
          'REST APIs',
          'MongoDB',
          'Chrome Extension',
          'Git',
        ],
        associatedProjects: [
          {
            title: 'Purchr',
            subtitle: 'Chrome Extension',
            highlights: [
              'Developed and maintained a Chrome extension that monitors product prices across multiple e-commerce platforms.',
              "Implemented price tracking and real-time notifications based on users' target prices.",
              'Improved extension performance and user experience through reusable React components.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'projecttree',
    companyName: 'ProjectTree',
    companyLogo: '/logos/projecttree-icon.png',
    companyInitials: 'PT',
    companyWebsite: 'https://projecttree.in/',
    location: 'Surat, Gujarat, India',
    overallStartDate: '2023-07',
    overallEndDate: '2023-08',
    overallPeriodDisplay: 'Jul 2023 – Aug 2023',
    roles: [
      {
        id: 'projecttree-reactjs-intern',
        position: 'ReactJS Intern',
        engagementType: 'Internship',
        startDate: '2023-07',
        endDate: '2023-08',
        periodDisplay: 'Jul 2023 – Aug 2023',
        responsibilities: [
          'Completed a ReactJS internship focused on frontend development.',
          'Developed CashFlowCanvas, a static expense management web application using React.js and Bootstrap.',
          'Built responsive and user-friendly UI components while strengthening React fundamentals.',
        ],
        technologies: ['React.js', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
        associatedProjects: [
          {
            title: 'CashFlowCanvas',
            subtitle: 'Static Expense Management Web Application',
          },
        ],
      },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = EXPERIENCE_COMPANIES.flatMap(
  (company) =>
    company.roles.map((role) => ({
      id: role.id,
      role: role.position,
      company: company.companyName,
      companyUrl: company.companyWebsite,
      logoUrl: company.companyLogo,
      period: role.periodDisplay,
      startDate: role.startDate,
      isCurrent: role.isCurrent,
      statusLabel: role.statusLabel,
      employmentType: role.engagementType,
      location: company.location,
      summary: role.description || role.responsibilities[0] || '',
      technologies: role.technologies,
      responsibilities: role.responsibilities,
      contributions: [],
      achievements: [],
      keyProjects: role.associatedProjects,
    })),
);

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Engineering',
    institution: 'Sarvajanik College of Engineering & Technology (SCET)',
    location: 'Surat, Gujarat, India',
    period: 'Aug 2020 – Jul 2024',
    graduationYear: '2024',
    description:
      'Focused on data structures, algorithms, software engineering, database systems and full-stack web application development.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Responsive, accessible and state-driven user interfaces.',
    items: [
      { name: 'React.js', tooltip: 'Component architecture, hooks & SPA state' },
      { name: 'Next.js', tooltip: 'SSR, App Router & full-stack React' },
      { name: 'HTML', tooltip: 'Semantic markup & accessibility' },
      { name: 'CSS', tooltip: 'Responsive layouts, Flexbox & Grid' },
      { name: 'JavaScript', tooltip: 'ES6+, async flows & DOM engineering' },
      { name: 'TypeScript', tooltip: 'Strict typing for scalable apps' },
      { name: 'Redux', tooltip: 'Predictable global state management' },
      { name: 'Bootstrap', tooltip: 'Responsive utility & grid components' },
      { name: 'Chakra UI', tooltip: 'Accessible modular React UI system' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Scalable APIs, business logic and secure auth pipelines.',
    items: [
      { name: 'Node.js', tooltip: 'Event-driven server runtime' },
      { name: 'Express.js', tooltip: 'RESTful routing & middleware services' },
      { name: 'NestJS', tooltip: 'Modular TypeScript backend architecture' },
      { name: 'REST APIs', tooltip: 'Structured CRUD, validation & error handling' },
      { name: 'JWT', tooltip: 'Stateless authentication & role guards' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational and document data modeling and migrations.',
    items: [
      { name: 'MongoDB', tooltip: 'Flexible document schemas & aggregation' },
      { name: 'MySQL', tooltip: 'Relational data modeling & query tuning' },
      { name: 'Prisma', tooltip: 'Type-safe ORM & schema migrations' },
      { name: 'Supabase', tooltip: 'Managed Postgres & backend services' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Integrations',
    description: 'Payments, cloud deployment, auth and automated testing.',
    items: [
      { name: 'Git', tooltip: 'Branching, rebasing & version control' },
      { name: 'GitHub', tooltip: 'Pull requests, code reviews & repositories' },
      { name: 'Firebase', tooltip: 'Authentication & cloud app services' },
      { name: 'Stripe', tooltip: 'Payment Intents, Checkout & webhooks' },
      { name: 'Jest', tooltip: 'Automated unit & integration testing' },
      { name: 'Vercel', tooltip: 'Frontend & Next.js edge deployments' },
      { name: 'Render', tooltip: 'Backend API & Node service hosting' },
      { name: 'Netlify', tooltip: 'Production static & JAMstack hosting' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'madchef',
    number: '01',
    title: 'MadChef',
    subtitle: 'Food Cost Management Platform',
    categoryLabel: 'Food Cost Management',
    category: 'Professional',
    projectType: 'Professional Production',
    featured: true,
    role: 'Full Stack Developer · Flex Team',
    description:
      'A production food cost management platform featuring full-stack development, Stripe payment integration, automated cron jobs, commission calculations, TypeScript, MySQL and React Redux.',
    highlights: [
      'Full-stack development',
      'Stripe payment integration',
      'Automated cron jobs',
      'Commission calculations',
      'React Redux & TypeScript',
      'MySQL & Prisma migrations',
    ],
    tech: [
      'React Redux',
      'TypeScript',
      'Node.js',
      'NestJS',
      'MySQL',
      'Prisma',
      'Stripe',
      'Cron Jobs',
      'Jest',
    ],
    visualKind: 'madchef',
    caseStudy: {
      overview:
        'MadChef is a live production food cost management platform built for restaurant operators to optimize purchasing, track ingredient costs, manage menus, streamline billing and process automated platform payments reliably.',
      problemStatement:
        'Restaurant operators needed unified visibility into menu costing and dependable automated payment settlement, including platform commission handling, scheduled weekly captures and resilient recovery from failed transactions without manual intervention.',
      proposedSolution:
        'Engineered full-stack modules pairing a React Redux and TypeScript client with backend REST APIs, MySQL and Prisma schema migrations, end-to-end Stripe Payment Intent workflows, webhook handlers, scheduled Cron Jobs and Jest unit/integration tests.',
      keyFeatures: [
        'Restaurant menu, ingredient costing and billing management interfaces',
        'Stripe Payment Intent processing with platform commission calculation',
        'Automated weekly payment capture scheduled via Cron Jobs',
        'Automated failed payment retry Cron Jobs for payment resilience',
        'Verified Stripe webhook handling to synchronize payment states',
        'Database schema evolution via Prisma migrations on MySQL',
      ],
      technicalImplementation: [
        'Frontend state structured with React Redux and strongly typed TypeScript interfaces for menu, inventory and billing views.',
        'Stripe Payment Intents integrated with backend commission computation and asynchronous webhook event verification.',
        'Scheduled Cron Jobs orchestrating weekly payment capture cycles and controlled retry queues for failed charges.',
        'Prisma migrations used to keep MySQL schema changes versioned and predictable across environments, validated with Jest test suites.',
      ],
      specificContributions: [
        'Developed and maintained production frontend features using React.js, React Redux and TypeScript.',
        'Implemented Stripe Payment Intent processing, commission calculation and webhook handlers.',
        'Built weekly automated payment capture and failed payment retry Cron Jobs.',
        'Managed MySQL queries, Prisma migrations and automated Jest testing while resolving production bugs.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Handling asynchronous payment confirmations, partial failures and idempotent retries across weekly capture cycles.',
          solution:
            'Paired Stripe webhook state verification with structured retry Cron Jobs so payment statuses stay consistent with MySQL records.',
        },
        {
          challenge:
            'Maintaining schema integrity and query speed as restaurant billing and commission workflows expanded.',
          solution:
            'Used versioned Prisma migrations, optimized MySQL queries and covered core logic with Jest tests.',
        },
      ],
      learnings: [
        'Designing idempotent payment and webhook pipelines is critical for production financial workflows.',
        'Combining strong TypeScript typing, Redux state boundaries and Jest tests keeps rapid feature delivery safe.',
      ],
    },
  },
  {
    id: 'udyogbill',
    number: '02',
    title: 'UdyogBill',
    subtitle: 'Smart Invoicing Application',
    categoryLabel: 'Invoicing Application',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: true,
    role: 'Full-Stack Developer',
    description:
      'A modern invoicing and inventory application built using Next.js, NestJS and MongoDB with Firebase authentication, Gemini AI assistance, Cloudinary uploads and SMTP alerts.',
    tech: [
      'Next.js',
      'NestJS',
      'MongoDB',
      'Firebase',
      'REST APIs',
      'Gemini AI',
      'Cloudinary',
      'SMTP',
    ],
    demoUrl: 'https://udyog-bill.netlify.app',
    visualKind: 'udyogbill',
    caseStudy: {
      overview:
        'UdyogBill is a smart invoicing and inventory platform tailored for textile manufacturers and wholesalers to manage invoices, stock levels, authentication and automated customer emails.',
      problemStatement:
        'Textile manufacturers and wholesalers often depend on manual spreadsheets and paper bills, increasing calculation errors and slowing down inventory updates.',
      proposedSolution:
        'Built a modular Next.js and NestJS application backed by MongoDB with Firebase Authentication, structured REST APIs for billing and inventory, Gemini AI-assisted invoice generation, Cloudinary image uploads and SMTP email/OTP alerts.',
      keyFeatures: [
        'Invoice creation, itemized billing and management dashboard',
        'Real-time inventory tracking for textile stock',
        'Firebase Authentication with SMTP OTP and email notifications',
        'Gemini AI-assisted invoice generation workflow',
        'Cloudinary integration for media and document uploads',
      ],
      technicalImplementation: [
        'Next.js frontend communicating with modular NestJS REST API controllers and MongoDB schemas.',
        'Firebase Authentication protecting client routes and backend API endpoints.',
        'Third-party integrations for Gemini AI, Cloudinary asset storage and SMTP transactional emails.',
      ],
      specificContributions: [
        'Architected the full-stack Next.js frontend and NestJS + MongoDB backend.',
        'Implemented Firebase Authentication, inventory management and invoice workflows.',
        'Integrated Gemini AI, Cloudinary uploads and SMTP OTP/email notifications.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Coordinating multiple external services (Firebase, Gemini AI, Cloudinary, SMTP) cleanly within NestJS.',
          solution:
            'Isolated each integration into dedicated NestJS service modules with clear error handling and validation.',
        },
      ],
      learnings: [
        'Modular NestJS service boundaries keep multi-integration backends clean and easy to maintain.',
      ],
    },
  },
  {
    id: 'dinebuddy',
    number: '03',
    title: 'DineBuddy',
    subtitle: 'Restaurant Marketplace',
    categoryLabel: 'Restaurant Marketplace',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: true,
    role: 'Full-Stack Developer',
    description:
      'A restaurant marketplace with role-based dashboards, restaurant discovery, menu management, order management and revenue analytics built with Next.js, Prisma and MongoDB.',
    tech: [
      'Next.js',
      'Prisma',
      'MongoDB',
      'TypeScript',
      'Role-Based Access',
    ],
    visualKind: 'dinebuddy',
    caseStudy: {
      overview:
        'DineBuddy connects diners with local restaurants while giving restaurant owners a dedicated management console for menus, orders and revenue analytics.',
      problemStatement:
        'A restaurant marketplace must provide fast discovery and search for customers while enforcing strict role-based boundaries for restaurant owners managing menus, orders and revenue data.',
      proposedSolution:
        'Engineered a Next.js full-stack application backed by Prisma and MongoDB with role-based access control, search and filtering for diners and an owner dashboard for menu management, order tracking and revenue analytics.',
      keyFeatures: [
        'Restaurant discovery with search and multi-criteria filtering',
        'Role-based access control for diners and restaurant owners',
        'Dedicated restaurant owner dashboard',
        'Full menu management and order lifecycle management',
        'Owner-facing revenue analytics views',
      ],
      technicalImplementation: [
        'Next.js full-stack architecture using Prisma ORM connected to MongoDB.',
        'Role-based authorization protecting owner dashboard routes, menu mutations and order/revenue APIs.',
      ],
      specificContributions: [
        'Designed Prisma data models for restaurants, menus, orders and user roles in MongoDB.',
        'Implemented restaurant search and filtering workflows for diners.',
        'Built the restaurant owner dashboard covering menu management, order management and revenue analytics.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Enforcing clean separation between public browsing queries and owner-only order/revenue mutations.',
          solution:
            'Centralized role verification guards around API handlers and dashboard routes.',
        },
      ],
      learnings: [
        'Using Prisma with MongoDB brings strong TypeScript schema safety to marketplace entity relationships.',
      ],
    },
  },
  {
    id: 'swiftcart',
    number: '04',
    title: 'SwiftCart',
    subtitle: 'E-Commerce Web Application',
    categoryLabel: 'E-Commerce',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: true,
    role: 'Full-Stack Developer',
    description:
      'A full-stack e-commerce web application with product browsing, category filtering, cart and wishlist management, JWT & Google Sign-In auth and Stripe Checkout.',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Chakra UI',
      'JWT',
      'Stripe',
    ],
    demoUrl: 'https://swiftcart-shop.netlify.app',
    visualKind: 'swiftcart',
    caseStudy: {
      overview:
        'SwiftCart is a complete full-stack e-commerce storefront covering product discovery, wishlist and cart management, secure user accounts and Stripe Checkout.',
      problemStatement:
        'Online shoppers expect smooth filtering, persistent cart and wishlist states and secure checkout backed by reliable order APIs.',
      proposedSolution:
        'Built a MERN stack storefront with Chakra UI, JWT + Google Sign-In authentication, Nodemailer password recovery, REST APIs for products/carts/orders and Stripe Checkout.',
      keyFeatures: [
        'Product browsing and category filtering',
        'Shopping cart, wishlist and user account management',
        'JWT authentication, Google Sign-In and Nodemailer password reset',
        'Stripe Checkout for secure online payments',
      ],
      technicalImplementation: [
        'React.js + Chakra UI frontend connected to Express.js + MongoDB REST APIs for products, orders, carts and payments.',
      ],
      specificContributions: [
        'Implemented catalog filtering, cart, wishlist and account workflows.',
        'Built REST APIs and integrated JWT, Google Sign-In, Nodemailer and Stripe Checkout.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Keeping cart and wishlist quantities synchronized between client UI and authenticated API endpoints.',
          solution:
            'Designed clear REST endpoints for cart/wishlist mutations with immediate client state sync.',
        },
      ],
      learnings: [
        'Clean API contracts for carts, orders and checkout callbacks simplify e-commerce state management.',
      ],
    },
  },
  {
    id: 'purchr',
    number: '05',
    title: 'Purchr',
    subtitle: 'Price Tracking Chrome Extension',
    categoryLabel: 'Chrome Extension',
    category: 'Professional',
    projectType: 'Professional Production',
    featured: true,
    role: 'Full Stack Intern · Flex Team',
    description:
      'A Chrome extension for tracking product prices across e-commerce platforms and receiving real-time price-drop alerts when target amounts are reached.',
    tech: ['React.js', 'Chrome Extension', 'Node.js', 'REST APIs', 'MongoDB'],
    visualKind: 'purchr',
    caseStudy: {
      overview:
        'Purchr brings automated price monitoring directly into the browser, helping shoppers track products across e-commerce stores and receive timely alerts when prices match their target budget.',
      problemStatement:
        'Shoppers tracking products across multiple e-commerce websites have to revisit listings repeatedly and often miss short-lived discounts.',
      proposedSolution:
        'Developed and maintained reusable React components inside a Chrome extension connected to price-tracking REST APIs and target-price alert workflows.',
      keyFeatures: [
        'One-click product price tracking across e-commerce websites',
        'Custom target price configuration per tracked product',
        'Real-time price-drop notifications when target prices are reached',
        'Fast, lightweight Chrome extension popup built with React',
      ],
      technicalImplementation: [
        'Reusable React UI components optimized for fast rendering inside the Chrome extension popup.',
        'REST API integration to persist tracked products, target thresholds and notification preferences.',
      ],
      specificContributions: [
        'Developed and maintained extension UI modules with reusable React components.',
        'Implemented target price configuration and real-time price-drop notification flows.',
        'Improved overall extension performance and shopping user experience.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Delivering snappy UI interactions within Chrome extension popup lifecycle constraints.',
          solution:
            'Streamlined React component state and minimized redundant API calls on popup open.',
        },
      ],
      learnings: [
        'Building for browser extension constraints sharpens focus on bundle efficiency and concise UX.',
      ],
    },
  },
  {
    id: 'zeecare',
    number: '06',
    title: 'ZeeCare',
    subtitle: 'Doctor Appointment Management System',
    categoryLabel: 'Healthcare Booking',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: true,
    role: 'Full-Stack Developer',
    description:
      'A full-stack doctor appointment and hospital management system built with React.js, Chakra UI, Node.js, Express.js and MongoDB featuring Stripe payments and Google Sign-In.',
    tech: [
      'React.js',
      'Chakra UI',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Stripe',
    ],
    demoUrl: 'https://zeecare-medico.netlify.app',
    visualKind: 'zeecare',
    caseStudy: {
      overview:
        'ZeeCare provides patients, doctors and hospital administrators with an integrated system for registration, doctor scheduling, online payments and appointment management.',
      problemStatement:
        'Manual clinic appointment scheduling leads to double bookings, slow confirmations and fragmented patient records.',
      proposedSolution:
        'Developed a full-stack MERN + Chakra UI platform with dedicated portals for patients, doctors and admins, integrating JWT auth, Google Sign-In, Stripe Payment Gateway, Cloudinary and Nodemailer.',
      keyFeatures: [
        'Patient registration and doctor appointment booking',
        'Admin dashboard for doctor and schedule management',
        'JWT and Google Sign-In authentication',
        'Stripe Payment Gateway integration and Nodemailer notifications',
      ],
      technicalImplementation: [
        'React.js + Chakra UI frontend paired with Node.js, Express.js and MongoDB REST APIs.',
        'Integrated Stripe payments, Cloudinary media uploads and Nodemailer email confirmations.',
      ],
      specificContributions: [
        'Designed responsive interfaces for patients, doctors and administrators in Chakra UI.',
        'Built REST APIs for bookings, doctor management, authentication and Stripe payments.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Coordinating appointment booking availability with Stripe checkout confirmation across patients, doctors and admins.',
          solution:
            'Validated slot availability server-side before initializing Stripe payments and updated booking statuses reliably upon payment completion.',
        },
      ],
      learnings: [
        'Structuring multi-actor healthcare flows requires clear status transitions between booking, payment and doctor confirmation.',
      ],
    },
  },
  {
    id: 'pragatidesk',
    number: '07',
    title: 'PragatiDesk',
    subtitle: 'Employee Productivity & Task Management Platform',
    categoryLabel: 'Productivity Platform',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: false,
    role: 'Full-Stack Developer',
    description:
      'A role-based employee productivity, ticketing and task management web application for Admins, Team Leaders and Employees with real-time Pusher notifications, JWT, Cloudinary and Nodemailer.',
    tech: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Tailwind CSS',
      'JWT',
      'Pusher',
    ],
    demoUrl: 'https://pragati-desk.netlify.app',
    visualKind: 'pragatidesk',
    caseStudy: {
      overview:
        'PragatiDesk streamlines internal task assignment, ticket tracking and team performance visibility across Admins, Team Leaders and Employees.',
      problemStatement:
        'Growing teams struggle to track task ownership, ticket status and performance updates across disconnected messages.',
      proposedSolution:
        'Built a MERN stack application using Vite, Tailwind CSS, Express.js and MongoDB with role-based dashboards, JWT security, Pusher real-time notifications, Cloudinary avatars and Nodemailer email alerts.',
      keyFeatures: [
        'Tailored dashboards for Admins, Team Leaders and Employees',
        'Ticket management, task assignment and performance tracking',
        'Real-time notifications powered by Pusher',
        'Cloudinary avatar uploads and Nodemailer email notifications',
      ],
      technicalImplementation: [
        'React + Vite + Tailwind CSS client communicating with JWT-protected Express.js REST APIs and MongoDB.',
        'Real-time Pusher channels pushing instant task and ticket updates to connected users.',
      ],
      specificContributions: [
        'Built role-based dashboards and permissions for Admins, Team Leaders and Employees.',
        'Implemented ticket workflows, Pusher notifications, Cloudinary uploads and Nodemailer alerts.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Synchronizing real-time ticket updates across multiple user roles without stale UI state.',
          solution:
            'Scoped Pusher event channels per role/user and updated React state cleanly upon event delivery.',
        },
      ],
      learnings: [
        'Combining real-time WebSocket/Pusher events with clear role-based REST authorization improves team workflow responsiveness.',
      ],
    },
  },
  {
    id: 'cashflowcanvas',
    number: '08',
    title: 'CashFlowCanvas',
    subtitle: 'Responsive Static Website',
    categoryLabel: 'Expense UI',
    category: 'Extension & UI',
    projectType: 'Internship Project',
    featured: false,
    role: 'ReactJS Intern · ProjectTree',
    description:
      'A responsive static expense management web application built during my ReactJS internship using React.js and Bootstrap, focused on clean component architecture and multi-device responsiveness.',
    tech: ['React.js', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'],
    visualKind: 'cashflowcanvas',
    caseStudy: {
      overview:
        'CashFlowCanvas is a responsive static expense management web application developed during my ReactJS internship at ProjectTree.',
      problemStatement:
        'Expense tracking interfaces need clean hierarchy and responsive layouts so entries remain scannable across mobile and desktop viewports.',
      proposedSolution:
        'Built modular React components styled with Bootstrap grids and responsive utilities to organize expense summaries clearly.',
      keyFeatures: [
        'Responsive Bootstrap grid and card layouts',
        'Structured expense categorization interface',
        'Reusable React UI components',
      ],
      technicalImplementation: [
        'Component-driven React.js frontend styled with Bootstrap responsive utilities.',
      ],
      specificContributions: [
        'Designed and implemented responsive React + Bootstrap components for expense views.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Keeping structured financial cards readable on narrow mobile screens.',
          solution:
            'Applied Bootstrap responsive breakpoints and clean spacing hierarchy.',
        },
      ],
      learnings: [
        'Reinforced React component reusability, props design and responsive CSS grid discipline.',
      ],
    },
  },
];
