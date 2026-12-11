import { consultantPositioning } from './services';

// Shared public identity and links.
export const profile = {
  name: 'Ahmed Mazen',
  title: 'Principal Solution Architect & Technical Leader',
  practiceTitle: consultantPositioning.title,
  roleLine: consultantPositioning.summary,
  venture: 'Founder & Product Lead, Twinfra',
  location: 'Based in Cairo · Advisory and focused engagements across Egypt and GCC markets',
  experience: '21+',
  experienceLabel: '21+ years in enterprise technology and architecture',
  technologySince: '2004',
  homeBase: 'Cairo, Egypt',
  currentPractice: 'Remote advisory',
  markets: ['Egypt', 'Saudi Arabia', 'Kuwait', 'Qatar'],
  tagline:
    'I define target-state architectures, roadmaps, standards and governance, and guide delivery from discovery to operations: from national government integrations to banking and fintech payment streams.',
  email: 'hello@amazen33.dev',
  github: 'https://github.com/amazen33',
  linkedin: 'https://www.linkedin.com/in/amazen33',
  site: 'https://amazen33.dev'
} as const;

export const nav = [
  { href: '/cv', label: 'CV' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/credentials', label: 'Credentials' },
  { href: 'https://chaos.amazen33.dev/', label: 'Lab' },
  { href: '/writing/psaf', label: 'PSAF' },
  { href: '/how-i-work', label: 'How I work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
] as const;
