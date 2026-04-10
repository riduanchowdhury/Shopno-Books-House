# Shopno Bookshouse - Sitemap Generation Guide

## Overview
This guide explains how to generate and maintain your sitemap for SEO purposes, ensuring all your books and pages are properly indexed by search engines.

## Current Sitemap Structure

### Main Pages
- **Homepage** (`/`) - Priority 1.0, weekly updates
- **Book Fair** (`/boi-somoho`) - Priority 0.9, daily updates (most important for SEO)
- **Genres Overview** (`/genre`) - Priority 0.8, monthly updates
- **Custom Print** (`/custom-print`) - Priority 0.8, monthly updates
- **Pricing** (`/pricing`) - Priority 0.7, monthly updates
- **Contact** (`/contact`) - Priority 0.7, monthly updates
- **About** (`/about`) - Priority 0.6, monthly updates

### Genre-Specific Pages
- **Manga** (`/genre/manga`) - Priority 0.7, weekly updates
- **ফ্যান্টাসি** (`/genre/ফ্যান্টাসি`) - Priority 0.7, weekly updates
- **Romance** (`/genre/romance`) - Priority 0.6, weekly updates
- **Action** (`/genre/action`) - Priority 0.6, weekly updates
- **Horror** (`/genre/horror`) - Priority 0.6, weekly updates
- **Sci-Fi** (`/genre/sci-fi`) - Priority 0.6, weekly updates

## How to Generate Sitemap

### Method 1: Using the Automated Script
```bash
npm run generate-sitemap
```

This will:
1. Generate `public/sitemap.xml` (XML format for search engines)
2. Generate `public/sitemap.txt` (human-readable format)
3. Include all current pages and genres
4. Update timestamps automatically

### Method 2: Manual Updates
Edit `public/sitemap.xml` directly and update:
- `<lastmod>` dates when content changes
- Add new genre pages as you add them
- Adjust priorities based on page importance

## SEO Best Practices

### Priority Guidelines
- **1.0**: Homepage only
- **0.9**: Most important content (Book Fair)
- **0.8**: Key business pages (Custom Print, main Genre page)
- **0.7**: Important secondary pages (Pricing, Contact)
- **0.6**: Genre-specific pages
- **0.3**: Legal/policy pages

### Change Frequency
- **daily**: Book Fair (content updates frequently)
- **weekly**: Genre pages (books added regularly)
- **monthly**: Static business pages
- **yearly**: Legal pages (rarely change)

## Adding New Genres

When you add a new genre:

1. **Update the script** (`scripts/generate-sitemap.js`):
   ```javascript
   const genres = ['manga', 'ফ্যান্টাসি', 'romance', 'action', 'horror', 'sci-fi', 'new-genre'];
   ```

2. **Run the generator**:
   ```bash
   npm run generate-sitemap
   ```

3. **Submit to search engines**:
   - Google Search Console
   - Bing Webmaster Tools
   - Other search engines you use

## Individual Book Pages (Future Enhancement)

If you create individual pages for each book (e.g., `/book/one-piece-vol1`), you can add them to the sitemap:

```xml
<url>
  <loc>https://shopnobookshouse.store/book/one-piece-vol1</loc>
  <lastmod>2025-12-28</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.5</priority>
</url>
```

## Monitoring & Maintenance

### Regular Tasks
- Run `npm run generate-sitemap` after adding new books/genres
- Update `lastmod` dates when content changes significantly
- Monitor search console for crawl errors

### Search Console Setup
1. Submit your sitemap at: `https://shopnobookshouse.store/sitemap.xml`
2. Monitor indexing status
3. Check for crawl errors
4. Review search performance

## Troubleshooting

### Sitemap Not Updating
- Clear browser cache
- Check file permissions
- Verify the script ran successfully

### Search Engines Not Indexing
- Wait 24-48 hours for crawling
- Resubmit sitemap in Search Console
- Check for robots.txt blocking

### Validation
Use online sitemap validators:
- [XML Sitemap Validator](https://www.xml-sitemap.com/validate-xml-sitemap.html)
- Google Search Console's sitemap testing tool

---

**Last Updated:** December 28, 2025
**Total URLs:** 14 (8 main pages + 6 genre pages)