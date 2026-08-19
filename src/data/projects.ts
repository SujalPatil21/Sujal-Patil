export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  metrics: ProjectMetric[];
  isFeatured: boolean;
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  // FEATURED WORK
  {
    id: 'geowatch',
    title: 'GeoWatch',
    description: 'Real-time crowd safety monitoring platform that transforms live incident reports into geospatial risk zones using DBSCAN clustering and interactive dashboards.',
    technologies: ['Spring Boot', 'PostgreSQL', 'WebSockets', 'DBSCAN', 'Dart'],
    metrics: [
      { label: 'Concurrent Clients', value: '500+' },
      { label: 'REST Requests', value: '88,000+' },
      { label: 'Req/Sec', value: '732.99' },
      { label: 'Clustering Execution', value: '0.92 ms' }
    ],
    isFeatured: true,
    githubUrl: 'https://github.com/SujalPatil21/Geo-Watch'
  },
  {
    id: 'gitgo',
    title: 'GitGo',
    description: 'VS Code extension that auto-generates README files for coding solutions. Publishes solutions to GitHub using automatic commits and pull requests.',
    technologies: ['TypeScript', 'Java', 'Git'],
    metrics: [
      { label: 'Problem Folders', value: '10,000+' },
      { label: 'Processing Time', value: '< 2.3s' }
    ],
    isFeatured: true,
    githubUrl: 'https://github.com/SujalPatil21/GitGo'
  },
  {
    id: 'aasha',
    title: 'AASHA',
    description: 'Offline-first healthcare data platform that structures patient observations and flags high-risk health cases for ASHA workers in rural healthcare systems.',
    technologies: ['React', 'Java', 'HTML'],
    metrics: [
      { label: 'Offline Batch', value: '5,000 records' },
      { label: 'Payload', value: '1.86 MB' },
      { label: 'Req/Sec', value: '522.6' }
    ],
    isFeatured: true,
    githubUrl: 'https://github.com/SujalPatil21/AASHA'
  },

  // OTHER WORK
  {
    id: 'wardwatch',
    title: 'WardWatch',
    description: 'WardWatch is a real-time hospital dashboard for tracking bed availability, patient flow, and capacity to enable faster, smarter decisions.',
    technologies: ['JavaScript'],
    metrics: [],
    isFeatured: false,
    githubUrl: 'https://github.com/SujalPatil21/WardWatch'
  },
  {
    id: 'mind-meal',
    title: 'Mind-Meal',
    description: 'A smart AI-powered meal planner offering recipe suggestions, automatic pantry tracking, healthy food swap recommendations, and AI-generated food images.',
    technologies: ['JavaScript'],
    metrics: [],
    isFeatured: false,
    githubUrl: 'https://github.com/SujalPatil21/Mind-Meal'
  },
  {
    id: 'arch-flow',
    title: 'Arch-Flow',
    description: 'AI-powered tool that visualizes GitHub repositories as interactive architecture graphs with dependency mapping and intelligent code insights.',
    technologies: ['JavaScript'],
    metrics: [],
    isFeatured: false,
    githubUrl: 'https://github.com/SujalPatil21/Arch-Flow'
  },
  {
    id: 'deployguard',
    title: 'DeployGuard',
    description: 'AI-driven platform that analyzes real-time observability metrics and service dependencies to predict deployment impact and quantify latency risk.',
    technologies: ['Python'],
    metrics: [],
    isFeatured: false,
    githubUrl: 'https://github.com/SujalPatil21/DeployGuard'
  },
  {
    id: 'nirikshan',
    title: 'Nirikshan',
    description: 'Smart data observation platform that transforms raw CSV files into structured dashboards with automated data quality checks and pattern detection.',
    technologies: ['Python'],
    metrics: [],
    isFeatured: false,
    githubUrl: 'https://github.com/SujalPatil21/Nirikshan'
  },
  {
    id: 'invariant',
    title: 'Invariant',
    description: 'Runtime correctness system that enforces invariants, detects silent failures, and reconstructs system truth over time.',
    technologies: ['Java'],
    metrics: [],
    isFeatured: false,
    githubUrl: 'https://github.com/SujalPatil21/Invariant'
  },
  {
    id: 'staysplit',
    title: 'StaySplit',
    description: 'Full-stack web app that fairly splits shared utility bills based on the number of days each roommate stayed, using a Spring Boot REST API.',
    technologies: ['Java'],
    metrics: [],
    isFeatured: false,
    githubUrl: 'https://github.com/SujalPatil21/StaySplit'
  },
  {
    id: 'backend-projects',
    title: 'Backend-Projects',
    description: 'Production-oriented backend system using Spring Boot, evolving from REST + SQL (JPA) to MongoDB and Kafka-based event-driven architecture.',
    technologies: ['Java'],
    metrics: [],
    isFeatured: false,
    githubUrl: 'https://github.com/SujalPatil21/Backend-Projects'
  }
];

export const featuredProjects = projects.filter(p => p.isFeatured);
export const otherProjects = projects.filter(p => !p.isFeatured);
