export interface Achievement {
  id: string;
  title: string;
  subtitle?: string;
  highlight?: string;
}

export const achievements: Achievement[] = [
  {
    id: 'cgpa',
    title: 'B.Tech CGPA',
    highlight: '9.09'
  },
  {
    id: 'diploma',
    title: 'Diploma',
    highlight: '92.63%'
  },
  {
    id: 'award',
    title: 'Best Website Award',
    subtitle: 'WebCraft Carnival 2026'
  },
  {
    id: 'team',
    title: 'Technical Team Member',
    subtitle: 'Kryptonex',
    highlight: '100+ participants'
  },
  {
    id: 'oracle',
    title: 'Oracle Cloud Infrastructure Foundations Associate'
  },
  {
    id: 'google',
    title: 'Google Agentic AI',
    subtitle: 'Google x Kaggle'
  }
];
