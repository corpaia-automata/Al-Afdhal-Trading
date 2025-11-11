/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://alafdhal.qa',
  generateRobotsTxt: true,
  outDir: './public',
  sitemapSize: 50000,
  generateIndexSitemap: false,
  exclude: ['/404', '/500'],

  additionalPaths: async (config) => {
    const orderedPaths = [
      // --- Static pages ---
      '/',
      '/about',
      '/home',
      '/products',
      '/services',
      '/contact',
      '/help',
      '/terms',

      // --- Product pages ---
      '/products/computer',
      '/products/computer-accessories',
      '/products/hard-disk',
      '/products/keyboard-mice',
      '/products/laptop',
      '/products/money-counter',
      '/products/photocopier',
      '/products/printer',
      '/products/routers-switches',
      '/products/scanners',
      '/products/toners-inks',

      // --- Service pages ---
      '/services/cash-counting-machine',
      '/services/computer-repair',
      '/services/custom-pc-build',
      '/services/electronic-repair',
      '/services/laptop',
      '/services/photocopier-rental',
      '/services/printer-repair',
    ];

    // Force sequential resolution — guarantees order
    const results = [];
    for (const path of orderedPaths) {
      const res = await config.transform(config, path);
      results.push(res);
    }
    return results;
  },
};
