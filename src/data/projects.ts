import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'cortexAI',
    tagline: 'Multi-Agent Assistant',
    description:
      'A full-stack multi-agent AI assistant built on microservices behind an API gateway.',
    highlights: [
      'A LangGraph router sends each chat message to one of six agents: chat, web search, coding, PDF, slides or images.',
      'Retrieval-augmented answers: the search agent rewrites the question using chat history, retrieves live web sources, and passes them to the chat agent to ground its reply.',
      'Replies stream to a React/TypeScript chat UI over SSE, with Google sign-in, Redis sessions, and private S3 files served by pre-signed URLs.',
    ],
    techStack: ['LangGraph', 'LangChain', 'React', 'TypeScript', 'Node.js', 'Redis', 'AWS S3'],
    date: 'Oct 2026',
    github: 'https://github.com/AryanPhalke/Aryan_Assistant',
    featured: true,
  },
  {
    id: 2,
    title: 'VeriFace',
    tagline: 'Deepfake Detection System',
    description:
      'Classifies face frames as real or fake, with results shown in real time.',
    highlights: [
      'Fine-tuned XceptionNet on the DFDC dataset with TensorFlow.',
      'Served through a Python Flask REST API to a React UI.',
      'Published as “Deepfake Detection with XceptionNet” at ERCICAM-2025.',
    ],
    techStack: ['Python', 'TensorFlow', 'XceptionNet', 'Flask', 'React'],
    date: 'Aug 2024 – Oct 2024',
    github: 'https://github.com/AryanPhalke/veriface',
    featured: true,
  },
  {
    id: 3,
    title: 'College Recommendation System',
    tagline: 'LLM Document Extraction',
    description:
      'An LLM extraction pipeline that turned 1,000+ PDF pages of admission cutoffs into structured data with the OpenAI API, powering an admission predictor for 300+ colleges.',
    highlights: [],
    techStack: ['OpenAI API', 'Node.js', 'Express.js', 'MongoDB'],
    date: 'Nov 2023',
    github: 'https://github.com/AryanPhalke',
  },
  {
    id: 4,
    title: 'Academic Enquiry Chatbot',
    tagline: 'XGBoost + TF-IDF',
    description:
      'ML chatbot for academic queries, served through a REST API built with Express, Node and MongoDB.',
    highlights: [],
    techStack: ['Express.js', 'Node.js', 'MongoDB', 'XGBoost'],
    date: 'Sep 2023',
    github: 'https://github.com/AryanPhalke/College-Chatbot',
  },
];
