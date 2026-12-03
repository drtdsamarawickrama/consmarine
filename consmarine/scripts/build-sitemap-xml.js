const fs = require('fs');
const { services } = require('../src/data/services.ts');

const BASE_URL = 'https://constmarine.com';
const lastmod = new Date().toISOString();

const core = [
  { loc: `${BASE_URL}/`, changefreq: 'daily', priority: '1.0' },
  { loc: `${BASE_URL}/services`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${BASE_URL}/about-us`, changefreq: 'monthly', priority: '0.8' },
  { loc: `${BASE_URL}/why-choose-us`, changefreq: 'monthly', priority: '0.8' },
  { loc: `${BASE_URL}/industries`, changefreq: 'monthly', priority: '0.8' },
  { loc: `${BASE_URL}/contact`, changefreq: 'monthly', priority: '0.8' },
  { loc: `${BASE_URL}/gallery`, changefreq: 'weekly', priority: '0.7' }
];

const servicePages = services.map(s => ({
  loc: `${BASE_URL}/services/${s.slug}`,
  changefreq: 'monthly',
  priority: '0.8'
}));

const allUrls = [...core, ...servicePages];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync('sitemap.xml', xml, 'utf8');
console.log(`Successfully generated root sitemap.xml with ${allUrls.length} active URLs`);
