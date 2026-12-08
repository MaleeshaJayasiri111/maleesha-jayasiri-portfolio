export type ThemeName = 'theme-ocean' | 'theme-emerald' | 'theme-purple' | 'theme-sunset';

export interface SkillItem {
  name: string;
  level: number;
  badge: string;
}

export interface SkillCategory {
  id: 'languages' | 'frameworks' | 'databases' | 'devops_qa';
  label: string;
  description: string;
  skills: SkillItem[];
}

export interface ServiceItem {
  number: string;
  title: string;
  tagline: string;
  metric: string;
  metricLabel: string;
  gradient: string;
  description: string;
  tags: string[];
}

export type ProjectCategory = 'All' | 'Web App' | 'Desktop & Backend' | 'QA & DevOps' | 'PWA & Mobile';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  image: string;
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  title: string;
  badge?: string;
  institution: string;
  period: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  accent: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    firstName: 'Maleesha',
    lastName: 'Jayasiri',
    monogram: 'MJ',
    subtitle: 'Final-Year Software Engineering Undergraduate | DevOps, QA, Automation & Agentic AI',
    location: 'Kegalle, Sri Lanka',
    email: 'malisha1125sjb@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/maleesha-jayasiri',
    githubUrl: 'https://github.com/MaleeshaJayasiri111',
    profileImage: '/images/profile.png',
    // Optional: Add a Web3Forms access key here, or leave empty to send directly via FormSubmit AJAX
    web3formsAccessKey: '',
    roles: [
      'DevOps & CI/CD Enthusiast',
      'Software Quality Assurance',
      'n8n & Agentic AI Automation',
      'Full-Stack Developer',
      'Banking & IT Operations',
    ],
    heroBio:
      'Final-year BSc (Hons) Software Engineering undergraduate focused on DevOps, Software Quality Assurance, n8n workflow automation, and Agentic AI — backed by hands-on academic projects and prior banking experience.',
    heroPills: ['Analytical Thinking', 'Attention to Detail', 'Team Collaboration', 'Data Accuracy'],
    stats: [
      { value: '5+', label: 'Projects' },
      { value: '15+', label: 'Tech Stack' },
      { value: '1+ Yr', label: 'Banking & Tech' },
    ],
  },

  about: {
    heading: "Hi, I'm Maleesha Jayasiri",
    roleLine: 'Software Engineering Undergraduate · DevOps · QA & Automation',
    bio:
      'I am a final-year BSc (Hons) Software Engineering student at Cardiff Metropolitan University (ICBT Campus) focused on DevOps, Software Quality Assurance, workflow automation (n8n), and Agentic AI. Through practical academic projects I have worked with Docker, GitHub Actions CI/CD, testing, and full-stack development, complemented by prior banking operations experience at Sampath Bank PLC and a software simulation with J.P. Morgan Chase & Co.',
    funFact:
      'I enjoy turning manual software and operational workflows into automated, containerized CI/CD pipelines and reliable systems!',
    highlights: [
      {
        title: 'Banking Operations',
        desc: 'Hands-on exposure to Finacle Core Banking System, CMS & DMS workflows.',
        icon: 'landmark',
      },
      {
        title: 'Quality Assurance',
        desc: 'Focused on functional testing, debugging, test cases & data accuracy.',
        icon: 'shield',
      },
      {
        title: 'DevOps & Automation',
        desc: 'Docker, GitHub Actions CI/CD, n8n workflows & Agentic AI automation.',
        icon: 'workflow',
      },
      {
        title: 'Leadership & Agile',
        desc: 'Batch Representative at ICBT Campus, IT Society member & Agile project lead.',
        icon: 'users',
      },
    ],
    softSkills: [
      'Analytical Thinking',
      'Attention to Detail',
      'Professional Communication',
      'Team Collaboration',
      'Data Accuracy',
      'Corporate Discipline',
    ],
  },

  skillCategories: [
    {
      id: 'languages',
      label: 'Languages',
      description: 'Core programming & query languages used across backend, web, and academic builds.',
      skills: [
        { name: 'Java', level: 85, badge: '☕' },
        { name: 'Python', level: 80, badge: '🐍' },
        { name: 'JavaScript', level: 82, badge: '⚡' },
        { name: 'HTML / CSS', level: 90, badge: '🌐' },
        { name: 'PHP', level: 78, badge: '🐘' },
        { name: 'C#', level: 74, badge: '💠' },
        { name: 'C++', level: 70, badge: '⚙️' },
        { name: 'SQL', level: 86, badge: '🗄️' },
      ],
    },
    {
      id: 'frameworks',
      label: 'Frameworks',
      description: 'Modern full-stack frameworks, microservices, and cross-platform web architectures.',
      skills: [
        { name: 'Spring Boot', level: 78, badge: '🍃' },
        { name: 'React', level: 82, badge: '⚛️' },
        { name: 'Node.js', level: 78, badge: '🟢' },
        { name: 'REST APIs', level: 84, badge: '🔌' },
        { name: '.NET Blazor WASM', level: 75, badge: '🟣' },
        { name: 'Apache Kafka', level: 70, badge: '📡' },
        { name: 'Bootstrap', level: 86, badge: '🎨' },
        { name: 'Java Swing', level: 80, badge: '🖥️' },
      ],
    },
    {
      id: 'databases',
      label: 'Databases',
      description: 'Relational and cloud-native databases for secure data integrity and real-time sync.',
      skills: [
        { name: 'PostgreSQL', level: 84, badge: '🐘' },
        { name: 'MySQL', level: 86, badge: '🐬' },
        { name: 'SQL Server', level: 78, badge: '🧱' },
        { name: 'Firebase / Firestore', level: 80, badge: '🔥' },
        { name: 'Supabase', level: 78, badge: '⚡' },
        { name: 'H2 Database', level: 75, badge: '🧪' },
      ],
    },
    {
      id: 'devops_qa',
      label: 'QA, DevOps & Automation',
      description: 'Quality assurance, n8n workflow automation, CI/CD pipelines, and Core Banking Systems.',
      skills: [
        { name: 'Software & Functional Testing', level: 88, badge: '✅' },
        { name: 'n8n & Agentic AI Automation', level: 82, badge: '⚡' },
        { name: 'Docker & Docker Compose', level: 78, badge: '🐳' },
        { name: 'GitHub Actions (CI/CD)', level: 80, badge: '🚀' },
        { name: 'Git & GitHub', level: 88, badge: '🌿' },
        { name: 'Finacle CBS & CMS/DMS', level: 85, badge: '🏦' },
        { name: 'Jira & Agile Scrum', level: 84, badge: '📋' },
        { name: 'Linux CLI & Debugging', level: 76, badge: '🐧' },
      ],
    },
  ] as SkillCategory[],

  services: [
    {
      number: '01',
      title: 'Software Quality Assurance',
      tagline: 'Systematic testing, debugging & defect prevention for reliable releases.',
      metric: '100%',
      metricLabel: 'DETAIL FOCUS',
      gradient: 'from-cyan-500 to-blue-600',
      description:
        'Design structured test cases, execute functional and workflow testing, verify database integrity, and automate test runs inside CI pipelines to catch defects early.',
      tags: ['Functional Testing', 'Test Cases', 'Debugging', 'GitHub Actions CI', 'Data Verification'],
    },
    {
      number: '02',
      title: 'Banking Operations & Systems',
      tagline: 'Practical branch operations, data verification & core banking accuracy.',
      metric: 'Finacle',
      metricLabel: 'BANKING EXP',
      gradient: 'from-emerald-500 to-teal-600',
      description:
        'Hands-on banking sector experience operating Finacle Core Banking System (CBS), Card Management System (CMS), and Document Management System (DMS) with strict attention to data integrity and operational compliance.',
      tags: ['Finacle CBS', 'CMS & DMS', 'Data Integrity', 'Account Operations', 'Compliance'],
    },
    {
      number: '03',
      title: 'Full-Stack Web Applications',
      tagline: 'Responsive, maintainable web platforms & Progressive Web Apps.',
      metric: '5+',
      metricLabel: 'PROJECTS BUILT',
      gradient: 'from-indigo-500 to-purple-600',
      description:
        'Build full-stack web apps and mobile-first PWAs using React, Node.js, .NET Blazor WebAssembly, PHP, and Java — backed by clean OOP and incremental delivery.',
      tags: ['React', 'Node.js', 'Blazor WASM', 'PHP', 'REST APIs'],
    },
    {
      number: '04',
      title: 'n8n, DevOps & Agentic Automation',
      tagline: 'Containerized deployments, n8n workflows & automated CI/CD pipelines.',
      metric: 'n8n+CI',
      metricLabel: 'AUTOMATED',
      gradient: 'from-sky-500 to-indigo-600',
      description:
        'Build automated n8n workflows, Agentic AI integrations, and webhook pipelines to streamline repetitive tasks, containerize multi-service apps with Docker & Docker Compose, and automate testing via GitHub Actions.',
      tags: ['n8n', 'Agentic AI', 'Docker', 'Docker Compose', 'GitHub Actions'],
    },
    {
      number: '05',
      title: 'Database Design & Integrity',
      tagline: 'Normalized schemas, role-based security & reliable persistence.',
      metric: '6+',
      metricLabel: 'DB ENGINES',
      gradient: 'from-amber-500 to-orange-600',
      description:
        'Design and manage relational and cloud databases across PostgreSQL, MySQL, SQL Server, Firebase Firestore, and Supabase with strict accuracy and access controls.',
      tags: ['PostgreSQL', 'MySQL', 'SQL Server', 'Firebase', 'Supabase'],
    },
    {
      number: '06',
      title: 'IT Operations & Agile Coordination',
      tagline: 'Structured documentation, sprint tracking & application support.',
      metric: 'Agile',
      metricLabel: 'TEAM LEAD',
      gradient: 'from-pink-500 to-rose-600',
      description:
        'Experienced in Agile sprint coordination with Jira, technical documentation, operational compliance, and cross-functional communication honed in corporate banking.',
      tags: ['Jira', 'Agile / Scrum', 'IT Operations', 'Documentation', 'Project Management'],
    },
  ] as ServiceItem[],

  processSteps: [
    { step: '1', title: 'Analyze & Verify', desc: 'Understand business rules, data flows & edge cases' },
    { step: '2', title: 'Architect & Plan', desc: 'Design clean schemas, sprints & test criteria' },
    { step: '3', title: 'Build & Test', desc: 'Implement features with automated QA & CI checks' },
    { step: '4', title: 'Deploy & Monitor', desc: 'Containerize with Docker & ensure system reliability' },
  ],

  projects: [
    {
      id: 'icbt-carpooling',
      index: '01',
      title: 'ICBT Carpooling Application',
      category: 'QA & DevOps',
      description:
        'Served as Project Manager & DevOps/QA contributor for a campus ride-sharing platform. Containerized React frontend and Node.js backend via Docker Compose, implemented GitHub Actions CI for automated testing and image builds, and coordinated Agile sprints in Jira.',
      image: '/projects/carpooling.svg',
      tech: ['React', 'Node.js', 'Supabase', 'Docker', 'GitHub Actions', 'Jira'],
      githubUrl: 'https://github.com/MaleeshaJayasiri111/icbt-carpool-system',
    },
    {
      id: 'uni-event-pwa',
      index: '02',
      title: 'University Event Management PWA',
      category: 'PWA & Mobile',
      description:
        'Engineered a mobile-first Progressive Web App using .NET Blazor WebAssembly for real-time campus event browsing and RSVP tracking, integrated with Firebase Authentication and Cloud Firestore for secure login and live synchronization.',
      image: '/projects/event-pwa.svg',
      tech: ['.NET Blazor WASM', 'C#', 'Firebase Auth', 'Firestore', 'PWA'],
      githubUrl: 'https://github.com/MaleeshaJayasiri111/Campus-Event-App',
    },
    {
      id: 'icbt-edu-portal',
      index: '03',
      title: 'Educational Resources Sharing System',
      category: 'Web App',
      description:
        'Developed a centralized academic resource-sharing and quiz management web platform for ICBT Campus students, architected using the Incremental Process Model for maintainable scaling and intuitive access.',
      image: '/projects/edu-portal.svg',
      tech: ['PHP', 'JavaScript', 'CSS3', 'MySQL', 'Incremental Model'],
      githubUrl: 'https://github.com/MaleeshaJayasiri111/ICBT-Notes-Hub',
    },
    {
      id: 'mondy-cinema',
      index: '04',
      title: 'Mondy Cinema Ticket Booking',
      category: 'Web App',
      description:
        'Built an interactive movie ticket reservation web application featuring real-time show scheduling and seat-booking workflows, validated through comprehensive functional testing to maximize reliability and user experience.',
      image: '/projects/cinema-booking.svg',
      tech: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Functional Testing'],
      githubUrl: 'https://github.com/MaleeshaJayasiri111/MondyCinema-Movie-theatre',
    },
    {
      id: 'shoe-boutique-ims',
      index: '05',
      title: 'Shoe Boutique Inventory System',
      category: 'Desktop & Backend',
      description:
        'Automated retail store operations using Java Swing and Object-Oriented Programming principles with role-based access control, stock & sales tracking, and a secure PostgreSQL database tested end-to-end.',
      image: '/projects/inventory-system.svg',
      tech: ['Java', 'Java Swing', 'PostgreSQL', 'OOP', 'RBAC'],
      githubUrl: 'https://github.com/MaleeshaJayasiri111/CityStyle-Footwear-System',
    },
  ] as ProjectItem[],

  experiences: [
    {
      role: 'Software Engineering Virtual Intern (Job Simulation)',
      company: 'J.P. Morgan Chase & Co. (via Forage)',
      period: 'Apr 2026',
      location: 'Remote · FinTech Simulation',
      highlights: [
        'Implemented Apache Kafka and Spring Boot microservices for high-volume financial transaction processing workflows.',
        'Integrated external REST APIs and managed database persistence using Spring Data JPA, SQL, and H2 Database.',
        'Applied analytical debugging, verification, and clean software engineering practices across technical tasks.',
      ],
      tags: ['Java', 'Spring Boot', 'Apache Kafka', 'REST APIs', 'Spring Data JPA', 'H2 Database'],
    },
    {
      role: 'Bank Internship Trainee',
      company: 'Sampath Bank PLC (Kegalle Branch)',
      period: '2022 – 2023',
      location: 'Kegalle · On-site',
      highlights: [
        'Gained hands-on operational exposure to Finacle Core Banking System (CBS), Card Management System (CMS), and Document Management System (DMS).',
        'Supported customer account openings, fixed deposit processing, digital banking onboarding, and branch transaction workflows.',
        'Maintained high accuracy during customer data verification, record updates, and regulated banking documentation.',
      ],
      tags: ['Finacle CBS', 'CMS', 'DMS', 'Data Verification', 'Transaction Workflows'],
    },
  ] as ExperienceItem[],

  education: [
    {
      title: 'BSc (Hons) Software Engineering',
      badge: 'Final Year Undergraduate',
      institution: 'Cardiff Metropolitan University (UK) · ICBT Campus',
      period: '2024 – Present',
    },
    {
      title: 'AI / ML Engineer',
      badge: 'In Progress',
      institution: 'SLIIT — Faculty of Computing (Industry Engagement Unit)',
      period: 'In Progress',
    },
    {
      title: 'Diploma in Information Technology & English',
      institution: 'Esoft Metro Campus',
      period: '2021 – 2022',
    },
  ] as EducationItem[],

  certifications: [
    {
      title: 'Software Engineering Job Simulation',
      issuer: 'J.P. Morgan Chase & Co. (Forage)',
      year: '2026',
      accent: 'from-cyan-500/20 to-blue-500/10',
    },
    {
      title: 'Trainee – Full Stack Developer (Python)',
      issuer: 'University of Moratuwa, Sri Lanka',
      year: '2025',
      accent: 'from-indigo-500/20 to-purple-500/10',
    },
    {
      title: 'Batch Representative & IT Society Member',
      issuer: 'ICBT Kandy Campus',
      year: 'Leadership',
      accent: 'from-emerald-500/20 to-teal-500/10',
    },
  ] as CertificationItem[],
};
