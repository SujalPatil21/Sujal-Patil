export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: 'salience',
    role: 'Web Developer Intern',
    company: 'Salience Foundation',
    period: 'March 2026 – June 2026',
    highlights: [
      'Developed responsive web pages and ensured cross-device functionality',
      'Integrated REST APIs to connect frontend with backend services',
      'Built and maintained 10+ pages with focus on application stability',
      'Handled frontend/backend integration debugging to resolve critical issues'
    ]
  }
];
