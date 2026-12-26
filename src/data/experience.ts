import type { ExperienceItem } from '../types';

export const experiences: ExperienceItem[] = [
  {
    company: 'Esko',
    role: 'Software Engineer 1 (SDE 1) – CAD on Cloud',
    duration: 'Aug 2025 – Sept 2026',
    location: 'Bangalore, India',
    mode: 'Remote',
    points: [
      'Built Search for Similar at an internal hackathon, later shipped to production: finds related CAD designs by combining structured metadata with visual similarity (image embeddings, k-NN search).',
      'Built a PDF extraction feature end to end: React and PDF.js previews, with a Spring Boot REST API and Apache PDFBox processing design files up to 2 GB, so clients can import each page separately.',
      'Built event-driven bulk upload for 10,000+ files on AWS SQS, plus create and merge APIs, for the S2 migration that unified CAD and Review data into one schema per organization (Pat on the Back Award).',
      'Led AI knowledge-transfer sessions on LLM architecture, prompt engineering, token optimization and Copilot agents.',
      'Shipped 33+ features and fixes across 10+ releases, cut large-file thumbnail load time by 50% (12s → 6s), and resolved ENOVIA integration issues directly with the P&G team.',
    ],
    tags: ['Java', 'Spring Boot', 'React', 'TypeScript', 'AWS SQS', 'k-NN Search', 'PDF.js', 'PDFBox'],
  },
  {
    company: 'Esko',
    role: 'Software Engineer Intern',
    duration: 'Feb 2025 – Jul 2025',
    location: 'Bangalore, India',
    mode: 'Remote',
    points: [
      'Led the MUI v5 dark-theme migration and published a shared React component library adopted by two repos.',
      'Traced silent upload failures through Kibana logs and designed a FileNameQueryEncoder now used in 4 upload flows.',
      'Eliminated blank thumbnails using WebSocket events and versioned cache-busting.',
      'Improved release quality with JUnit tests, test automation, SonarQube fixes and code reviews.',
    ],
    tags: ['React', 'MUI v5', 'Kibana', 'WebSockets', 'JUnit', 'SonarQube'],
  },
  {
    company: 'EmergeFlow Technologies',
    role: 'Software Engineer Intern',
    duration: 'May 2024 – Oct 2024',
    location: 'Pune, Maharashtra',
    points: [
      'Developed and unit-tested end-to-end automation workflows in UiPath Studio, so the bots ran reliably in production.',
      'Designed automation approaches for complex business use cases, finding the most efficient path to automate each process.',
      'Introduced a TDD framework for UiPath bots, improving code quality and cutting defects before deployment.',
      'Managed bot deployment, scheduling, queues and monitoring through UiPath Orchestrator.',
    ],
    tags: ['UiPath Studio', 'UiPath Orchestrator', 'TDD', 'RPA'],
  },
  {
    company: 'Mercedes-Benz Financial Services, India',
    role: 'Data Analyst Apprenticeship',
    duration: 'Aug 2023 – Feb 2024',
    location: 'Pune, Maharashtra',
    points: [
      'Constructed scalable ETL pipelines and web-scraping ingestion engines to process and structure large, diverse enterprise datasets.',
      'Implemented data cleaning and normalization routines in Python and SQL, keeping data accurate for downstream analytics.',
    ],
    tags: ['Python', 'SQL', 'ETL', 'Web Scraping'],
  },
];
