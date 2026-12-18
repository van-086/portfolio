/* =========================================================
   Project data: edit freely.
   kind:     short type label shown on the card ("01 / Internal tool")
   cats:     used by the filter buttons (laravel, ai, frontend, tooling)
   mock:     HTML/CSS mockup from components/mockups.tsx
   tint/hi:  card background tint and the mockup's highlight color
   caption:  small label over the visual (default "Illustrative UI")
   image:    optional real screenshot in /public, e.g. '/projects/my-app.png'
             (used instead of the mockup; 4:3 fits the card best)
   role, status, challenge, approach, outcome: case-study popup
   links:    [{ label, url }]: buttons in the popup (empty = hidden)
   ========================================================= */
import type { MockupKey } from '@/components/mockups';

export type Category = 'laravel' | 'ai' | 'frontend' | 'tooling';

export type Project = {
  title: string;
  kind: string;
  cats: Category[];
  mock?: MockupKey;
  image?: string;
  tint?: string;
  hi?: string;
  caption?: string;
  desc: string;
  role?: string;
  status?: string;
  challenge?: string;
  approach?: string;
  features: string[];
  outcome?: string;
  stack: string[];
  links: { label: string; url: string }[];
};

export const CATEGORIES: { key: Category | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'laravel', label: 'Laravel' },
  { key: 'ai', label: 'AI' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'tooling', label: 'Tooling' },
];

export const CAT_LABELS: Record<Category, string> = { laravel: 'Laravel', ai: 'AI', frontend: 'Frontend', tooling: 'Tooling' };

