export interface FounderProfile {
  slug: string;
  name: string;
  initials: string;
  role: string;
  experience: string;
  location?: string;
  education?: string;
  companies: string[];
  accentFrom: string;
  accentTo: string;
  summary: string;
  highlights: string[];
  skills: string[];
  githubRepos?: number;
  email: string;
  portfolioUrl?: string;
  linkedinUrl: string;
  githubUrl: string;
}

export const FOUNDERS: FounderProfile[] = [
  {
    slug: 'pursharth-zutshi',
    name: 'Pursharth Zutshi',
    initials: 'PZ',
    role: 'Co-Founder & Full-Stack AI Engineer',
    experience: '2+ Years Experience',
    location: 'Amritsar, Punjab',
    education: 'Guru Nanak Dev University (GNDU)',
    companies: ['Metis Technologies / Recordbay'],
    accentFrom: '#7C3AED',
    accentTo: '#0EA5E9',
    summary:
      'Full-stack AI developer and indie app creator with 2+ years of industry experience building React/Next.js apps, Node.js backends, RAG pipelines, React Native mobile apps, and macOS desktop products for TapTapCreate.',
    highlights: [
      '2+ years of software engineering experience building production React/Next.js web interfaces, Node.js services, and automation scripts',
      'End-to-end creator & publisher of TapTapCreate apps across iOS, Android, and macOS—including AI workflows and RAG pipelines',
      'Strong builder portfolio across React, Next.js, TypeScript, Storybook, Node.js, MongoDB, and 80 public GitHub repositories',
    ],
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'RAG Pipelines',
      'React Native',
      'macOS Apps',
    ],
    githubRepos: 80,
    email: '13phzi@gmail.com',
    portfolioUrl: 'https://portfolio-website-beta-self-85.vercel.app/',
    linkedinUrl: 'https://www.linkedin.com/in/pursharth-zutshi-06b755281/',
    githubUrl: 'https://github.com/Pursharthzutshi',
  },
  {
    slug: 'mahika-panesar',
    name: 'Mahika Panesar',
    initials: 'MP',
    role: 'Co-Founder & Frontend Engineer',
    experience: '2+ Years Experience',
    education: 'B.Tech · Guru Nanak Dev University (GNDU)',
    companies: ['Zversal (Internship)'],
    accentFrom: '#EC4899',
    accentTo: '#8B5CF6',
    summary:
      'B.Tech graduate and frontend engineer with 2+ years of industry experience contributing to modern web products and co-building TapTapCreate’s cross-platform suite of mobile and desktop applications.',
    highlights: [
      '2+ years of engineering experience delivering frontend features in real-world software teams',
      'B.Tech graduate from Guru Nanak Dev University (GNDU) with industry internship experience at Zversal',
      'Drives consistent UI quality, dependable execution, and collaborative delivery across TapTapCreate’s 6 live apps',
    ],
    skills: [
      'Frontend Engineering',
      'Web & Mobile UI',
      'Cross-Platform Apps',
      'Product Delivery',
      'Quality & UX',
      'Collaboration',
    ],
    email: 'panesarmahika07@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/mahika-panesar-b9a4751b6/',
    githubUrl: 'https://github.com/panesarmahika07',
  },
  {
    slug: 'paras-bagri',
    name: 'Paras Bagri',
    initials: 'PB',
    role: 'Co-Founder & Full-Stack Engineer',
    experience: '2+ Years Experience',
    location: 'Bengaluru',
    companies: ['Recordbay', 'Physics Wallah'],
    accentFrom: '#059669',
    accentTo: '#0EA5E9',
    summary:
      'Full-stack software engineer with 2+ years of industry experience across frontend, mobile, and backend stacks—passionate about modern technologies, collaborative shipping, and building scalable products end-to-end.',
    highlights: [
      '2+ years of engineering experience across companies including Recordbay (remote) and Physics Wallah (listed on GitHub)',
      'Ships responsive web and mobile products with React, React Native, TypeScript, Tailwind CSS, Svelte, and Go',
      'Prolific builder and collaborator with 96 public GitHub repositories focused on practical real-world apps',
    ],
    skills: [
      'React',
      'React Native',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Svelte',
      'Go',
      'Git',
    ],
    githubRepos: 96,
    email: 'parasbagri1729@gmail.com',
    portfolioUrl: 'https://golden-cucurucho-730d04.netlify.app/',
    linkedinUrl: 'https://www.linkedin.com/in/paras-bagri-2a0780270/',
    githubUrl: 'https://github.com/parasbagri',
  },
];
