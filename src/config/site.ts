// Central place for personal details and service keys.
// EmailJS: the PUBLIC key, service ID and template ID are safe in front-end code.
// Never put the PRIVATE key here.
export const site = {
  name: 'Dev King',
  role: 'Full-Stack Developer',
  email: 'Kingobiora16@gmail.com',
  whatsappNumber: '2348168199487',
  whatsappMessage: "Hi Dev, I found your portfolio and would like to talk.",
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

export const projects = [
  {
    title: 'KnexaAI',
    summary: 'An AI tutor for learners, with guided lessons, subject screens and exam-style practice.',
    tags: ['Full-Stack', 'AI', 'Web App'],
    href: 'https://knexa-ai.vercel.app/',
    cta: 'View live site',
  },
  {
    title: 'Maison Noir',
    summary: 'A restaurant ordering website with a frontend and Node.js backend, built as a full-stack portfolio project.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    href: '',
    cta: '',
  },
];

export const skills = ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Git', 'Astro'];