export const PROJECTS: Project[] = [
  {
    title: 'PasteHub',
    kind: 'Internal tool',
    cats: ['laravel', 'tooling'],
    mock: 'pastehub', tint: '#2B2346', hi: '#B29AFF',
    desc: 'A private paste site for sharing plain text inside the team, with access locked down.',
    role: 'Full-stack developer',
    status: 'Internal tool',
    challenge: 'The team needed a private place to share plain text such as configs, notes and snippets, without putting it on public paste sites.',
    approach: 'A small Laravel app where every paste can carry a password, an admin panel manages content, and a global IP whitelist turns away anyone outside the allowed networks before they reach a page.',
    features: ['Password-protected share links', 'Admin panel to manage pastes', 'Global IP whitelist for access control'],
    outcome: 'A simple, self-hosted place to share text that stays inside the team.',
    stack: ['Laravel', 'MySQL', 'Nginx'],
    links: [],
  },
  {
    title: 'Formule',
    kind: 'Platform',
    cats: ['laravel', 'ai'],
    mock: 'formule', tint: '#3D2A10', hi: '#F5B84A',
    caption: 'Illustrative UI / sample data',
    desc: 'An AI prompt sharing platform where creators publish prompts and earn from them.',
    role: 'Full-stack developer',
    status: 'Personal product',
    challenge: 'People who write good AI prompts had no simple place to publish them and get paid for their work.',
    approach: 'Creators publish prompts to a shared library. Display ads fund the platform, and rewarded-ad revenue is split 60/40 between the platform and the creator.',
    features: ['Creators share prompts with the community', 'Monetised with display ads', 'Rewarded-ad revenue split 60/40 between platform and creator'],
    outcome: 'A revenue model that lets creators earn from the prompts they share.',
    stack: ['Laravel', 'MySQL', 'Ads'],
    links: [],
  },
  {
    title: 'Support chatbot widget',
    kind: 'SaaS',
    cats: ['laravel', 'ai'],
    mock: 'chatbot', tint: '#0F3550', hi: '#4CC9F0',
    desc: 'An embeddable chat bubble that answers a website’s visitors using that site’s own content.',
    role: 'Full-stack developer',
    status: 'Personal product',
    challenge: 'Visitors keep asking questions that the website already answers somewhere in its own pages.',
    approach: 'Index the site’s content and answer with retrieval-augmented generation (RAG), served through a drop-in chat bubble that any website can embed.',
    features: ['Retrieval-augmented answers (RAG) over the site’s content', 'Drop-in chat bubble for any website', 'Built entirely in Laravel'],
    outcome: 'Site owners get a support assistant that answers from their own content.',
    stack: ['Laravel', 'RAG', 'JavaScript widget'],
    links: [],
  },
  {
    title: 'Site cloner',
    kind: 'Dev tool',
    cats: ['frontend', 'tooling'],
    mock: 'cloner', tint: '#262D16', hi: '#C8F65D',
    desc: 'Give it a domain and it captures the site’s HTML, CSS and JavaScript for UI reference.',
    role: 'Full-stack developer',
    status: 'Personal tool',
    challenge: 'Studying how other sites build their UI means digging through browser dev tools one file at a time.',
    approach: 'A Next.js interface takes a domain and hands it to a Python worker that captures the HTML, CSS and JavaScript. Docker Compose runs both together.',
    features: ['Pass a domain, get its front-end files', 'Next.js interface with a Python worker', 'Runs with Docker Compose'],
    outcome: 'A site’s front-end files for UI reference in one step.',
    stack: ['Next.js', 'Python', 'Docker'],
    links: [],
  },
  {
    title: 'Mini Shop',
    kind: 'Telegram Mini App',
    cats: ['laravel', 'frontend'],
    mock: 'shop', tint: '#0E2F45', hi: '#2AABEE',
    caption: 'Illustrative UI / sample data',
    desc: 'A shop that opens inside Telegram: customers browse, add to cart and order without leaving the chat.',
    role: 'Full-stack developer',
    status: 'Personal project',
    challenge: 'Many customers already message shops on Telegram, but ordering by chat is slow and orders get lost in the conversation.',
    approach: 'A Telegram Mini App front end opened from the shop’s bot, backed by a Laravel API. Orders are saved in MySQL and the bot notifies the shop about each new order.',
    features: ['Product catalog and cart inside Telegram', 'Order checkout without leaving the chat', 'Admin panel for products, stock and orders', 'Bot notifications for new orders'],
    outcome: 'Customers order in a few taps, and the shop sees every order in one place.',
    stack: ['Laravel', 'Telegram Mini App', 'MySQL'],
    links: [],
  },
  {
    title: 'Sales manager',
    kind: 'POS system',
    cats: ['laravel'],
    mock: 'sales', tint: '#17463A', hi: '#3DDC97',
    caption: 'Illustrative UI / sample data',
    desc: 'Point-of-sale and inventory for a small shop.',
    role: 'Full-stack developer',
    status: 'Shop system',
    challenge: 'A small shop needed faster checkout and an accurate view of its stock.',
    approach: 'Laravel Blade screens with barcode scan-to-cart checkout, product and stock management, and every sale recorded in MySQL.',
    features: ['Barcode scan-to-cart checkout', 'Product and stock management', 'Sales records in MySQL'],
    outcome: 'Checkout and inventory in one system.',
    stack: ['Laravel Blade', 'MySQL', 'Barcode'],
    links: [],
  },
  {
    title: 'Task & ticket desk',
    kind: 'Internal tool',
    cats: ['laravel', 'tooling'],
    mock: 'desk', tint: '#1E2756', hi: '#8FA2FF',
    desc: 'One place to track team tasks and client request tickets.',
    role: 'Full-stack developer',
    status: 'Personal project',
    challenge: 'Team tasks and client requests were tracked in different places, so it was hard to see everything in progress.',
    approach: 'One Laravel app that tracks company tasks and client tickets side by side.',
    features: ['Company task tracking', 'Client request tickets', 'Built as a personal project'],
    outcome: 'A single place to see what the team is working on.',
    stack: ['Laravel', 'MySQL'],
    links: [],
  },
  {
    title: 'School management system',
    kind: 'Web app',
    cats: ['laravel'],
    mock: 'school', tint: '#3A1F17', hi: '#FF8A65',
    caption: 'Illustrative UI / sample data',
    desc: 'Students, classes, attendance, grades and fees for a school, managed in one system.',
    role: 'Full-stack developer',
    status: 'Personal project',
    challenge: 'Schools often keep student records, attendance and fees in paper books and spreadsheets, which makes reports slow and mistakes easy.',
    approach: 'A Laravel app with separate roles for admins and teachers. Student, class and fee data live in MySQL, and teachers take attendance and enter grades from any browser.',
    features: ['Student and class records', 'Daily attendance by class', 'Grades and report cards', 'Fee tracking', 'Admin and teacher roles'],
    outcome: 'School data in one place, with attendance and reports ready in a few clicks.',
    stack: ['Laravel', 'MySQL', 'Blade'],
    links: [],
  },
];
