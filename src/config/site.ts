// Central place for personal details.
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

export const skills: { name: string; tagline: string }[] = [
  { name: 'HTML', tagline: 'The skeleton of every page.' },
  { name: 'CSS', tagline: 'Where the design comes alive.' },
  { name: 'JavaScript', tagline: 'Makes things move.' },
  { name: 'TypeScript', tagline: 'JavaScript with guardrails.' },
  { name: 'Node.js', tagline: 'JavaScript on the server.' },
  { name: 'Git', tagline: 'Time travel for your code.' },
  { name: 'Astro', tagline: 'Fast sites, minimal baggage.' },
];

export const milestones: { title: string; note: string }[] = [
  { title: 'Started learning web development', note: 'HTML, CSS and JavaScript fundamentals, building small pages and layouts.' },
  { title: 'Moved into backend work', note: 'Node.js for servers, routes and the logic behind a product.' },
  { title: 'Built Maison Noir', note: 'A restaurant ordering site with a frontend and a Node.js backend.' },
  { title: 'Built KnexaAI', note: 'An AI tutor web app, now live for learners to use.' },
  { title: 'Next: a full-stack role', note: 'Open to full-time and remote opportunities.' },
];

export const snippets: { label: string; code: string }[] = [
  {
    label: 'JavaScript',
    code: `const greet = (name) => \`Hello, \${name}!\`;\nconsole.log(greet('world'));`,
  },
  {
    label: 'Node.js',
    code: `import http from 'node:http';\n\nhttp\n  .createServer((req, res) => res.end('Hello'))\n  .listen(3000);`,
  },
  {
    label: 'CSS',
    code: `.card {\n  border-radius: 16px;\n  transition: transform 0.25s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n}`,
  },
];


// Exchange rates (1 naira in each currency). Update these when you change prices.
// Source: Wise mid-market rates, last saved October 2026.
export const rates = {
  usdPerNgn: 0.0006812,
  eurPerNgn: 0.0006556,
  asOf: 'October 2026',
};

// Starting points in naira. Final prices depend on the product.
export const estimates: { name: string; min: number; max: number }[] = [
  { name: 'Landing page', min: 500000, max: 500000 },
  { name: 'Web app', min: 1000000, max: 3000000 },
  { name: 'Backend API', min: 5000000, max: 10000000 },
  { name: 'Application', min: 5000000, max: 10000000 },
];
