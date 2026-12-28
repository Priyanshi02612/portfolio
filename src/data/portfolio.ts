import type {
  CapabilityItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE = {
  brandMark: 'PK.',
  name: 'Priyanshi Kalsariya',
  designation: 'Full-Stack Developer',
  experienceYears: '2.5+ Years',
  location: 'Surat, Gujarat, India',
  shortLocation: 'Surat, India',
  availability: 'Available for work',
  email: 'priyanshikalsariya.26@gmail.com',
  phone: '+91 78619 87178',
  github: 'https://github.com/Priyanshi02612',
  linkedin: 'https://www.linkedin.com/in/priyanshi-kalsariya-6247b8260/',
  resumeUrl: '/Priyanshi-Kalsariya-Resume.pdf',
  profileImageUrl: '',
  heroGreeting: "Hello, I'm Priyanshi Kalsariya.",
  heroHeadline: 'Building Digital Experiences That Make a Difference.',
  heroDescription:
    'A passionate Full-Stack Developer with 2.5+ years of professional experience building scalable, responsive and user-friendly web applications. I specialize in modern frontend development, backend architecture, REST APIs and database management, turning complex requirements into reliable digital solutions.',
};

export const MARQUEE_TECH = [
  { name: 'React.js', color: '#61DAFB', short: 'Re' },
  { name: 'Next.js', color: '#7559D9', short: 'Nx' },
  { name: 'Node.js', color: '#339933', short: 'Nd' },
  { name: 'TypeScript', color: '#3178C6', short: 'TS' },
  { name: 'JavaScript', color: '#EAB308', short: 'JS' },
  { name: 'NestJS', color: '#E0234E', short: 'Ns' },
  { name: 'MongoDB', color: '#47A248', short: 'MG' },
  { name: 'MySQL', color: '#4479A1', short: 'SQ' },
  { name: 'Prisma', color: '#5A67D8', short: 'Pr' },
  { name: 'Git', color: '#F05032', short: 'Gt' },
  { name: 'Stripe', color: '#635BFF', short: 'St' },
] as const;

export const ABOUT_CONTENT = {
  intro:
    "I'm a Full-Stack Developer based in Surat, India, with 2.5+ years of professional experience developing modern web applications. My expertise includes building responsive user interfaces, developing secure backend services, designing REST APIs and managing databases.",
  philosophy:
    "I enjoy solving real-world problems through technology and transforming ideas into reliable, scalable and meaningful digital products. I'm passionate about clean code, intuitive user experiences and continuously improving my technical skills.",
  specialization:
    'End-to-end product engineering across React.js, Next.js, TypeScript, Node.js, NestJS, Express.js, MongoDB, MySQL, Prisma, and Stripe payment infrastructure.',
  mindset:
    'Structured debugging, maintainable component and API architecture, and iterative performance optimization backed by automated testing and clean version control.',
};

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'flexteam-fullstack',
    role: 'Full-Stack Developer',
    company: 'FlexTeam',
    period: 'Jul 2024 – Jun 2026',
    employmentType: 'Full-Time · Production Software',
    location: 'Surat, Gujarat, India',
    summary:
      'Engineered and maintained live, production-level web applications across React.js, TypeScript, Node.js, NestJS, and MySQL in an Agile engineering team.',
    technologies: [
      'React.js',
      'React Redux',
      'TypeScript',
      'Node.js',
      'NestJS',
      'REST APIs',
      'MySQL',
      'Prisma',
      'Stripe',
      'Cron Jobs',
      'Jest',
      'Git',
      'Jira',
      'ClickUp',
    ],
    responsibilities: [
      'Built and maintained live, production-level full-stack web applications.',
      'Collaborated with product managers, designers, and backend engineers from requirement analysis through sprint delivery and production deployment.',
      'Participated in code reviews, debugging, automated testing, and version control workflows with Git, Jira, and ClickUp.',
    ],
    contributions: [
      'Developed reusable React + TypeScript frontend modules and managed state cleanly with React Redux.',
      'Implemented RESTful APIs, optimized MySQL queries, and managed database schema migrations.',
      'Integrated Stripe payment processing (Payment Intents, webhooks, commission logic) and automated scheduled Cron Jobs.',
    ],
    achievements: [
      'Delivered end-to-end automated weekly payment capture and failed payment retry workflows on MadChef.',
      'Resolved production performance bottlenecks and improved overall workflow reliability.',
    ],
    keyProjects: [
      {
        title: 'MadChef',
        subtitle: 'Food Cost Management Platform (Live Production)',
        highlights: [
          'Built restaurant menu, inventory, and billing modules with React Redux and TypeScript.',
          'Integrated Stripe Payment Intents, commission calculation, webhook handling, and automated weekly capture & retry Cron Jobs.',
          'Managed MySQL queries, Prisma migrations, and Jest test coverage.',
        ],
      },
    ],
  },
  {
    id: 'flexteam-intern',
    role: 'Full-Stack Intern',
    company: 'FlexTeam',
    period: 'Jan 2024 – Jun 2024',
    employmentType: '6-Month Internship',
    location: 'Surat, Gujarat, India',
    summary:
      'Transitioned into production software workflows alongside senior developers, building frontend modules, backend APIs, and a live Chrome extension.',
    technologies: [
      'React.js',
      'Node.js',
      'REST APIs',
      'MongoDB',
      'Chrome Extension',
      'Git',
    ],
    responsibilities: [
      'Worked closely with senior developers on production-level Git workflows, code standards, and API integration.',
      'Participated in debugging, testing, and feature implementation across frontend and backend services.',
    ],
    contributions: [
      'Developed modular React UI components and connected REST APIs backed by MongoDB.',
      'Contributed directly to the Purchr e-commerce price tracking Chrome extension.',
    ],
    achievements: [
      'Shipped real-time target price tracking and price-drop alert workflows in a live browser extension.',
    ],
    keyProjects: [
      {
        title: 'Purchr',
        subtitle: 'Price Tracking Chrome Extension (Live Production)',
        highlights: [
          'Monitored product prices across multiple e-commerce platforms.',
          'Implemented target price configuration and real-time price-drop notifications.',
          'Enhanced extension responsiveness using reusable React components.',
        ],
      },
    ],
  },
  {
    id: 'projecttree-intern',
    role: 'ReactJS Intern',
    company: 'ProjectTree',
    period: 'Jul 2023 – Aug 2023',
    employmentType: 'Frontend Internship',
    location: 'Surat, Gujarat, India',
    summary:
      'Focused frontend internship strengthening React component architecture, responsive grid layouts, and UI engineering fundamentals.',
    technologies: ['React.js', 'Bootstrap', 'JavaScript', 'HTML5', 'CSS3'],
    responsibilities: [
      'Built responsive, user-friendly UI components using React.js and Bootstrap.',
      'Practiced clean component decomposition and responsive layout testing across screen sizes.',
    ],
    contributions: [
      'Designed and built CashFlowCanvas, a responsive static expense management web application.',
    ],
    achievements: [
      'Delivered a complete, responsive React + Bootstrap frontend project within the internship sprint.',
    ],
    keyProjects: [
      {
        title: 'CashFlowCanvas',
        subtitle: 'Responsive Expense Management Web App',
        highlights: [
          'Built structured expense category views and clean Bootstrap UI components.',
        ],
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'madchef',
    number: '01',
    title: 'MadChef',
    subtitle: 'Food Cost Management Platform',
    category: 'Professional',
    projectType: 'Professional Production',
    featured: true,
    role: 'Full-Stack Developer · FlexTeam',
    description:
      'A live production food cost management platform featuring React Redux + TypeScript modules, MySQL & Prisma migrations, Stripe Payment Intents, commission logic, webhook handling, automated weekly payment capture, failed payment retry cron jobs, and Jest tests.',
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
        'MadChef is a live production food cost management platform built for restaurant operators to track ingredient costs, manage menus, streamline billing, and process automated platform payments reliably.',
      problemStatement:
        'Restaurant operators needed unified visibility into menu costing and dependable automated payment settlement, including platform commission handling, scheduled weekly captures, and resilient recovery from failed transactions without manual intervention.',
      proposedSolution:
        'Engineered full-stack modules pairing a React Redux and TypeScript client with backend REST APIs, MySQL and Prisma schema migrations, end-to-end Stripe Payment Intent workflows, webhook handlers, scheduled Cron Jobs, and Jest unit/integration tests.',
      keyFeatures: [
        'Restaurant menu, ingredient costing, and billing management interfaces',
        'Stripe Payment Intent processing with platform commission calculation',
        'Automated weekly payment capture scheduled via Cron Jobs',
        'Automated failed payment retry Cron Jobs for payment resilience',
        'Verified Stripe webhook handling to synchronize payment states',
        'Database schema evolution via Prisma migrations on MySQL',
      ],
      technicalImplementation: [
        'Frontend state structured with React Redux and strongly typed TypeScript interfaces for menu, inventory, and billing views.',
        'Stripe Payment Intents integrated with backend commission computation and asynchronous webhook event verification.',
        'Scheduled Cron Jobs orchestrating weekly payment capture cycles and controlled retry queues for failed charges.',
        'Prisma migrations used to keep MySQL schema changes versioned and predictable across environments, validated with Jest test suites.',
      ],
      specificContributions: [
        'Developed and maintained production frontend features using React.js, React Redux, and TypeScript.',
        'Implemented Stripe Payment Intent processing, commission calculation, and webhook handlers.',
        'Built weekly automated payment capture and failed payment retry Cron Jobs.',
        'Managed MySQL queries, Prisma migrations, and automated Jest testing while resolving production bugs.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Handling asynchronous payment confirmations, partial failures, and idempotent retries across weekly capture cycles.',
          solution:
            'Paired Stripe webhook state verification with structured retry Cron Jobs so payment statuses stay consistent with MySQL records.',
        },
        {
          challenge:
            'Maintaining schema integrity and query speed as restaurant billing and commission workflows expanded.',
          solution:
            'Used versioned Prisma migrations, optimized MySQL queries, and covered core logic with Jest tests.',
        },
      ],
      learnings: [
        'Designing idempotent payment and webhook pipelines is critical for production financial workflows.',
        'Combining strong TypeScript typing, Redux state boundaries, and Jest tests keeps rapid feature delivery safe.',
      ],
    },
  },
  {
    id: 'purchr',
    number: '02',
    title: 'Purchr',
    subtitle: 'E-commerce Price Tracking Chrome Extension',
    category: 'Professional',
    projectType: 'Professional Production',
    featured: true,
    role: 'Full-Stack Intern · FlexTeam',
    description:
      'A live Chrome browser extension that monitors product prices across e-commerce platforms, lets shoppers set target price thresholds, and delivers real-time price-drop notifications.',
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
        'REST API integration to persist tracked products, target thresholds, and notification preferences.',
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
    id: 'udyogbill',
    number: '03',
    title: 'UdyogBill',
    subtitle: 'Smart Invoicing Application',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: true,
    role: 'Full-Stack Developer',
    description:
      'A full-stack textile industry invoicing and inventory management application built with a Next.js frontend, NestJS backend, MongoDB, Firebase authentication, Gemini AI assistance, Cloudinary uploads, and SMTP notifications.',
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
        'UdyogBill is a smart invoicing and inventory platform tailored for textile manufacturers and wholesalers to manage invoices, stock levels, authentication, and automated customer emails.',
      problemStatement:
        'Textile manufacturers and wholesalers often depend on manual spreadsheets and paper bills, increasing calculation errors and slowing down inventory updates.',
      proposedSolution:
        'Built a modular Next.js and NestJS application backed by MongoDB with Firebase Authentication, structured REST APIs for billing and inventory, Gemini AI-assisted invoice generation, Cloudinary image uploads, and SMTP email/OTP alerts.',
      keyFeatures: [
        'Invoice creation, itemized billing, and management dashboard',
        'Real-time inventory tracking for textile stock',
        'Firebase Authentication with SMTP OTP and email notifications',
        'Gemini AI-assisted invoice generation workflow',
        'Cloudinary integration for media and document uploads',
      ],
      technicalImplementation: [
        'Next.js frontend communicating with modular NestJS REST API controllers and MongoDB schemas.',
        'Firebase Authentication protecting client routes and backend API endpoints.',
        'Third-party integrations for Gemini AI, Cloudinary asset storage, and SMTP transactional emails.',
      ],
      specificContributions: [
        'Architected the full-stack Next.js frontend and NestJS + MongoDB backend.',
        'Implemented Firebase Authentication, inventory management, and invoice workflows.',
        'Integrated Gemini AI, Cloudinary uploads, and SMTP OTP/email notifications.',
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
    number: '04',
    title: 'DineBuddy',
    subtitle: 'Restaurant Marketplace',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: true,
    role: 'Full-Stack Developer',
    description:
      'A full-stack restaurant marketplace powered by Next.js, Prisma, and MongoDB featuring restaurant search & filtering, role-based access control, owner dashboards, menu and order management, and revenue analytics.',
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
        'DineBuddy connects diners with local restaurants while giving restaurant owners a dedicated management console for menus, orders, and revenue analytics.',
      problemStatement:
        'A restaurant marketplace must provide fast discovery and search for customers while enforcing strict role-based boundaries for restaurant owners managing menus, orders, and revenue data.',
      proposedSolution:
        'Engineered a Next.js full-stack application backed by Prisma and MongoDB with role-based access control, search and filtering for diners, and an owner dashboard for menu management, order tracking, and revenue analytics.',
      keyFeatures: [
        'Restaurant discovery with search and multi-criteria filtering',
        'Role-based access control for diners and restaurant owners',
        'Dedicated restaurant owner dashboard',
        'Full menu management and order lifecycle management',
        'Owner-facing revenue analytics views',
      ],
      technicalImplementation: [
        'Next.js full-stack architecture using Prisma ORM connected to MongoDB.',
        'Role-based authorization protecting owner dashboard routes, menu mutations, and order/revenue APIs.',
      ],
      specificContributions: [
        'Designed Prisma data models for restaurants, menus, orders, and user roles in MongoDB.',
        'Implemented restaurant search and filtering workflows for diners.',
        'Built the restaurant owner dashboard covering menu management, order management, and revenue analytics.',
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
    id: 'pragatidesk',
    number: '05',
    title: 'PragatiDesk',
    subtitle: 'Employee Productivity & Task Management Platform',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: false,
    role: 'Full-Stack Developer',
    description:
      'A role-based employee productivity, ticketing, and task management web application for Admins, Team Leaders, and Employees with real-time Pusher notifications, JWT authentication, Cloudinary, and Nodemailer.',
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
        'PragatiDesk streamlines internal task assignment, ticket tracking, and team performance visibility across Admins, Team Leaders, and Employees.',
      problemStatement:
        'Growing teams struggle to track task ownership, ticket status, and performance updates across disconnected messages.',
      proposedSolution:
        'Built a MERN stack application using Vite, Tailwind CSS, Express.js, and MongoDB with role-based dashboards, JWT security, Pusher real-time notifications, Cloudinary avatars, and Nodemailer email alerts.',
      keyFeatures: [
        'Tailored dashboards for Admins, Team Leaders, and Employees',
        'Ticket management, task assignment, and performance tracking',
        'Real-time notifications powered by Pusher',
        'Cloudinary avatar uploads and Nodemailer email notifications',
      ],
      technicalImplementation: [
        'React + Vite + Tailwind CSS client communicating with JWT-protected Express.js REST APIs and MongoDB.',
        'Real-time Pusher channels pushing instant task and ticket updates to connected users.',
      ],
      specificContributions: [
        'Built role-based dashboards and permissions for Admins, Team Leaders, and Employees.',
        'Implemented ticket workflows, Pusher notifications, Cloudinary uploads, and Nodemailer alerts.',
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
    id: 'zeecare',
    number: '06',
    title: 'ZeeCare',
    subtitle: 'Doctor Appointment Management System',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: false,
    role: 'Full-Stack Developer',
    description:
      'A full-stack hospital and doctor appointment management system built with React.js, Chakra UI, Node.js, Express.js, and MongoDB featuring JWT & Google Sign-In, Stripe payments, Cloudinary, and Nodemailer.',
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
        'ZeeCare provides patients, doctors, and hospital administrators with an integrated system for registration, doctor scheduling, online payments, and appointment management.',
      problemStatement:
        'Manual clinic appointment scheduling leads to double bookings, slow confirmations, and fragmented patient records.',
      proposedSolution:
        'Developed a full-stack MERN + Chakra UI platform with dedicated portals for patients, doctors, and admins, integrating JWT auth, Google Sign-In, Stripe Payment Gateway, Cloudinary, and Nodemailer.',
      keyFeatures: [
        'Patient registration and doctor appointment booking',
        'Admin dashboard for doctor and schedule management',
        'JWT and Google Sign-In authentication',
        'Stripe Payment Gateway integration and Nodemailer notifications',
      ],
      technicalImplementation: [
        'React.js + Chakra UI frontend paired with Node.js, Express.js, and MongoDB REST APIs.',
        'Integrated Stripe payments, Cloudinary media uploads, and Nodemailer email confirmations.',
      ],
      specificContributions: [
        'Designed responsive interfaces for patients, doctors, and administrators in Chakra UI.',
        'Built REST APIs for bookings, doctor management, authentication, and Stripe payments.',
      ],
      challengesAndSolutions: [
        {
          challenge:
            'Coordinating appointment booking availability with Stripe checkout confirmation across patients, doctors, and admins.',
          solution:
            'Validated slot availability server-side before initializing Stripe payments and updated booking statuses reliably upon payment completion.',
        },
      ],
      learnings: [
        'Structuring multi-actor healthcare flows requires clear status transitions between booking, payment, and doctor confirmation.',
      ],
    },
  },
  {
    id: 'swiftcart',
    number: '07',
    title: 'SwiftCart',
    subtitle: 'E-commerce Website',
    category: 'Full-Stack',
    projectType: 'Full-Stack Project',
    featured: false,
    role: 'Full-Stack Developer',
    description:
      'A full-stack e-commerce shopping cart application with product browsing, category filtering, cart and wishlist management, JWT & Google Sign-In auth, Nodemailer password reset, and Stripe Checkout.',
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
        'SwiftCart is a complete full-stack e-commerce storefront covering product discovery, wishlist and cart management, secure user accounts, and Stripe Checkout.',
      problemStatement:
        'Online shoppers expect smooth filtering, persistent cart and wishlist states, and secure checkout backed by reliable order APIs.',
      proposedSolution:
        'Built a MERN stack storefront with Chakra UI, JWT + Google Sign-In authentication, Nodemailer password recovery, REST APIs for products/carts/orders, and Stripe Checkout.',
      keyFeatures: [
        'Product browsing and category filtering',
        'Shopping cart, wishlist, and user account management',
        'JWT authentication, Google Sign-In, and Nodemailer password reset',
        'Stripe Checkout for secure online payments',
      ],
      technicalImplementation: [
        'React.js + Chakra UI frontend connected to Express.js + MongoDB REST APIs for products, orders, carts, and payments.',
      ],
      specificContributions: [
        'Implemented catalog filtering, cart, wishlist, and account workflows.',
        'Built REST APIs and integrated JWT, Google Sign-In, Nodemailer, and Stripe Checkout.',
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
        'Clean API contracts for carts, orders, and checkout callbacks simplify e-commerce state management.',
      ],
    },
  },
  {
    id: 'cashflowcanvas',
    number: '08',
    title: 'CashFlowCanvas',
    subtitle: 'Responsive Static Website',
    category: 'Frontend & Extension',
    projectType: 'Internship Project',
    featured: false,
    role: 'ReactJS Intern · ProjectTree',
    description:
      'A responsive static expense management web application built during my ReactJS internship using React.js and Bootstrap, focused on clean component architecture and multi-device responsiveness.',
    tech: ['React.js', 'Bootstrap', 'JavaScript', 'HTML5', 'CSS3'],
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
        'Reinforced React component reusability, props design, and responsive CSS grid discipline.',
      ],
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description:
      'Building responsive, accessible, and state-driven interfaces with modern JavaScript frameworks.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Redux',
      'Tailwind CSS',
      'Bootstrap',
      'Chakra UI',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description:
      'Architecting scalable server-side logic, REST APIs, and authentication layers.',
    items: [
      'Node.js',
      'Express.js',
      'NestJS',
      'REST APIs',
      'JWT Authentication',
      'WebSockets',
    ],
  },
  {
    id: 'database',
    title: 'Database and ORM',
    description:
      'Designing relational and document schemas with reliable data access patterns.',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Prisma', 'Supabase'],
  },
  {
    id: 'integrations',
    title: 'Integrations and Testing',
    description:
      'Connecting payment gateways, auth providers, scheduled automation, and test suites.',
    items: ['Stripe', 'Firebase', 'Cron Jobs', 'Jest', 'Cloudinary', 'Pusher'],
  },
  {
    id: 'devops',
    title: 'Development and Deployment',
    description:
      'Shipping code cleanly with version control, cloud hosting, and Agile tracking.',
    items: ['Git', 'GitHub', 'Vercel', 'Render', 'Netlify', 'Jira', 'ClickUp'],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    description:
      'Responsive, accessible and user-friendly web interfaces using modern JavaScript frameworks.',
    highlights: ['React.js & Next.js', 'TypeScript & Redux', 'Responsive UI'],
  },
  {
    id: 'backend-dev',
    title: 'Backend Development',
    description:
      'Scalable backend services, business logic and server-side application development.',
    highlights: ['Node.js & NestJS', 'Express.js', 'Cron Automation'],
  },
  {
    id: 'api-dev',
    title: 'API Development',
    description:
      'RESTful APIs, authentication, authorization and third-party integrations.',
    highlights: ['RESTful Endpoints', 'JWT & Firebase Auth', 'Role-Based Access'],
  },
  {
    id: 'database-mgmt',
    title: 'Database Management',
    description:
      'Database schema design, data management and efficient database operations.',
    highlights: ['MySQL & MongoDB', 'Prisma Migrations', 'Query Optimization'],
  },
  {
    id: 'payment-integration',
    title: 'Payment Integration',
    description:
      'Stripe integration, payment workflows, webhooks and automated payment processing.',
    highlights: ['Payment Intents', 'Webhook Handling', 'Capture & Retry Jobs'],
  },
  {
    id: 'fullstack-solutions',
    title: 'Full-Stack Solutions',
    description:
      'End-to-end web application development, debugging, testing and deployment.',
    highlights: ['Jest Testing', 'Production Debugging', 'Cloud Deployment'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Engineering',
    institution: 'Sarvajanik College of Engineering & Technology (SCET)',
    location: 'Surat, Gujarat, India',
    period: 'Aug 2020 – Jul 2024',
    graduationYear: '2024',
  },
];
