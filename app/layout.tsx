import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { EMAIL, FULL_NAME, SITE_DESCRIPTION, SITE_URL, SOCIALS } from '@/lib/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains', display: 'swap' });
const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-space-grotesk', display: 'swap' });

const TITLE = `${FULL_NAME} — Full-Stack Web Developer in Cambodia`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: SITE_DESCRIPTION,
  keywords: ['Sovan Souern', 'Sovan', 'web developer Cambodia', 'Laravel developer', 'Next.js developer', 'full-stack developer Phnom Penh', 'portfolio'],
  authors: [{ name: FULL_NAME, url: SITE_URL }],
  creator: FULL_NAME,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', siteName: FULL_NAME, title: TITLE, description: SITE_DESCRIPTION, locale: 'en_US' },
  twitter: { card: 'summary', title: TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
  // paste the code from Google Search Console here (HTML tag method) to verify you own the site
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

// tells Google who this site is about (shown as a "Person" result)
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: FULL_NAME,
  alternateName: 'Sovan',
  url: SITE_URL,
  email: `mailto:${EMAIL}`,
  jobTitle: 'Full-Stack Web Developer',
  description: SITE_DESCRIPTION,
  address: { '@type': 'PostalAddress', addressLocality: 'Phnom Penh', addressCountry: 'KH' },
  knowsAbout: ['Laravel', 'PHP', 'Next.js', 'Remix', 'Nuxt', 'MySQL', 'Docker', 'Nginx'],
  sameAs: SOCIALS.map((s) => s.url),
};

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
};

// applies the saved theme before the page paints (avoids a flash)
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
