export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Java', 'JavaScript']
  },
  {
    title: 'Backend & Frameworks',
    skills: ['Spring Boot', 'Hibernate', 'REST APIs', 'WebSockets']
  },
  {
    title: 'Frontend',
    skills: ['React']
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MySQL']
  },
  {
    title: 'Tools & Cloud',
    skills: ['Git', 'GitHub', 'Maven', 'Postman', 'Railway', 'Cloudflare Pages', 'k6']
  },
  {
    title: 'Core Concepts',
    skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Client-Server Architecture', 'Design Patterns', 'Operating Systems']
  }
];

// Flat list for the skills constellation
export const allSkills = skillCategories.flatMap(c => c.skills);
