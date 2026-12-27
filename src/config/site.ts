// Central place for personal details and service keys.
// EmailJS: only the PUBLIC key, service ID and template ID belong here. Never the private key.
export const site = {
  name: 'Dev King',
  role: 'Full-Stack Developer',
  email: 'Kingobiora16@gmail.com',
  whatsappNumber: '2348168199487',
  whatsappMessage: 'Hi Dev, I found your portfolio and would like to talk.',
  socials: {
    github: 'https://github.com/Dev-King-Obiora',
    instagram: 'https://www.instagram.com/dekingobiora',
    x: 'https://x.com/KingStudyJP',
  },
};

export const emailjs = {
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
  serviceId: 'YOUR_EMAILJS_SERVICE_ID',
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
};

export type Category = 'Frontend' | 'Full-Stack' | 'Backend';

export const projects: {
  title: string;
  category: Category;
  summary: string;
  tags: string[];
  href: string;
  cta: string;
}[] = [
  {
    title: 'KnexaAI',
    category: 'Full-Stack',
    summary: 'An AI tutor for learners, with guided lessons, subject screens and exam-style practice.',
    tags: ['React', 'Node.js', 'AI', 'Web App'],
    href: 'https://knexa-ai.vercel.app/',
    cta: 'View live site',
  },
  {
    title: 'Maison Noir',
    category: 'Full-Stack',
    summary: 'A restaurant ordering website with a frontend and a Node.js backend, built as a full-stack portfolio project.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    href: '',
    cta: '',
  },
];

export const skills: { name: string; use: string }[] = [
  { name: 'HTML', use: 'Structure and meaning of web pages, the foundation everything else sits on.' },
  { name: 'CSS', use: 'Layout, styling and responsive design that adapts to any screen size.' },
  { name: 'JavaScript', use: 'Interactivity in the browser: forms, menus, animations and live updates.' },
  { name: 'TypeScript', use: 'Typed JavaScript that catches mistakes early in larger codebases.' },
  { name: 'Node.js', use: 'Server-side JavaScript for APIs, backends and the logic behind a product.' },
  { name: 'Git', use: 'Version control for tracking changes and working safely with others.' },
  { name: 'Astro', use: 'Fast, component-based websites that ship very little JavaScript.' },
];
