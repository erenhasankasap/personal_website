import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://www.erenhasankasap.tech/sitemap.xml',
    host: 'https://www.erenhasankasap.tech',
  };
}
