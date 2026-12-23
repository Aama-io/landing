import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

// Audience pages moved from /products/* to /solutions/* when Products was
// reframed as the platforms (LP Portal, Fund Administration, Fund Accounting)
// and Solutions as the audiences.
const MOVED_TO_SOLUTIONS = ['vc-pe-firms', 'spv-syndicates'];

// De-focused for now (only PE/VC, family offices and SPVs are featured). Their
// old /products URLs point to the Solutions overview until they return.
const RETIRED_PRODUCT_TYPES = ['mutual-fund-managers', 'reits', 'financial-institutions'];

export default withBundleAnalyzer({
  reactStrictMode: false,
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // LP Portal merged into the Fund Administration product.
      { source: '/products/lp-portal', destination: '/products/fund-administration', permanent: true },
      ...MOVED_TO_SOLUTIONS.map((slug) => ({
        source: `/products/${slug}`,
        destination: `/solutions/${slug}`,
        permanent: true,
      })),
      ...RETIRED_PRODUCT_TYPES.map((slug) => ({
        source: `/products/${slug}`,
        destination: '/solutions',
        permanent: false,
      })),
      // Blockchain / tokenization posts were retired (not a product we offer); send readers
      // and any inbound links to the closest live pages.
      { source: '/blog/understanding-blockchain-fund-administration', destination: '/products/fund-administration', permanent: true },
      { source: '/blog/role-of-smart-contracts-in-fund-administration', destination: '/products/fund-administration', permanent: true },
      { source: '/blog/regulatory-considerations-blockchain-funds', destination: '/blog/singapore-fund-administration-licence', permanent: true },
      { source: '/blog/tokenization-real-world-assets', destination: '/blog', permanent: true },
      { source: '/blog/esg-investing-blockchain-era', destination: '/blog', permanent: true },
      // Search Console showed a real impression on this exact malformed slug —
      // reads like an AI assistant mangling the post title ("...Why VCs and
      // Founders Use SPVs") into a duplicated "vcs...spvs" URL when citing it.
      { source: '/blog/why-vcs-founders-use-vcs-spvs', destination: '/blog/why-vcs-founders-use-spvs', permanent: true },
      // Original slug had a typo ("fund-administration-vs-fund-administration"); it had
      // indexed impressions, so keep them pointing at the corrected post.
      { source: '/blog/fund-administration-vs-fund-administration', destination: '/blog/fund-management-vs-fund-administration', permanent: true },
    ];
  },
});
