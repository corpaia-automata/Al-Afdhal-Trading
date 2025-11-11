/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://alafdhal.qa',
  generateRobotsTxt: true,
  outDir: './public',
  sitemapSize: 7000,

  // Manual static routes (since next-sitemap can't read Next.js 15 app builds)
  additionalPaths: async (config) => [
    await config.transform(config, '/'),
    await config.transform(config, '/about'),
    await config.transform(config, '/contact'),
    await config.transform(config, '/help'),
    await config.transform(config, '/home'),
    await config.transform(config, '/terms'),

    // Products
    await config.transform(config, '/products'),
    await config.transform(config, '/products/computer'),
    await config.transform(config, '/products/computer-accessories'),
    await config.transform(config, '/products/hard-disk'),
    await config.transform(config, '/products/keyboard-mice'),
    await config.transform(config, '/products/laptop'),
    await config.transform(config, '/products/money-counter'),
    await config.transform(config, '/products/photocopier'),
    await config.transform(config, '/products/printer'),
    await config.transform(config, '/products/routers-switches'),
    await config.transform(config, '/products/scanners'),
    await config.transform(config, '/products/toners-inks'),

    // Services
    await config.transform(config, '/services'),
    await config.transform(config, '/services/cash-counting-machine'),
    await config.transform(config, '/services/computer-repair'),
    await config.transform(config, '/services/custom-pc-build'),
    await config.transform(config, '/services/electronic-repair'),
    await config.transform(config, '/services/laptop'),
    await config.transform(config, '/services/photocopier-rental'),
    await config.transform(config, '/services/printer-repair'),
  ],
};
