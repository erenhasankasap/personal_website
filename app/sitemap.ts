import type { MetadataRoute } from 'next';
import { getAllProjects } from '../lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.erenhasankasap.tech';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    { url: `${baseUrl}/projects`, priority: 0.9 },
    ...getAllProjects().filter(project => project.link).map(project => ({
      url: `${baseUrl}${project.link}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
