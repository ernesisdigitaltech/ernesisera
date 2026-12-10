import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ernesisera.vercel.app';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Block search engines from crawling the admin, login, and API routes
      disallow: ['/admin', '/login', '/api/'], 
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}