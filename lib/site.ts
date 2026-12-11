/* =========================================================
   Site content that isn't a project or a note.
   ========================================================= */

export const EMAIL = 'souernsovan7@gmail.com';

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'notes', label: 'Notes' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export const ROLES = ['Laravel developer', 'Next.js & Remix builder', 'Nuxt front-end dev', 'server wrangler (Nginx, PM2, Docker)', 'full-stack engineer'];

export const MARQUEE = ['Laravel', 'Next.js', 'Remix', 'Nuxt', 'PHP 8.4', 'MySQL', 'Three.js', 'Docker', 'Nginx', 'PM2', 'Cloudflare', 'Railway'];

export const FACTS = [
  { label: 'Focus', value: 'Full-stack web apps' },
  { label: 'Based in', value: 'Phnom Penh, Cambodia' },
  { label: 'Languages', value: 'Khmer, English' },
];

export const STACK = [
  {
    icon: 'database' as const,
    title: 'Back end',
    text: 'APIs, admin panels, auth, queues and bots.',
    tags: ['Laravel', 'PHP 8.4', 'MySQL', 'REST', 'Blade', 'Python', 'Telegram Bot API'],
  },
  {
    icon: 'screen' as const,
    title: 'Front end',
    text: 'Fast, responsive interfaces and interactive 3D.',
    tags: ['Next.js', 'Remix', 'Nuxt', 'Vite', 'Vue.js', 'React', 'Tailwind'],
  },
  {
    icon: 'server' as const,
    title: 'Infrastructure',
    text: 'Deploying, proxying and keeping things online.',
    tags: ['aaPanel', 'Nginx', 'PM2', 'Docker', 'Cloudflare', 'Railway', 'cPanel', 'Render'],
  },
];

export const PROCESS = [
  { title: 'Plan', text: 'Understand the problem, design the data model and the flows.' },
  { title: 'Build', text: 'Back end first, then a front end that’s quick and clear.' },
  { title: 'Ship', text: 'Deploy behind Nginx and Cloudflare, with PM2 or PHP-FPM.' },
  { title: 'Maintain', text: 'Fix, upgrade and keep it running as the product grows.' },
];

export const EXPERIENCE = [
  {
    date: '2026 — Now',
    role: 'Web Developer',
    org: 'Caltech Innovation Work',
    points: [
      'Build client-facing web products, gaming platforms and internal tools end to end.',
      'Write Laravel APIs and admin panels; build front ends in Remix, Next.js and Nuxt.',
      'Deploy and run apps on aaPanel VPS, Railway and cPanel behind Nginx and Cloudflare.',
    ],
  },
  {
    date: '2025 — 2026',
    role: 'Transaction Banking',
    org: 'CIMB Bank',
    points: ['I work in the transaction banking division, handling various financial transactions and customer inquiries.'],
  },
  {
    date: '2024 — 2025',
    role: 'Major Web Programming',
    org: 'PasserellesNumeriques Cambodia',
    points: ['I studied 2 years of web programming and developed skills in various technologies.'],
  },
];

export const FAQS = [
  {
    q: 'What kind of projects do you take on?',
    a: 'Full-stack web apps: Laravel APIs and admin panels, front ends in Next.js, Remix or Nuxt, internal tools, dashboards and AI-powered features.',
  },
  {
    q: 'Are you available for freelance work?',
    a: 'Yes, I’m open to freelance projects and collaborations. Send a short description of what you need through the form below and I’ll reply.',
  },
  {
    q: 'Can you also handle deployment and hosting?',
    a: 'Yes. I deploy and run apps on VPS (aaPanel), Railway and cPanel, behind Nginx and Cloudflare, with PM2, PHP-FPM or Docker.',
  },
  {
    q: 'Do you maintain projects after launch?',
    a: 'Yes. Fixes, upgrades and new features as the product grows are part of how I work.',
  },
  {
    q: 'Can I see your code?',
    a: 'Public work is on my GitHub (van-086). Some projects are internal or private, so I can walk you through those instead.',
  },
  {
    q: 'What time zone are you in?',
    a: 'UTC+7. My current local time is shown in the top bar.',
  },
];

export const SOCIALS = [
  { label: 'GitHub', value: 'van-086', url: 'https://github.com/van-086' },
  { label: 'LinkedIn', value: 'Sovan Souern', url: 'https://www.linkedin.com/in/sovansouern/' },
  { label: 'Telegram', value: '@Sovansouern', url: 'https://t.me/Sovansouern' },
];
