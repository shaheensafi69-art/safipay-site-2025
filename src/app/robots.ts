import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/auth/', '/*/user/dashboard', '/*/user/edit'],
      },
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'Applebot',
          'GPTBot',
          'ChatGPT-User',
          'PerplexityBot',
          'ClaudeBot',
          'anthropic-ai',
          'Bytespider',
          'Google-Extended',
          'Meta-ExternalAgent',
          'Amazonbot',
          'cohere-ai'
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://www.safipay.net/sitemap.xml',
    host: 'https://www.safipay.net',
  };
}