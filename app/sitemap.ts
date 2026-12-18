import type { MetadataRoute } from 'next';
import { getAllNotes } from '@/lib/notes';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const notes = getAllNotes();
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/notes`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...notes.map((n) => ({
      url: `${SITE_URL}/notes/${n.slug}`,
      lastModified: n.date ? new Date(n.date) : new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
