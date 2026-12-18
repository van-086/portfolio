/* =========================================================
   Site content that isn't a project or a note.
   ========================================================= */

export const EMAIL = 'souernsovan7@gmail.com';

// Public address of the site, used for the sitemap, canonical links and share previews.
// Can be overridden with NEXT_PUBLIC_SITE_URL (e.g. for a preview deploy).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio.configforge.online').replace(/\/$/, '');
export const FULL_NAME = 'Sovan Souern';
export const SITE_DESCRIPTION =
  'Sovan Souern is a full-stack web developer in Phnom Penh, Cambodia, building Laravel back ends, Next.js, Remix and Nuxt front ends, and the servers they run on.';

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
  date: '2026 — Present',
  role: 'Web Developer',
  org: 'Caltech Innovation Work',
  points: [
    'Design, develop, and maintain client-facing web applications, business platforms, and internal management systems.',
    'Develop scalable backend systems, RESTful APIs, and administrative dashboards using PHP and Laravel.',
    'Build modern, responsive, and user-friendly interfaces using Next.js, Remix, Nuxt, and Tailwind CSS.',
    'Design and manage relational databases, optimize SQL queries, and maintain data integrity.',
    'Deploy and maintain web applications on VPS, aaPanel, Railway, and cPanel hosting environments.',
    'Configure Nginx, Cloudflare, DNS records, domains, subdomains, and SSL certificates.',
    'Manage production and staging environments, application configurations, and deployment workflows.',
    'Work with Docker, Linux servers, SSH, and command-line tools for application infrastructure management.',
    'Manage source code, feature branches, pull requests, and collaborative development workflows using Git.',
    'Troubleshoot application bugs, server issues, and production deployment errors.',
    'Improve application performance, security, responsiveness, and overall user experience.',
    'Translate Figma designs into functional, responsive interfaces with dark and light theme support.',
    'Collaborate with developers, designers, and project managers to deliver business requirements.',
    'Maintain existing applications, implement new features, and improve code quality and maintainability.',
  ],
},
{
  date: '2025 — 2026',
  role: 'Transaction Banking Intern',
  org: 'CIMB Bank',
  points: [
    'Worked in the Transaction Banking division, supporting daily banking operations and financial transactions.',
    'Assisted customers with banking services, transaction inquiries, and payment-related issues.',
    'Developed an understanding of digital banking platforms, cash management, and payment processing.',
    'Supported transaction monitoring, documentation, and operational reporting.',
    'Gained knowledge of banking procedures, financial security, and regulatory compliance.',
    'Collaborated with internal teams to resolve customer issues and improve operational efficiency.',
    'Developed analytical thinking, problem-solving, communication, and customer service skills.',
    'Gained professional experience in the banking and financial services industry.',
  ],
},
  {
  date: '2024 — 2025',
  role: 'Major in Web Programming',
  org: 'Passerelles Numériques Cambodia (PNC)',
  points: [
    'Completed a two-year intensive training program in web programming and software development.',
    'Developed strong foundations in front-end and back-end web development.',
    'Gained practical experience with HTML, CSS, JavaScript, PHP, Laravel, and MySQL.',
    'Learned database design, RESTful API development, and object-oriented programming (OOP).',
    'Built responsive web applications and worked on collaborative software development projects.',
    'Developed skills in Git, GitHub, debugging, testing, and application deployment.',
    'Improved problem-solving, communication, teamwork, and project management skills.',
    'Gained experience in professional working environments and Agile development methodologies.',
  ],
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
