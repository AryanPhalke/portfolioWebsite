import type { Skill } from '../types';

export const skills: Skill[] = [
  {
    category: 'AI & LLMs',
    items: ['RAG', 'AI Agents', 'Multi-Agent Systems', 'LangChain', 'LangGraph', 'Prompt Engineering', 'LLM Document Extraction', 'Similarity Search', 'OpenAI API'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux Toolkit', 'React Query', 'Tailwind CSS', 'MUI v5', 'Streaming Chat UI', 'PDF.js'],
  },
  {
    category: 'Backend',
    items: ['Java', 'Spring Boot', 'Python', 'Flask', 'Node.js', 'Express.js', 'Microservices', 'REST APIs', 'Event-Driven Processing (SQS)', 'WebSockets', 'SSE', 'OAuth 2.0'],
  },
  {
    category: 'Data & ML',
    items: ['MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'SQL', 'TensorFlow', 'XGBoost', 'CNN Fine-tuning'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS S3', 'AWS SQS', 'AWS Lambda', 'AWS ECS', 'Docker', 'Jenkins (CI/CD)', 'Kibana', 'SonarQube', 'Git'],
  },
  {
    category: 'Testing & Practices',
    items: ['Playwright (E2E)', 'Jest', 'React Testing Library', 'JUnit', 'TDD', 'Code Reviews', 'Agile / Scrum'],
  },
  {
    category: 'AI Developer Tools',
    items: ['Claude', 'GitHub Copilot (Agent mode, Custom Instructions, Custom Agents)', 'Cursor'],
  },
];
