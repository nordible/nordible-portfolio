import type { NextConfig } from 'next';
import path from 'path';

const now = new Date();
const pad = (n: number) => String(n).padStart(2, '0');
const appVersion = `${pad(now.getDate())}${pad(now.getMonth() + 1)}${now.getFullYear()}.${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_APP_VERSION: appVersion,
  },
  htmlLimitedBots: /.*/,
  trailingSlash: false,
  images: {
    unoptimized: true,
  },
  webpack: (config, { webpack }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      'react-router-dom': path.resolve(__dirname, 'src/lib/router-compat.tsx'),
    };
    config.plugins.push(
      new webpack.DefinePlugin({
        __APP_VERSION__: JSON.stringify(appVersion),
      })
    );
    return config;
  },
  turbopack: {
    resolveAlias: {
      'react-router-dom': './src/lib/router-compat.tsx',
    },
  },
  async redirects() {
    return [
      { source: '/pricing', destination: '/investment-models', permanent: true },
      { source: '/about', destination: '/company-profile', permanent: true },
      { source: '/why-us', destination: '/why-choose-us', permanent: true },
      { source: '/benefits', destination: '/why-choose-us', permanent: true },
      { source: '/flyer', destination: '/brochure', permanent: true },
      { source: '/prospect-flyer', destination: '/brochure', permanent: true },
      { source: '/blog/b2b-seo-case-study-google-page-1', destination: '/blog/architecture-firm-seo-case-study', permanent: true },
      { source: '/blog/shams-consult-google-ranking', destination: '/blog/architecture-firm-seo-case-study', permanent: true },
      { source: '/areas-served', destination: '/standorte', permanent: true },
      { source: '/locations', destination: '/standorte', permanent: true },
      { source: '/qr', destination: '/qr-code-generator', permanent: true },
      { source: '/qr-code', destination: '/qr-code-generator', permanent: true },
      { source: '/qr-generator', destination: '/qr-code-generator', permanent: true },
      { source: '/de', destination: '/', permanent: true },
      { source: '/de/:path*', destination: '/:path*', permanent: true },
      { source: '/lite', destination: '/', permanent: true },
      { source: '/lite/projekte', destination: '/#portfolio', permanent: true },
      { source: '/lite/projekte/:id', destination: '/projekte/:id', permanent: true },
      { source: '/lite/fallstudien', destination: '/blog', permanent: true },
      { source: '/lite/fallstudien/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/lite/services', destination: '/#services', permanent: true },
      { source: '/lite/company-profile', destination: '/company-profile', permanent: true },
      { source: '/lite/kontakt', destination: '/#contact', permanent: true },
      { source: '/brochure-de.html', destination: '/brochure.html', permanent: true },
      { source: '/nordible-corporate-brochure-de.pdf', destination: '/nordible-corporate-brochure.pdf', permanent: true },
    ];
  },
};

export default nextConfig;
