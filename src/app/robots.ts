import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/admin/', // Prevent crawlers from indexing the admin panel
    },
    sitemap: 'https://kunci-kupang.vercel.app/sitemap.xml',
  };
}
