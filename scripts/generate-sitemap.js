import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import your books data
const books = [
  // Copy your books data here or import from the actual file
  // For now, I'll create a sample structure
];

const generateSitemap = () => {
  const baseUrl = 'https://shopnobookshouse.store';

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/boi-somoho</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/genre</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/custom-print</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/pricing</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${baseUrl}/privacy-policy</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>${baseUrl}/refund-policy</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>`;

  // Add genre pages
  const genres = ['manga', 'ফ্যান্টাসি', 'Vagabond', 'Kaoru Hana wa Rin to Saku', 'Dungeon Meshi'];
  genres.forEach(genre => {
    sitemap += `
  <url>
    <loc>${baseUrl}/genre/${encodeURIComponent(genre)}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
  });

  // Add individual book pages (if you want to create individual pages for each book)
  // For now, we'll skip this as books are shown in the boi-somoho page
  // But you can uncomment and modify this section if you create individual book pages

  /*
  books.forEach(book => {
    sitemap += `
  <url>
    <loc>${baseUrl}/book/${book.id}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>`;
  });
  */

  sitemap += `
</urlset>`;

  return sitemap;
};

// Generate and save sitemap
const sitemap = generateSitemap();
const outputPath = path.join(__dirname, '..', 'public', 'sitemap.xml');

fs.writeFileSync(outputPath, sitemap, 'utf8');
console.log('Sitemap generated successfully at:', outputPath);

// Also generate a simple text sitemap for easy reading
const textSitemap = `Shopno Bookshouse Sitemap
==========================

Main Pages:
- https://shopnobookshouse.store/ (Homepage)
- https://shopnobookshouse.store/boi-somoho (Book Fair)
- https://shopnobookshouse.store/genre (Genres)
- https://shopnobookshouse.store/custom-print (Custom Print)
- https://shopnobookshouse.store/pricing (Pricing)
- https://shopnobookshouse.store/about (About)
- https://shopnobookshouse.store/contact (Contact)
- https://shopnobookshouse.store/privacy-policy (Privacy Policy)
- https://shopnobookshouse.store/refund-policy (Refund Policy)

Genre Pages:
${['manga', 'ফ্যান্টাসি', 'Vagabond', 'Kaoru Hana wa Rin to Saku', 'Dungeon Meshi'].map(genre => `- https://shopnobookshouse.store/genre/${encodeURIComponent(genre)}`).join('\n')}

Last updated: ${new Date().toISOString().split('T')[0]}
Total URLs: ${8 + 5} (main pages + genre pages)
`;

const textOutputPath = path.join(__dirname, '..', 'public', 'sitemap.txt');
fs.writeFileSync(textOutputPath, textSitemap, 'utf8');
console.log('Text sitemap generated at:', textOutputPath);

export { generateSitemap };